# CIN Checker project setup, part 22

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 31 December 2026, 00:20:43 IST to 31 December 2026, 00:43:49 IST |
| Contains | 2 user messages, 12 replies, 91 tool calls |

[All conversations](../README.md) · [Part 21](cin-checker-project-setup-part-21.md) · [Part 23](cin-checker-project-setup-part-23.md)

---

## User message 82 · 31 December 2026, 00:20:43 IST



<pasted_content id="54b1">
We have completed the Production-readiness audit. The application itself is ready, but four documentation files contain outdated or misleading information.

Prepare documentation-only corrections for my review.

### Files to correct

1. `docs/architecture.md`
   - The current Production application is a static frontend.
   - Correct descriptions that present `api/lookup.js` and `src/register.js` as part of the Production architecture.
   - Explain the actual Production architecture and CIN/LLPIN decoding flow.
   - Do not delete historical research or useful explanations. Clearly distinguish experimental work from Production.

2. `docs/requirements.md`
   - Correct wording that incorrectly makes live register lookup mandatory for the original assignment.
   - Preserve the distinction between the original assignment requirements and optional enhancements.
   - Do not silently change approved technical limits or historical decisions.

3. `CLAUDE.md`
   - Correct outdated statements claiming hosting has not started.
   - State that the Production application is publicly deployed on Vercel.
   - Clarify that live register lookup exists on `hosting-test` but is not included in Production.
   - Correct outdated plans that imply the lookup must be released.

4. `README.md`
   - Correct the outdated statement around line 93 describing register lookup as planned.
   - Accurately describe the current Production functionality.

### Important restrictions
- Work on `main`, not `hosting-test`.
- First verify the working tree and branch.
- Do not merge or cherry-pick anything from `hosting-test`.
- Do not modify application code, tests, configuration or AI chat exports.
- Do not delete experimental lookup code or files.
- Do not change Vercel or Production.
- Do not commit or push.
- Preserve unrelated documentation.

### Final report
Show:
1. Exact diff for all four files.
2. Explanation of each correction.
3. Confirmation that Production functionality and code were untouched.
4. Git status and current branch.
5. Any remaining documentation inaccuracies.

Stop and wait for my approval.
</pasted_content id="54b1">


### Claude · 31 December 2026, 00:23:44 IST

You've asked for this work on `main`, so I'll switch branches. First I'll check that switching is safe and look up the facts I'll need, so every corrected sentence is true.

<details>
<summary>Tool call 1082 · Bash: Check that switching is safe, switch to main and look up section references · 00:23:50</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/docsfix"
date "+%d %b %Y %H:%M"; echo "=== before switching"; git status --short --branch; echo "changed tracked files: $(git diff --name-only | wc -l), staged: $(git diff --cached --name-only | wc -l), stashes: $(git stash list | wc -l)"
for r in HEAD main origin/main origin/hosting-test; do printf "   %-20s %s\n" "$r" "$(git rev-parse --short $r)"; done; echo "   GitHub: $(git ls-remote --heads origin | cut -c1-7,41- | tr '\n' ' ')"
echo "=== would switching touch your untracked files?"; for f in $(git ls-files --others --exclude-standard); do git cat-file -e "main:$f" 2>/dev/null && echo "   CONFLICT $f" || echo "   safe: $f is not on main"; done
find ai-chats scripts/export_claude_chats.py .env -type f -print0 | xargs -0 sha256sum > "$S/docsfix/untracked-before.sha"; wc -l < "$S/docsfix/untracked-before.sha" | sed 's/^/   fingerprints of private and untracked files: /'
git switch main && echo "=== now"; git status --short --branch; echo "commit $(git rev-parse --short HEAD), same as GitHub's main: $([ "$(git rev-parse HEAD)" = "$(git ls-remote origin refs/heads/main | cut -f1)" ] && echo yes || echo NO)"; sha256sum -c "$S/docsfix/untracked-before.sha" 2>/dev/null | grep -vc ': OK$' | sed 's/^/private and untracked files changed by switching: /'
echo "=== line endings of the four files (index, working copy)"; git ls-files --eol README.md CLAUDE.md docs/architecture.md docs/requirements.md; echo "autocrlf: $(git config core.autocrlf)"
echo "=== references to numbered sections of these documents"; grep -rnE "architecture\.md[^|]{0,30}section|requirements\.md[^|]{0,30}section|section [0-9]+(\.[0-9]+)? of the requirements" --include=*.md --include=*.js . 2>/dev/null | grep -v "^./ai-chats/claude-code" | cut -c1-190; grep -nE "[Ss]ections? [0-9]+" docs/architecture.md | cut -c1-160
```

**description:** `Check that switching is safe, switch to main and look up section references`

</details>

<details>
<summary>Tool call 1083 · Bash: Read the recorded facts about the lookup tests and the files on each branch · 00:23:54</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== what hosting-test records about the hosting tests (facts to state correctly)"; git show hosting-test:docs/architecture.md | sed -n '290,312p' | cut -c1-900; echo; echo "=== files that exist only on hosting-test"; git diff --name-status main hosting-test | grep '^A'; echo; echo "=== files on main"; git ls-tree -r --name-only main; echo; echo "=== results of the two Preview tests"; node -e '
const fs=require("fs"),S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/"; const a=JSON.parse(fs.readFileSync(S+"preview/results/preview-page.json","utf8")).replies.find(r=>r.results.length===25), b=JSON.parse(fs.readFileSync(S+"paced/results/preview-one-run.json","utf8")).reply;
for (const [n,r] of [["30 Dec 21:37, no spacing",a],["30 Dec 23:58, half a second apart",b]]) console.log(n,"| answered:",r.results.filter(x=>x.outcome!=="unavailable").length,"| first refused:",r.results.findIndex(x=>x.reason==="rate_limited")+1,"| rate limited:",r.results.filter(x=>x.reason==="rate_limited").length)'
```

**description:** `Read the recorded facts about the lookup tests and the files on each branch`

</details>

<details>
<summary>Output of tool call 1082 · 00:24:10</summary>

```text
31 Dec 2026 00:24
=== before switching
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
changed tracked files: 0, staged: 0, stashes: 0
   HEAD                 a3d0a1a
   main                 be87d0a
   origin/main          be87d0a
   origin/hosting-test  a3d0a1a
   GitHub: a3d0a1a	refs/heads/hosting-test be87d0a	refs/heads/main 
=== would switching touch your untracked files?
   safe: ai-chats/claude-code/cin-checker-full-chat.md is not on main
   safe: scripts/export_claude_chats.py is not on main
   fingerprints of private and untracked files: 4
Switched to branch 'main'
=== now
## main
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
commit be87d0a, same as GitHub's main: yes
private and untracked files changed by switching: 0
=== line endings of the four files (index, working copy)
i/lf    w/crlf  attr/                 	CLAUDE.md
i/lf    w/crlf  attr/                 	README.md
i/lf    w/crlf  attr/                 	docs/architecture.md
i/lf    w/crlf  attr/                 	docs/requirements.md
autocrlf: true
=== references to numbered sections of these documents
./CLAUDE.md:49:  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). 
./docs/architecture.md:97:The exact rules and result are in [requirements.md](requirements.md), section 3.1.
./docs/architecture.md:184:| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
./public/js/codes.js:2:// Sources: docs/requirements.md, sections 4.3 and 4.4.
./public/js/list.js:4:// IDs such as LIST-1 refer to docs/requirements.md, section 3.1.
./tests/identifiers.test.js:2:// Numbers such as T10 refer to docs/requirements.md, section 14.
./tests/list.test.js:2:// Numbers such as T67 refer to docs/requirements.md, section 14.1.
./tests/results.test.js:2:// Numbers such as T87 refer to docs/requirements.md, section 14.
38:| Hosting | Vercel, free plan, Mumbai region | See section 7 |
97:The exact rules and result are in [requirements.md](requirements.md), section 3.1.
184:| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
```

</details>

<details>
<summary>Output of tool call 1083 · 00:24:47</summary>

```text
=== what hosting-test records about the hosting tests (facts to state correctly)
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


=== files that exist only on hosting-test
A	api/hosting-check.js
A	api/lookup.js
A	public/js/lookup.js
A	src/register.js
A	tests/app.test.js
A	tests/lookup-api.test.js
A	tests/lookup.test.js
A	tests/pretend-clock.js
A	tests/register.test.js
A	vercel.json

=== files on main
.gitignore
CLAUDE.md
README.md
ai-chats/.gitkeep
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

=== results of the two Preview tests
30 Dec 21:37, no spacing | answered: 10 | first refused: 11 | rate limited: 15
30 Dec 23:58, half a second apart | answered: 10 | first refused: 11 | rate limited: 15
```

</details>

### Claude · 31 December 2026, 00:26:22 IST

The switch is clean: `main` is at `be87d0a`, the same as on GitHub, and your untracked files are untouched. I'll open the four files as they are on `main` and then edit them.

<details>
<summary>Tool call 1084 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:26:23</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

</details>

<details>
<summary>Output of tool call 1084 · 00:26:23</summary>

````text
1	# CIN Checker: architecture
2	
3	| | |
4	|---|---|
5	| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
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
62	│       ├── results.js      Combines decoded and register details
63	│       └── app.js          Connects the page: reads input, shows results
64	├── api/
65	│   └── lookup.js           The backend function: checks the request, returns results
66	├── src/
67	│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
68	├── scripts/
69	│   └── dev-server.js       Runs the application on your own computer
70	├── tests/                  Automated tests
71	├── package.json            Project settings and commands. No dependencies
72	└── vercel.json             Hosting region and time limit
73	```
74	
75	- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
76	- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
77	- **Easy to change:** codes, limits and messages are each kept in one place.
78	
79	### How `list.js` and `identifiers.js` work together
80	
81	```
82	app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
83	       ◄── entries, and ──         ◄──── one result ────────
84	           identifiers to look up
85	```
86	
87	| File | Knows about | Does not know about |
88	|---|---|---|
89	| `identifiers.js` | One entry: what it is, whether it is valid, what it means | Other lines, duplicates or limits |
90	| `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
91	
92	- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
93	- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
94	- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
95	- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
96	
97	The exact rules and result are in [requirements.md](requirements.md), section 3.1.
98	
99	## 4. Request flow: one example
100	
101	A visitor pastes three lines:
102	
103	```
104	L17110MH1973PLC019786
105	AAA-0565
106	L17110MH1973PLC01978
107	```
108	
109	1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
110	2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
111	3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
112	4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
113	5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
114	6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
115	7. **Reply.** It returns only the fields we need, never the key or registered addresses.
116	8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
117	
118	## 5. The backend request
119	
120	`POST /api/lookup`
121	
122	```json
123	{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
124	```
125	
126	The reply has one outcome for each identifier:
127	
128	| Outcome | Meaning |
129	|---|---|
130	| `found` | A matching record, with name, status, listing, class, state and registration date |
131	| `not_found` | The register answered with no record |
132	| `rate_limited` | The register refused because of too many requests, or this lookup was skipped after that happened |
133	| `unavailable` | The lookup failed for another reason, or ran out of time |
134	| `not_checked` | Past the limit of 25 |
135	
136	Our page sends at most 25, so it never causes `not_checked`. That outcome is for requests that skip our page. Entries that `list.js` marks `limit_reached` are never sent, and the page shows both cases as "Register not checked".
137	
138	**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
139	
140	## 6. What can go wrong
141	
142	| Problem | What happens | Where |
143	|---|---|---|
144	| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
145	| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
146	| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
147	| The API key is missing or wrong | "Unavailable" for visitors, and a clear log message without the key | `register.js` |
148	| A different company's record is returned | Discarded | `register.js` |
149	| Our backend is down | The page keeps its decoded results and shows "unavailable" | `app.js` |
150	| Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
151	| Someone pastes code | Shown as plain text, never run | `app.js` |
152	
153	**Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.
154	
155	## 7. Hosting
156	
157	Checked in each provider's own documentation on 29 December 2026:
158	
159	| Host | Free backend code? | Runs in India? | Verdict |
160	|---|---|---|---|
161	| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
162	| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
163	| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
164	| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
165	| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |
166	
167	**Things to watch on Vercel:**
168	
169	- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
170	- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
171	- **Changing the API key needs a new deployment** to take effect [H10].
172	- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
173	
174	**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
175	
176	## 8. Build steps
177	
178	| Step | Result | Check before continuing |
179	|---|---|---|
180	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
181	| 2 | The page, on a laptop and a phone | It works with no backend |
182	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
183	| 4 | Full register integration | Tests T23–T38 pass |
184	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
185	
186	**If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.
187	
188	**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
189	
190	## 9. Testing
191	
192	| Kind | How |
193	|---|---|
194	| Validation rules | Automated, using the examples in the requirements |
195	| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
196	| Real lookups | A few, run by hand |
197	| Speed | 500 identifiers timed locally, separately from lookups |
198	| Phone, first use and login-free access | By hand |
199	
200	## 10. Sources
201	
202	| Ref | Source | Updated |
203	|---|---|---|
204	| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
205	| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
206	| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
207	| H4 | [Cloudflare: placement](https://developers.cloudflare.com/workers/configuration/placement/) | 22 Dec 2026 |
208	| H5 | [Netlify: function configuration](https://docs.netlify.com/build/functions/optional-configuration/) | n/a |
209	| H6 | [Render: free plan](https://render.com/docs/free) | n/a |
210	| H7 | [Render: regions](https://render.com/docs/regions) | n/a |
211	| H8 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) | n/a |
212	| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
213	| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
214	
````

</details>

<details>
<summary>Tool call 1085 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:26:23</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

</details>

<details>
<summary>Output of tool call 1085 · 00:26:23</summary>

```text
1	# CIN Checker
2	
3	## Objective
4	
5	A web application that accepts multiple CIN/LLPIN numbers, one per line, and validates them. It is being built for the FileSure AI Builder Internship assignment.
6	
7	### Required by the assignment
8	
9	For each identifier:
10	
11	- Whether it is valid and, if not, exactly what is wrong
12	- Whether it is a company or an LLP
13	- Listed or unlisted
14	- State
15	- Year of incorporation
16	- Company type
17	
18	The page must handle empty, wrong and very long input, and be clear on first use, on phones and laptops.
19	
20	### Additional features (our choice, not in the assignment)
21	
22	- Looking up identifiers in the data.gov.in register
23	- Company/LLP name
24	- Status, such as Active or Strike Off
25	
26	The core must work without these. Checking the format and finding a register record are always reported separately.
27	
28	## Deliverables
29	
30	Deadline: **31 December 2026, 11:59 PM IST**
31	
32	1. Working page on a free public host, open to anyone without signing in
33	2. Public GitHub repository
34	3. Every AI conversation about this task, unedited, as Markdown files in `ai-chats/`
35	4. An unscripted, interview-style video, about 5 minutes and 10 at most
36	
37	We also keep Markdown documentation in `docs/`. This is our choice, not an assignment requirement.
38	
39	## Current status
40	
41	- **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
42	- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
43	- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
44	- **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
45	- **Validation rules:** complete, in four phases.
46	  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
47	  - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
48	  - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
49	  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
50	- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
51	  - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
52	  - `public/js/app.js` reads the text box, calls `checkList()` and draws the results. Add text only with `textContent` or as plain text, never as HTML.
53	  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
54	- **Run it:** `npm start`, then open http://localhost:3000. `scripts/dev-server.js` is for development only.
55	- **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
56	- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026. A permanent browser test suite waits until after the hosting test.
57	- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
58	
59	Update this section when the phase changes.
60	
61	## About the developer
62	
63	The developer is learning JavaScript and backend development and is not an experienced software engineer. AI helps build the application, but the developer must understand and be able to explain the code, architecture, validation logic and important technical decisions.
64	
65	## Claude's role
66	
67	Act as a senior software engineer and technical collaborator.
68	
69	- Explain important technical decisions.
70	- Never assume an unfamiliar concept is understood; explain it in plain language.
71	- Avoid unnecessary complexity.
72	- Do not introduce a technology without explaining why it is needed.
73	- Prefer maintainable, modular code.
74	- Identify edge cases before implementing.
75	
76	## Accuracy rules
77	
78	- Never invent CIN/LLPIN validation rules or company information.
79	- Record every validation rule in `docs/` with its source before implementing it.
80	- Clearly label statements as **verified** (with a source) or **assumption**.
81	- When a field cannot be determined, the application must say so rather than guess.
82	
83	## Workflow
84	
85	- Get the developer's approval before moving to a new phase.
86	- Never edit, trim or clean up files in `ai-chats/`. If a log contains something sensitive, raise it with the developer.
87	- Keep secrets such as API keys out of the repository. Use a `.env` file, which git ignores.
88	
89	## Directory guide
90	
91	| Directory | Purpose |
92	|---|---|
93	| `docs/` | Research with sources, requirements, architecture decisions |
94	| `ai-chats/` | Complete, unedited AI conversation logs |
95	| `public/` | Files sent to the browser as they are. Never put secrets here |
96	| `public/js/` | Page code, and the validation rules shared by the browser and the backend |
97	| `api/` | The backend function that receives lookup requests |
98	| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
99	| `scripts/` | Tools for running the application locally |
100	| `tests/` | Automated tests, mainly for validation rules |
101	
102	Folders are created when their phase starts. `docs/architecture.md` lists the planned files.
103	
```

</details>

<details>
<summary>Tool call 1086 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md · 00:26:24</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md`

**offset:** `85`

**limit:** `17`

</details>

<details>
<summary>Output of tool call 1086 · 00:26:24</summary>

````text
85	├── docs/
86	│   ├── research.md         Where the rules come from, with sources
87	│   ├── requirements.md     What the app must do
88	│   └── architecture.md     Design decisions
89	├── CLAUDE.md               Project instructions for the AI assistant
90	└── package.json            Project settings and commands
91	```
92	
93	The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
94	
95	## Deployment
96	
97	The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.
98	
99	## Disclaimer
100	
101	An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.
````

</details>

<details>
<summary>Tool call 1087 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:26:25</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `1`

**limit:** `83`

</details>

<details>
<summary>Output of tool call 1087 · 00:26:25</summary>

```text
1	# CIN Checker: MVP requirements
2	
3	| | |
4	|---|---|
5	| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026 |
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
```

</details>

**Progress note · 00:27:01**

I'm starting on docs/architecture.md, moving the lookup details into section 5 under a clear label without renumbering anything.



<details>
<summary>Tool call 1088 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:10</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

````text
| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
| Implements | [requirements.md](requirements.md) |

## 1. Overview

The application has two parts:

1. **A web page** that validates and decodes identifiers inside the visitor's browser.
2. **One small backend function** that looks up valid identifiers in the government register.

```
 Visitor's browser                         Our backend (Mumbai)         data.gov.in
┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
│ 1. Split text into lines     │          │                      │     │          │
│ 2. Validate and decode       │          │ 4. Check input again │     │          │
│    → show results at once    │          │ 5. Look up, at most  │     │          │
│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
│ 6. Add name, status and      │ ◄─────── │                      │     │          │
│    LLP details to results    │          │                      │     │          │
└──────────────────────────────┘          └──────────────────────┘     └──────────┘
```

**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.

## 2. Technology choices

| Part | Choice | Why |
|---|---|---|
| Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
| Backend | One JavaScript function on Node.js 24 | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
| Validation rules | One shared JavaScript file | The page and backend use the **same** rules, so they cannot disagree |
| Tests | Node's built-in test runner | Nothing to install |
| Hosting | Vercel, free plan, Mumbai region | See section 7 |
| Installed packages | **None** | Less to learn, update or break |

### Considered and rejected

````

**new_string:**

````text
| Status | **Approved** on 29 December 2026. Corrected on 31 December 2026: Production is the static page only, because the register lookup was not released |
| Implements | [requirements.md](requirements.md) |
| Production | https://cin-checker-inky.vercel.app, from the `main` branch |

## 1. Overview

**Production is a static website.** Vercel sends the files in `public/` to the visitor's browser, and the browser does everything else. There is no backend, no database and no API key. Nothing the visitor pastes is sent anywhere.

```
 Vercel                  Visitor's browser
┌──────────────┐        ┌───────────────────────────────┐
│ The files in │        │ 1. Split the text into lines  │
│ public/      │ ─────► │ 2. Decide what each line is   │
│              │        │ 3. Validate and decode it     │
│              │        │ 4. Show the results           │
└──────────────┘        └───────────────────────────────┘
```

**The main idea:** every detail the assignment asks for about a CIN is written in the CIN itself, so the page needs no outside data. An LLPIN contains no state or year, so the page says "Not available" for those.

**The register lookup is an experiment. It is not in Production.** It adds names, statuses and LLP details from a government register, and exists only on the `hosting-test` branch. Section 5 describes it and explains why it was not released.

## 2. Technology choices

| Part | Choice | Why |
|---|---|---|
| Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
| Validation rules | Plain JavaScript files that never touch the page | Node can test them without a browser |
| Tests | Node's built-in test runner | Nothing to install |
| Hosting | Vercel, free plan | See section 7 |
| Installed packages | **None** | Less to learn, update or break |

### Considered and rejected

The reasons about Express, caching and data.gov.in matter only for the experimental lookup.

````

</details>

<details>
<summary>Tool call 1089 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:14</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

````text
│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
│       ├── list.js         Checks a whole list and chooses what to look up
│       ├── codes.js        Known state and company type codes
│       ├── results.js      Combines decoded and register details
│       └── app.js          Connects the page: reads input, shows results
├── api/
│   └── lookup.js           The backend function: checks the request, returns results
├── src/
│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
├── scripts/
│   └── dev-server.js       Runs the application on your own computer
├── tests/                  Automated tests
├── package.json            Project settings and commands. No dependencies
└── vercel.json             Hosting region and time limit
```

- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
- **Easy to change:** codes, limits and messages are each kept in one place.
````

**new_string:**

````text
│       ├── identifiers.js  Validation and decoding rules for one entry
│       ├── list.js         Checks a whole list: lines, repeats and limits
│       ├── codes.js        Known state and company type codes
│       ├── results.js      Chooses the words to show: status, details, summary and filter
│       └── app.js          Connects the page: reads input, shows results
├── scripts/
│   └── dev-server.js       Runs the application on your own computer
├── tests/                  Automated tests
└── package.json            Project settings and commands. No dependencies
```

- **Why the rules are in `public/`:** the browser can only load files from there. They contain no secrets.
- **Easy to change:** codes, limits and messages are each kept in one place.
````

</details>

<details>
<summary>Output of tool call 1088 · 00:27:23</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 1089 · 00:27:26</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 1090 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:35</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

````text
- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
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
8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".

## 5. The backend request

`POST /api/lookup`
````

**new_string:**

````text
- **`list.js` makes no API calls.** It also prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. That list is for the experimental lookup. Production does not use it.
- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.

The exact rules and result are in [requirements.md](requirements.md), section 3.1.

## 4. From input to result: one example

A visitor pastes three lines and presses **Check**:

```
L17110MH1973PLC019786
AAA-0565
L17110MH1973PLC01978
```

1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
2. **Decide what each line is.** `list.js` checks each entry with `checkIdentifier()` in `identifiers.js`, which uses the first rule that matches ([requirements.md](requirements.md), section 2). Lines 1 and 3 are treated as CINs, and line 2 as an LLPIN.
3. **Validate and decode.** Lines 1 and 2 are valid. Line 1 is then decoded, as shown below. Line 3 is invalid, so nothing is decoded.
4. **Show.** `results.js` chooses the words, and `app.js` puts them on the page as plain text.

| Line | What the visitor sees |
|---|---|
| 1 | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
| 2 | Valid format: LLP. Listing is "Not applicable to LLPs". State and year are "Not available", because an LLPIN does not contain them |
| 3 | Invalid format: "A CIN has 21 characters. This one has 20." |

Nothing is sent to a server. Checking still works if the internet connection is lost after the page has loaded.

### How a CIN is decoded

`checkCin()` in `identifiers.js` checks the length, the characters and each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:

| Positions | Line 1 | What the page does |
|---|---|---|
| 1 | `L` | Shows "Listed". `U` means "Unlisted" |
| 2–6 | `17110` | Checks that the industry code is 5 digits. It is not decoded |
| 7–8 | `MH` | Finds the state in `codes.js`: Maharashtra |
| 9–12 | `1973` | Shows it as the year of incorporation |
| 13–15 | `PLC` | Finds the company type in `codes.js`: Public limited company |
| 16–21 | `019786` | Checks that the registration number is 6 digits. It is not decoded |

- **Unknown codes:** the page says "Not known" and gives a warning. It never guesses. The CIN stays valid, because we found no official list of these codes.
- **Unlikely years:** a year in the future or before 1850 also gives a warning, not an error.

### How an LLPIN is decoded

An LLPIN must be 3 letters, a hyphen and 4 digits, such as `AAA-0565`. It is only a reference number, so all it shows is that this is an LLP.

## 5. Experimental register lookup (not in Production)

This optional feature was built and tested, but not released. The assignment does not ask for a lookup ([requirements.md](requirements.md), section 1).

- **What it adds:** the name and status of a company or LLP, and an LLP's state and year.
- **Where it is:** only on the [`hosting-test`](https://github.com/pratham26-sr/cin-checker/tree/hosting-test) branch. `main` has none of the backend files below.
- **Why it was not released:** on 30 December 2026 we tested it twice on a private Vercel address, each time with 25 identifiers. Both times data.gov.in answered 10 and refused the next one as too many requests (HTTP 429). Slowing down to 2 requests each second did not help, so long lists could not be completed reliably.

The rest of this section is the design approved on 29 December 2026, before it was built. Some details changed during the work. The [copy of this file on `hosting-test`](https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md) has the later version.

### The design

```
 Visitor's browser                         Our backend (Mumbai)         data.gov.in
┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
│ 1. Split text into lines     │          │                      │     │          │
│ 2. Validate and decode       │          │ 4. Check input again │     │          │
│    → show results at once    │          │ 5. Look up, at most  │     │          │
│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
│ 6. Add name, status and      │ ◄─────── │                      │     │          │
│    LLP details to results    │          │                      │     │          │
└──────────────────────────────┘          └──────────────────────┘     └──────────┘
```

**Why Production can leave it out:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.

| Part | Choice | Why |
|---|---|---|
| Backend | One JavaScript function on Node.js 24, in Vercel's Mumbai region | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
| Validation rules | The same files as the page | The page and backend use the **same** rules, so they cannot disagree |

It needs these extra files:

```
├── api/
│   └── lookup.js           The backend function: checks the request, returns results
├── src/
│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
└── vercel.json             Hosting region and time limit
```

- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
- **How the backend gets the rules:** it can read the files in `public/` too.

### The extra steps

With the lookup, the example in section 4 goes on after the results are on screen. Lines 1 and 2 say "Checking the register…", and then:

1. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
2. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
3. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
4. **Reply.** It returns only the fields we need, never the key or registered addresses.
5. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".

- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
- **The backend does not rely on the page.** It still checks every identifier and applies the limit of 25 itself.

### The backend request

`POST /api/lookup`
````

</details>

<details>
<summary>Tool call 1091 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:36</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

```text
## 6. What can go wrong

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs |
```

**new_string:**

```text
### What can go wrong with a lookup

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs |
```

</details>

<details>
<summary>Output of tool call 1090 · 00:27:39</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 1092 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:41</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

```text
| Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
| Someone pastes code | Shown as plain text, never run | `app.js` |

**Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.

## 7. Hosting

Checked in each provider's own documentation on 29 December 2026:

```

**new_string:**

```text
| Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |

**Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.

## 6. What can go wrong

| Problem | What happens | Where |
|---|---|---|
| The box is empty | A message asks for at least one CIN or LLPIN | `list.js` |
| The text has more than 50,000 characters | Nothing is checked. A message gives the limit, and the text stays in the box | `list.js` |
| One line is wrong | That line says what is wrong. The other lines still get results | `identifiers.js` |
| A state or company type code is unknown | "Not known" and a warning. The page never guesses | `identifiers.js`, `results.js` |
| Someone pastes code | Shown as plain text, never run | `app.js` |
| Our own code fails unexpectedly | A plain message asks the visitor to try again. The text stays in the box | `app.js` |
| JavaScript is turned off | A message asks the visitor to turn it on | `index.html` |

## 7. Hosting

**Production:** Vercel publishes the `main` branch at https://cin-checker-inky.vercel.app. It serves the files in `public/` as they are, with no build step and no environment variables.

The comparison below also covers backend code and servers in India, because the lookup would need both. Checked in each provider's own documentation on 29 December 2026:

```

</details>

<details>
<summary>Output of tool call 1091 · 00:27:41</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 1092 · 00:27:43</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 1093 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:49</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

```text
- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
- **Changing the API key needs a new deployment** to take effect [H10].
- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.

**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.

## 8. Build steps

| Step | Result | Check before continuing |
|---|---|---|
| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
| 2 | The page, on a laptop and a phone | It works with no backend |
| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
| 4 | Full register integration | Tests T23–T38 pass |
| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |

**If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.

**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.

```

**new_string:**

```text
- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`). *Only for the lookup.*
- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window. *On 31 December 2026 it opened without signing in.*
- **Changing the API key needs a new deployment** to take effect [H10]. *Only for the lookup.*
- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.

**Tested on 30 December 2026, only for the lookup:** data.gov.in accepts requests from Vercel's Mumbai servers, and Vercel includes the shared rules file in the backend function. The limit described in section 5 was found later that day.

## 8. Build steps

The plan approved on 29 December 2026, and what happened by 31 December:

| Step | Result | Check before continuing | What happened |
|---|---|---|---|
| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done. In Production |
| 2 | The page, on a laptop and a phone | It works with no backend | Done. In Production. Not yet tried on a real phone |
| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done. The lookup ran on a private address, not in Production |
| 4 | Full register integration | Tests T23–T38 pass | Built on `hosting-test`, but not released (section 5) |
| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | The core page is the final version. The lookup tests do not apply to it |

**If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.

**The developer needs to provide:** a Vercel account and a public GitHub repository. Only the lookup also needs the API key, entered directly in Vercel's settings.

```

</details>

<details>
<summary>Tool call 1094 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:27:50</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

```text
| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
| Real lookups | A few, run by hand |
```

**new_string:**

```text
| API failures (only for the lookup) | Automated, using **fake** API responses, so tests don't use the shared limit |
| Real lookups (only for the lookup) | A few, run by hand |
```

</details>

<details>
<summary>Output of tool call 1093 · 00:27:53</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 1094 · 00:27:56</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

*[31 December 2026, 00:28:00 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 00:27:59</summary>

```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, AskUserQuestion, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; it is now **31 Dec 2026, about 00:25 IST**). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable steps, stop for approval at each phase. The user wants to **finish and submit, not polish**.

**Final decision by the user (31 Dec 2026):** "Submit the stable CIN/LLPIN format validator and decoder without the experimental live register lookup." "We will not merge or release the experimental lookup."

**CURRENT TASK: latest user message, verbatim:**

"We have completed the Production-readiness audit. The application itself is ready, but four documentation files contain outdated or misleading information.

Prepare documentation-only corrections for my review.

### Files to correct

1. `docs/architecture.md`
   - The current Production application is a static frontend.
   - Correct descriptions that present `api/lookup.js` and `src/register.js` as part of the Production architecture.
   - Explain the actual Production architecture and CIN/LLPIN decoding flow.
   - Do not delete historical research or useful explanations. Clearly distinguish experimental work from Production.

2. `docs/requirements.md`
   - Correct wording that incorrectly makes live register lookup mandatory for the original assignment.
   - Preserve the distinction between the original assignment requirements and optional enhancements.
   - Do not silently change approved technical limits or historical decisions.

3. `CLAUDE.md`
   - Correct outdated statements claiming hosting has not started.
   - State that the Production application is publicly deployed on Vercel.
   - Clarify that live register lookup exists on `hosting-test` but is not included in Production.
   - Correct outdated plans that imply the lookup must be released.

4. `README.md`
   - Correct the outdated statement around line 93 describing register lookup as planned.
   - Accurately describe the current Production functionality.

### Important restrictions
- Work on `main`, not `hosting-test`.
- First verify the working tree and branch.
- Do not merge or cherry-pick anything from `hosting-test`.
- Do not modify application code, tests, configuration or AI chat exports.
- Do not delete experimental lookup code or files.
- Do not change Vercel or Production.
- Do not commit or push.
- Preserve unrelated documentation.

### Final report
Show:
1. Exact diff for all four files.
2. Explanation of each correction.
3. Confirmation that Production functionality and code were untouched.
4. Git status and current branch.
5. Any remaining documentation inaccuracies.

Stop and wait for my approval."

**Status: working tree verified and switched to `main`; facts collected; NO documentation edit has been made yet.**

**Standing rules still in force (verbatim from user messages):**
- "Pause for my approval whenever authentication or permissions are required." "Keep human confirmation enabled for all Vercel mutations." "Do not modify package dependencies…; ask me first." "Do not: … Change production settings. … Disable deployment protection."
- "Do not commit unrelated files." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass."
- "Do not change Vercel settings or firewall rules." "Do not modify the API key or environment variables." "Do not make repeated real requests to data.gov.in."
- "Do not introduce new features or unnecessary refinements." "Do not make further refinements just for theoretical edge cases." "Do not modify or delete: `.env`, `ai-chats/claude-code/`, `scripts/export_claude_chats.py`". "Do not use `git add .` or `git add -A`."
- Preview test: "Run this test only once. Do not repeat it, even if it fails." (the one approved run is used up; never send real lookups again without new approval).
- Audit message: "Do not merge `hosting-test`. Do not cherry-pick commits. Do not deploy or change Vercel settings. Do not push or commit. Do not delete experimental lookup code. Do not modify AI conversation exports. Do not make cosmetic changes or add features."
- API key: "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." "Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Do not install dependencies unless absolutely necessary." "Never include .env, chat exports, export scripts or temporary files." "Do not log submitted identifiers or secrets."
- Never to be committed (until the user approves the final chat export): `ai-chats/claude-code/`, `scripts/export_claude_chats.py`, `.env`, any key, secret, credential or private chat export. "Do not delete or modify these files."
- The older rules "Work ONLY on `hosting-test`" / "Do not switch to `main`" are replaced for this task by "Work on `main`, not `hosting-test`."

## 2. Key Technical Concepts

- Production = static site: HTML/CSS/vanilla JS modules in `public/`, served by Vercel (free plan) with no build step; no backend, database, API key or dependencies. Node.js 24 only for the local dev server and built-in test runner.
- Validation/decoding runs entirely in the browser: `app.js` → `checkList()` (`list.js`) → `checkIdentifier()`/`checkCin()`/`decodeCin()`/`findCinWarnings()` (`identifiers.js`) → `codes.js` → wording in `results.js` → drawn by `app.js` with `textContent`.
- Register lookup = optional experiment only on `hosting-test` (Vercel function `api/lookup.js` + `src/register.js` + `public/js/lookup.js` + `vercel.json`, data.gov.in API, key set for Preview only).
- Line endings: the four docs are LF in Git and CRLF in the working copy (`core.autocrlf=true`); keep that and check `git ls-files --eol` and `git diff` afterwards.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`. **Current branch: `main`** at `be87d0a` (= origin/main = GitHub main = live Production). `hosting-test` = origin/hosting-test = `a3d0a1a` (3 commits not in main; none the other way). Nothing changed, staged or stashed; untracked only `ai-chats/claude-code/` and `scripts/export_claude_chats.py` (unharmed by the switch; fingerprints in scratchpad `docsfix/untracked-before.sha`, 4 files).

**Files on main:** `.gitignore`, `CLAUDE.md`, `README.md`, `ai-chats/.gitkeep`, `docs/{architecture,requirements,research}.md`, `package.json`, `public/index.html`, `public/styles.css`, `public/js/{app,codes,identifiers,list,results}.js`, `scripts/dev-server.js`, `src/.gitkeep` (empty folder), `tests/{dev-server,identifiers,list,results}.test.js`, and `.gitkeep` files.
**Only on hosting-test:** `api/hosting-check.js`, `api/lookup.js`, `public/js/lookup.js`, `src/register.js`, `tests/app.test.js`, `tests/lookup-api.test.js`, `tests/lookup.test.js`, `tests/pretend-clock.js`, `tests/register.test.js`, `vercel.json`.

**Section numbers that must stay valid** (code comments, tests and docs refer to them): requirements.md 3.1, 4.3, 4.4, 14, 14.1; architecture.md internal "See section 7" (line 38), "section 3.1" of requirements (97), "section 14 of the requirements" (184). So keep the numbering of both documents.

### Planned corrections (none applied yet)

**`docs/architecture.md`** (213 lines). Keep sections 1–10; Production content first in each, everything about the lookup gathered in section 5, retitled "Experimental register lookup (not in Production)":
- Line 5 status row → approved 29 Dec 2026, corrected 31 Dec 2026 because Production does not include the lookup; add Production row (https://cin-checker-inky.vercel.app, from `main`).
- §1 (lines 8–28): now says "two parts" with a backend. Replace by: Production is a static website; Vercel sends the files in `public/`, everything then happens in the browser; no backend, database or API key; nothing pasted is sent anywhere; new small diagram (split text → decide what each line is → validate and decode → show); main idea: all assignment details of a CIN are in the CIN itself; pointer to section 5. Old diagram and "main idea" text move to §5.
- §2 (30–49): move "Backend" row (and "shared by page and backend" reason) to lookup-only; hosting row without "Mumbai region" for Production; mark the Express and "Calling data.gov.in from the browser" rows as about the lookup.
- §3 (51–97): tree = Production files only; `results.js` = chooses the words to show (status, details, summary, filter), not "Combines decoded and register details"; move `api/lookup.js`, `src/register.js`, `vercel.json`, "Why `src/` is separate", "Matching replies to lines" and "The backend does not rely on this" to §5; line 92 "Later, `app.js` sends that list to the backend" → in Production nothing uses `identifiersToLookUp`.
- §4 (99–116): Production trace of `L17110MH1973PLC019786`, `AAA-0565`, `L17110MH1973PLC01978` through app.js → list.js (limits 50,000 characters, line numbers, blank lines, repeats) → identifiers.js (first matching rule ID-1; trims ends, capitalises a–z; 21 characters; six sections; all errors; warnings for unknown codes/unlikely years never make it invalid) → codes.js → results.js → app.js (textContent, 100 at a time). Add CIN decoding table: 1 `L` Listed/U Unlisted; 2–6 `17110` industry code, checked for 5 digits, not decoded; 7–8 `MH` Maharashtra from `codes.js`; 9–12 `1973` year; 13–15 `PLC` Public limited company from `codes.js`; 16–21 `019786` registration number, checked for 6 digits, not decoded. LLPIN: 3 letters, hyphen, 4 digits; only "LLP" can be said; listing "Not applicable to LLPs"; state and year "Not available" with "An LLPIN does not contain this."; line 3: "A CIN has 21 characters. This one has 20." Remove 'Both say "Checking the register…"' from Production; old steps 4–8 move to §5.
- §5 (118–138 stay in place): add status (code only on `hosting-test`), what it adds (name, status, LLP state/year), why not released, statement that the rest is the design approved on 29 Dec 2026 and that the copy of the file on `hosting-test` has the final details (link https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md), then old diagram, extra files, steps 4–8, backend request, reply matching, lookup failure rows (lines 144–150) and accepted risk (153).
- §6: Production failures only: empty input (list.js: "Enter at least one CIN or LLPIN, one per line."), over 50,000 characters (nothing checked, message, text stays), one wrong line doesn't stop others, unknown code → "Not known" + warning, pasted code shown as plain text (app.js), unexpected error → plain message, text kept (app.js `safely()`), JavaScript off → noscript message (index.html).
- §7 (155–174): keep comparison table; add how Production is hosted; mark default-region and API-key bullets as lookup only; production address opens without login (checked 31 Dec 2026); keep commercial-use bullet; "Not yet proven" → tested on 30 Dec 2026: data.gov.in answered from Mumbai and the shared rules file was included, but it refused longer lists.
- §8 (176–188): keep plan, add outcome column (1 done; 2 done and online, real phone not tried; 3 done on 30 Dec on a private Preview; 4 built and tested on `hosting-test`, not released; 5 Production is steps 1 and 2); API key needed only for the lookup.
- §9 (190–198): mark "API failures" and "Real lookups" as lookup only; `npm test` on `main` has 224 tests.
- §10 unchanged.

**`docs/requirements.md`** (874 lines; do not change limits, IDs or history):
- Line 5 table: add Production row (core page only; lookup optional, not released).
- Line 13: MUST/SHOULD for the lookup apply only if it is released; it is our optional addition, not an assignment requirement.
- New unnumbered subsection "What applies to Production" near "How to read this document"/Terms: decision of 31 Dec 2026, reason, honest cost (an LLP's state and year stay "Not available"), lookup requirements stay unchanged as a record; table of lookup-only parts: VAL-2; IN-11, IN-15, IN-16; LIST-7 to LIST-9 (code still does it, Production does not use the result); 5.1 register column; all of 6; section 7 register states, ST-1, ST-2, ST-3, ST-5; section 8 "found" columns, name, status, OUT-1 to OUT-7, OUT-9, OUT-10; DATA-4 to DATA-8 and the "From register" label; Lookup messages; SEC-1, SEC-2, SEC-3, SEC-5, SEC-7; REL-2, REL-4 to REL-8; 14.3, 14.4 and every test needing a lookup.
- Lines 51–54 ("Our addition", "We add one because…") → optional, not in Production; line 60 (1.1) Production answers only the first question; line 79 scope bullet; 5.1 (315) Production shows the last column, no name/status; short "Lookup only, not in Production" labels at 6, 14.3, 14.4; section 7 (365) Production has only Invalid format, Not supported, Valid format; section 8 (385) Production shows details 1–7, no name/status; line 567 acceptance wording (core page: MUST tests that need no lookup); 737–742 build order outcome; 819 (16.3 #1) answered 30 Dec; 830 (section 17) show "Not available" and say why; section 18 note that T23–T29, T47, T48 need the lookup and T54 plus the automated tests cover the same CIN details.

**`CLAUDE.md`** (102 lines): lines 20–26 (additional features: only on `hosting-test`, not in Production); 43 build order outcome; 49 the lookup list is unused in Production; 50 "runs only on the developer's computer so far" → public at https://cin-checker-inky.vercel.app, deployed by Vercel from `main`; 56 last sentence about a permanent browser suite waiting for the hosting test; 57 "Hosting and register lookups have not been started" → new lookup bullet (experiment on `hosting-test`, tests failed, do not merge or release without the developer's approval), keep Safari/Firefox/phones/screen readers untested; 97–98 `api/` and the code in `src/` exist only on `hosting-test`; 102 "Folders are created when their phase starts…lists the planned files".

**`README.md`** (101 lines): only line 93 ("The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.") → no backend; docs also describe an experimental register lookup built on `hosting-test`, not part of the app; assignment does not ask for one; in testing the government service answered only the first 10 of 25 numbers. All other README statements were verified correct.

**Facts verified for these texts:** early hosting test on 30 Dec 2026: temporary function on a private Preview made five real lookups from Mumbai, four succeeded in 348–519 ms, one timed out after 8 s. Two Preview tests with 25 numbers on 30 Dec (21:37 without spacing; 23:58 with at least 500 ms between requests): both times 10 answered, the 11th refused with HTTP 429, 15 marked rate limited. No documented limit exists (research 10.7, 11.9: about 90 lookups over minutes triggered 429 once; 60 lookups in 69 seconds did not). Production: Vercel connected to github pratham26-sr/cin-checker, production branch `main`, no framework/build/output settings, `DATA_GOV_IN_API_KEY` set for Preview only.

**Remaining inaccuracies to list in the report (not to change):** code comments on main (`public/js/identifiers.js:1` "shared by the browser and the backend"; `public/js/list.js:3` about choosing what to look up); `docs/research.md` is a dated record of 29 Dec that recommends a lookup; README's project structure omits `ai-chats/` (add when chats are committed) and the empty `src/`; requirements 16.1 (how to export the chat) still open.

**Original brief:** the user's pasted copy, saved in scratchpad `final/brief.txt`. Key quotes: "Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means: Valid or not (and if not, exactly what is wrong), Company or LLP, Listed or unlisted, State, Year of incorporation, Company type (public, private, one-person company, government company, …)"; "Research the CIN format yourself. Then put the page online on any free host"; scoring "AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions"; send live link, public GitHub repo, "full AI chats. Every conversation you had with AI for this task, unedited" as Markdown in `ai-chats` (share links too for Claude.ai/ChatGPT; "For Claude Code, Cursor or another editor, export the chat history into that same folder"; "Don't ask the AI to write out the chat for you"), a video ("About 5 minutes, 10 at most", screen and camera, not read from a script, "don't ask AI to write a script"); "Without the AI chats and the video, the project is not reviewed."; "Send everything from the Send your work tab by Thursday, 31 December at 11:59 pm India time." It never mentions a lookup, register or API.

**Scratchpad** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\`: `audit/` (exact copy of main in `audit/main`, fresh clone in `audit/clone`, live files in `audit/live`, scripts `independent.mjs`, `live-page.mjs`, `secrets.mjs`, `chat-key*.mjs`, screenshots in `audit/out`), `paced/` (one-run.mjs, results, logs, lock `results/ALREADY-RUN.txt`), `preview/`, `final/`, `docsfix/` (new, for this task), `vercel-setup/` (run Vercel CLI from here so no `.vercel` folder appears in the project).

**Memory (outside the project):** I created `paced-preview-test.md` and added its line to `MEMORY.md`; both say the release decision is still open, which is now outdated.

## 4. Errors and fixes

- **API key false alarm:** a scan reported the key in 2 chat-record files. Investigation: only its first 16 characters matched; the first 25 characters are identical to data.gov.in's public sample key (56 characters), so 31 are unique. No unique piece appears in 56 chat/export files or 81 Git files and commits. The user was told it was a false alarm. For future scans search only the unique part (characters 26–56).
- Vercel log query with `--since 1h` failed (free plan: only the last 30 minutes); `--since 25m` works.
- My pacing idea (500 ms) did not fix the rate limit; reported openly to the user.
- The Vercel MCP plugin needs authorisation and cannot be used here; the Vercel CLI works.

## 5. Problem Solving / checks and results

- **"Have we done preview test after pacing?"** Answered no; recommended one run.
- **Paced Preview test (30 Dec 23:58 IST, commit `a3d0a1a`, deployment `dpl_HBYi4r8Tm4v311pGfaq7E2uskgMu`):** rehearsed three times locally with a pretend register, then run once: 5 found, 5 not found, 15 rate limited, 0 other; 6.6 s; earlier 10 results and all 25 format results kept; no browser errors; one POST, HTTP 200, function 6,037 ms, one log line `Register lookup: 15 of 25 unavailable (rate_limited: 15)`. Result FAIL; I recommended not releasing.
- **Production-readiness audit (31 Dec, read-only), verdict given: NOT READY FOR SUBMISSION, only because the AI chats are not on GitHub and no video was seen; the app has no defects.** Evidence: hosting-test contains no fix that main lacks; fresh clone works, `npm test` 224 tests: 223 passed, 1 skipped (Windows file link, EPERM), `npm start` works; 7 live files identical to main; other paths (`/api/lookup`, `.env`, docs, etc.) give 404; http redirects to https; repo page opens without sign-in; no fetch/API/env use in Production code, 0 dependencies; live rules equal my independent version on 409,800 entries; 47 state codes and 10 types match the documents; 34 of 34 Chrome checks on the live page passed (55 tricky entries, empty/very long input, 2,251 lines, offline, keyboard, ten screen sizes 320–1920 px, contrast ≥ 5.76); no secrets in Git. Untested: Safari, Firefox, real phones, screen readers. Point to be ready to explain: unknown state code (ZZ) or future year (2099) shows "Valid format" with a warning (approved decision).
- **Current task so far:** switching checked safe; `git switch main` done; 0 private/untracked files changed.

## 6. All user messages

Condensed from earlier summaries: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, pasted original brief with decisions, architecture approved. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, security audit, push of `main` only. 54–55. Vercel CLI/plugin setup ("Let me complete any browser-based authentication myself."). 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62–71. Register lookup implementation, reviews and corrections (30,000 and 600 bytes final). 72–74. Commit `feat: add register lookup` and push to hosting-test only. 75. Controlled Preview test, with approval to use their sign-in for that round. 76–78. Pacing change, two corrections, final review. 79. Commit `feat: space out register requests`. 80. Push `hosting-test`. 81. Determine whether the lookup is required by the assignment (answered: optional; LLP state/year unclear).
82. "Have we done preview test with 25 identifiers after pacing"
83. "Run the one final controlled Preview test for the paced register lookup." (same 25 numbers, exactly once through the Preview UI, no additional API requests, no changes, "Do not expose API keys, authentication tokens or private credentials", "Keep `main` and Production untouched", report and stop): done.
84. "We have made the final decision for the FileSure assignment: Submit the stable CIN/LLPIN format validator and decoder without the experimental live register lookup…" with the read-only Production-readiness audit and five-part report: done.
85. **Latest:** documentation-only corrections on `main` (verbatim in section 1).

## 7. Pending Tasks

1. **Make the four documentation corrections on `main`, verify them, report with the exact diffs, then stop and wait for approval** (no commit, no push).
2. Update my own memory (`paced-preview-test.md` and its `MEMORY.md` line): decided on 31 Dec 2026 to submit without the lookup; do not merge or release it.

Later, only with explicit approval: commit/push the docs to `main` (triggers a harmless redeploy of identical files); full unedited AI chat export as Markdown in `ai-chats/` on `main`, last (trial export `ai-chats/claude-code/cin-checker-full-chat.md` covers only about 14 of 82+ messages; method still open; scan for the unique part of the key; include chats from any other AI tool with share links; the user must check their messages appear in full); the video (never write a script); opening the live link on a real phone; sending everything through the "Send your work" tab.

## 8. Current Work

I had just verified the working tree, switched to `main` (clean, `be87d0a`, same as GitHub), checked line endings and section references, and collected the facts about the hosting and lookup tests. I had read all four documents on `main` in full during the audit and designed the corrections listed in section 3. No file has been edited yet.

## 9. Optional Next Step

Apply the edits in section 3 with the Edit tool (Read each file first; they are now the `main` versions in the working tree), following "Prepare documentation-only corrections for my review." Then verify: only the four files changed (`git diff --stat`; `git diff --quiet HEAD -- public scripts tests package.json .gitignore docs/research.md`), nothing staged, untracked files unchanged (`docsfix/untracked-before.sha`), line endings kept, quoted messages equal the code, tables well formed, GitHub links to `hosting-test` return 200, no old useful explanation lost (list removed lines), every remaining mention of the lookup/backend clearly marked, `npm test` still 224/223/1 (run with `env -u DATA_GOV_IN_API_KEY`), live site unchanged. Update memory. Then report in this order: first line "Written for: FileSure's reviewers and other readers of the public repository.", exact diffs of all four files in diff blocks, explanation of each correction, confirmation that Production and code are untouched, Git status and branch, remaining inaccuracies; "Stop and wait for my approval."

**Style constraints in force:** plain language; short, clear sentences; lead with the outcome; markdown links for project file references (relative to project root), full absolute paths for scratchpad files; they/them for unstated pronouns; no spawning agents unless asked; never edit files in `ai-chats/`; keep experiments in the scratchpad; set `GIT_OPTIONAL_LOCKS=0` for read-only Git.

If specific details from before compaction are needed, read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

</details>

### Claude · 31 December 2026, 00:28:03 IST

`docs/architecture.md` now has its edits. Next I'll read the rest of `docs/requirements.md`, plus the code the new wording describes, so every statement can be checked against it.

<details>
<summary>Tool call 1095 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:28:04</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `83`

**limit:** `420`

</details>

<details>
<summary>Output of tool call 1095 · 00:28:04</summary>

````text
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
````

</details>

<details>
<summary>Tool call 1096 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:28:05</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `503`

**limit:** `372`

</details>

<details>
<summary>Output of tool call 1096 · 00:28:05</summary>

```text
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
819	1. Does the API work from a free host with servers in India? (REL-5)
820	2. What exact attribution text does the open data licence require? (DATA-7)
821	3. What do `ULL`, `FLC` and `PLN` officially mean?
822	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
823	
824	## 17. Where the assignment and research conflict
825	
826	None of these prevents us from meeting the assignment.
827	
828	| Assignment expects | Research found | How we handle it |
829	|---|---|---|
830	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
831	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
832	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
833	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
834	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
835	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
836	
837	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
838	
839	### Corrections to our own earlier documents
840	
841	| Earlier statement | Original assignment |
842	|---|---|
843	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
844	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
845	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
846	| Chat logs can be any text format | They must be Markdown |
847	
848	## 18. Assignment checklist
849	
850	Every requirement in the original assignment:
851	
852	| Original wording | Covered by | Tests |
853	|---|---|---|
854	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
855	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
856	| "Company or LLP" | OUT-8 | T47, T48 |
857	| "Listed or unlisted" | Section 8 | T23–T25 |
858	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
859	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
860	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
861	| "Research the CIN format yourself" | research.md | n/a |
862	| "any free host" | DEL-1 | T43 |
863	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
864	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
865	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
866	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
867	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
868	| "open for anyone, without signing in" | DEL-2 | T49 |
869	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
870	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
871	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
872	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
873	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
874	
```

</details>

<details>
<summary>Tool call 1097 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js · 00:28:05</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js`

</details>

<details>
<summary>Output of tool call 1097 · 00:28:05</summary>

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
<summary>Tool call 1098 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js · 00:28:06</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js`

</details>

<details>
<summary>Output of tool call 1098 · 00:28:06</summary>

```text
1	// Checks everything the user submitted: lines, duplicates and limits.
2	// The rules for a single entry are in identifiers.js.
3	// This file only chooses which identifiers to look up. It never sends a request.
4	// IDs such as LIST-1 refer to docs/requirements.md, section 3.1.
5	
6	import { checkIdentifier, normalize } from "./identifiers.js";
7	
8	const MAX_INPUT_LENGTH = 50_000; // the same number as 50000
9	const MAX_LOOKUPS = 25; // different valid identifiers, not lines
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
<summary>Tool call 1099 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js · 00:28:06</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js`

</details>

<details>
<summary>Output of tool call 1099 · 00:28:06</summary>

```text
1	// Turns the entries from checkList() into the words shown on the page.
2	// This file never validates anything and never touches the page, so Node can test it.
3	// It returns plain text. The page must show it with textContent, never as HTML (SEC-6).
4	// IDs such as UX-6 refer to docs/requirements.md.
5	
6	import { normalize } from "./identifiers.js";
7	
8	const RESULTS_PER_STEP = 100; // UX-6
9	const MAX_SHOWN_CHARACTERS = 100; // IN-12
10	
11	const DECODED = "Decoded from CIN"; // DATA-1
12	
13	// What an entry that is not valid appears to be (section 8).
14	const APPEARS_TO_BE = {
15	  CIN: "Entered as a CIN (company)",
16	  LLPIN: "Entered as an LLPIN (LLP)",
17	  FOREIGN: "Foreign company number",
18	  UNKNOWN: "Not recognised",
19	};
20	
21	// The label says "format" because we have not checked that the company or LLP exists.
22	export function getStatus(entry) {
23	  if (entry.valid) return { name: "valid", label: "Valid format" };
24	  if (entry.kind === "FOREIGN") return { name: "unsupported", label: "Not supported" };
25	  return { name: "invalid", label: "Invalid format" };
26	}
27	
28	// The details to show for one entry, in order. Each has { label, value, source, note }.
29	// source and note are null when there is nothing to say.
30	export function getDetails({ kind, valid, decoded }) {
31	  if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];
32	
33	  if (kind === "LLPIN") {
34	    const note = "An LLPIN does not contain this.";
35	    return [
36	      detail("Company or LLP", decoded.entity),
37	      detail("Listing", "Not applicable to LLPs"),
38	      detail("State", "Not available", null, note),
39	      detail("Year of incorporation", "Not available", null, note),
40	      detail("Company type", "LLP"),
41	    ];
42	  }
43	
44	  const { entity, listing, state, year, type } = decoded;
45	  return [
46	    detail("Company or LLP", entity),
47	    detail("Listing", listing, DECODED),
48	    detail("State", state.name ?? notKnown(state.code), DECODED),
49	    detail("Year of incorporation", year.code, DECODED),
50	    detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
51	  ];
52	}
53	
54	function detail(label, value, source = null, note = null) {
55	  return { label, value, source, note };
56	}
57	
58	function notKnown(code) {
59	  return `Not known (code ${code})`;
60	}
61	
62	// The entry as the user typed it, without blank characters at the ends, and shortened
63	// if it is very long (IN-12). entry.original itself is never changed.
64	export function getShownText({ original, normalized }) {
65	  // normalize() removes only the ends and keeps the length of the rest. So we need
66	  // only find where the text starts. Its own rule decides what counts as blank.
67	  let start = 0;
68	  while (start < original.length && normalize(original[start]) === "") start++;
69	  const text = original.slice(start, start + normalized.length);
70	
71	  const characters = [...text]; // by character, so an emoji is never cut in half
72	  if (characters.length <= MAX_SHOWN_CHARACTERS) return text;
73	  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
74	}
75	
76	// Characters that look like nothing or like an ordinary space: control and formatting
77	// characters, unusual spaces, and others such as U+2800. An ordinary space is not included.
78	const INVISIBLE = /((?! )[\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800])/u;
79	
80	// Splits text into parts for the page. An invisible character becomes its code, so that the
81	// user can see it (UX-9). This is only for display: the text that is checked never changes.
82	export function splitInvisible(text) {
83	  // The brackets in INVISIBLE make split() keep the characters it splits at.
84	  return text.split(INVISIBLE).filter((part) => part !== "").map((part) => {
85	    if (!INVISIBLE.test(part)) return { text: part, invisible: false };
86	    const code = part.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
87	    return { text: `U+${code}`, invisible: true };
88	  });
89	}
90	
91	export function needsAttention(entry) {
92	  return !entry.valid || entry.warnings.length > 0;
93	}
94	
95	// Always give this ALL the entries, not only those on the page (UX-7).
96	export function filterEntries(entries, onlyNeedsAttention) {
97	  return onlyNeedsAttention ? entries.filter(needsAttention) : entries;
98	}
99	
100	// The next group to add to the page, after those already there (UX-6).
101	export function getNextEntries(entries, alreadyShown) {
102	  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
103	}
104	
105	// Such as "4 entries: 2 with a valid format, 2 with an invalid format. 1 repeat." (ST-4)
106	// Always give this ALL the entries. Repeats and warnings overlap with the other counts,
107	// so they come after the full stop.
108	export function summarize(entries) {
109	  const count = (matches) => entries.filter(matches).length;
110	  const valid = count((entry) => getStatus(entry).name === "valid");
111	  const invalid = count((entry) => getStatus(entry).name === "invalid");
112	  const unsupported = count((entry) => getStatus(entry).name === "unsupported");
113	  const repeats = count((entry) => entry.sameAsLine !== null);
114	  const warned = count((entry) => entry.warnings.length > 0);
115	
116	  const statuses = [];
117	  if (valid > 0) statuses.push(`${formatNumber(valid)} with a valid format`);
118	  if (invalid > 0) statuses.push(`${formatNumber(invalid)} with an invalid format`);
119	  if (unsupported > 0) statuses.push(`${formatNumber(unsupported)} not supported`);
120	
121	  let summary = `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}: ${statuses.join(", ")}.`;
122	  if (repeats > 0) summary += ` ${formatNumber(repeats)} ${repeats === 1 ? "repeat" : "repeats"}.`;
123	  if (warned > 0) summary += ` ${formatNumber(warned)} with a warning.`;
124	  return summary;
125	}
126	
127	function formatNumber(number) {
128	  return number.toLocaleString("en-US");
129	}
130	
```

</details>

<details>
<summary>Tool call 1100 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js · 00:28:07</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js`

</details>

<details>
<summary>Output of tool call 1100 · 00:28:07</summary>

```text
1	// Connects the page: reads the text box, checks it, and shows the results.
2	// The rules are in identifiers.js and list.js. The wording is in results.js.
3	// Everything is added with textContent, so pasted text can never run as HTML (SEC-6).
4	
5	import { currentYearInIndia } from "./identifiers.js";
6	import { checkList } from "./list.js";
7	import {
8	  filterEntries,
9	  getDetails,
10	  getNextEntries,
11	  getShownText,
12	  getStatus,
13	  needsAttention,
14	  splitInvisible,
15	  summarize,
16	} from "./results.js";
17	
18	const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
19	const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
20	const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
21	
22	const find = (id) => document.getElementById(id);
23	const textBox = find("identifiers");
24	const inputError = find("input-error");
25	const checkButton = find("check-button");
26	const exampleButton = find("example-button");
27	const results = find("results");
28	const resultsHeading = find("results-heading");
29	const attentionFilter = find("filter-attention");
30	const resultList = find("result-list");
31	const moreButton = find("more-button");
32	
33	let allEntries = []; // everything from the last check
34	let matchingEntries = []; // the entries that pass the filter
35	let shownCount = 0; // how many of those are on the page
36	let checkedText = null; // the exact text that gave the results on the page
37	
38	textBox.addEventListener("input", safely(handleTextChange));
39	checkButton.addEventListener("click", safely(checkOnce));
40	exampleButton.addEventListener("click", safely(fillExample));
41	moreButton.addEventListener("click", safely(showMore));
42	find("filter-all").addEventListener("change", safely(applyFilter));
43	attentionFilter.addEventListener("change", safely(applyFilter));
44	
45	// Wraps a function so that an unexpected error becomes a plain message.
46	// Results are hidden too, because they may be only half drawn.
47	function safely(action) {
48	  return async () => {
49	    try {
50	      await action();
51	    } catch (error) {
52	      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
53	      showInputError(UNEXPECTED_PROBLEM);
54	    }
55	  };
56	}
57	
58	// ---------- Checking ----------
59	
60	// The button stays off until the results are on screen, so a double click checks once (UX-4).
61	async function checkOnce() {
62	  checkButton.disabled = true;
63	  try {
64	    check();
65	    await nextPaint();
66	  } finally {
67	    checkButton.disabled = false;
68	  }
69	}
70	
71	function check() {
72	  // The year is worked out on every check, because a page can stay open past New Year.
73	  const text = textBox.value;
74	  const { error, entries } = checkList(text, currentYearInIndia());
75	  if (error) {
76	    showInputError(error.message);
77	    return;
78	  }
79	
80	  clearInputError();
81	  allEntries = entries;
82	  showSummary();
83	  find("filter-all").checked = true;
84	  applyFilter();
85	
86	  checkedText = text; // only now, because everything above has worked
87	  setOutdated(false);
88	  results.hidden = false;
89	  resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
90	  resultsHeading.focus({ preventScroll: true });
91	}
92	
93	function nextPaint() {
94	  return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
95	}
96	
97	// The user's text is never changed or removed (UX-3).
98	function showInputError(message) {
99	  clearResults();
100	  inputError.textContent = message;
101	  inputError.hidden = false;
102	  textBox.setAttribute("aria-invalid", "true");
103	  textBox.focus();
104	}
105	
106	function clearInputError() {
107	  inputError.hidden = true;
108	  inputError.textContent = "";
109	  textBox.removeAttribute("aria-invalid");
110	}
111	
112	// Old results stay while the user corrects the text, because they list the mistakes to fix.
113	// The browser fires "input" for typing, pasting, cutting and undoing, but not for our own changes.
114	function handleTextChange() {
115	  clearInputError();
116	  if (!results.hidden) setOutdated(textBox.value !== checkedText);
117	}
118	
119	function setOutdated(isOutdated) {
120	  find("outdated-notice").hidden = !isOutdated;
121	  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
122	}
123	
124	function clearResults() {
125	  setOutdated(false);
126	  results.hidden = true;
127	  resultList.replaceChildren();
128	}
129	
130	function fillExample() {
131	  const wouldLoseText = textBox.value.trim() !== "" && textBox.value !== EXAMPLE;
132	  if (wouldLoseText && !window.confirm("Replace your text with the example?")) return;
133	  textBox.value = EXAMPLE;
134	  clearInputError();
135	  clearResults();
136	  textBox.focus();
137	}
138	
139	// ---------- Showing results ----------
140	
141	function showSummary() {
142	  const formatNumber = (number) => number.toLocaleString("en-US");
143	  find("summary").textContent = summarize(allEntries);
144	  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
145	  find("filter-attention-text").textContent =
146	    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
147	}
148	
149	// Filters every entry, then starts again from the first 100 matches (UX-7).
150	function applyFilter() {
151	  matchingEntries = filterEntries(allEntries, attentionFilter.checked);
152	  shownCount = 0;
153	  resultList.replaceChildren();
154	  find("nothing-to-show").hidden = matchingEntries.length > 0;
155	  showNextEntries();
156	}
157	
158	// Builds the next group away from the page, then adds it in one step (UX-6).
159	function showNextEntries() {
160	  const group = document.createDocumentFragment();
161	  const entries = getNextEntries(matchingEntries, shownCount);
162	  for (const entry of entries) group.append(drawEntry(entry));
163	  resultList.append(group);
164	  shownCount += entries.length;
165	
166	  const [shown, total] = [shownCount, matchingEntries.length].map((number) => number.toLocaleString("en-US"));
167	  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";
168	
169	  const next = getNextEntries(matchingEntries, shownCount).length;
170	  moreButton.hidden = next === 0;
171	  moreButton.textContent = `Show ${next} more`;
172	}
173	
174	// Moves the keyboard position to the first new result, because the button may disappear.
175	function showMore() {
176	  const firstNew = shownCount;
177	  showNextEntries();
178	  resultList.children[firstNew].focus({ preventScroll: true });
179	}
180	
181	function drawEntry(entry) {
182	  const status = getStatus(entry);
183	  const item = createElement("li", `result result-${status.name}`);
184	  item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
185	
186	  const head = createElement("div", "result-head");
187	  head.append(createElement("span", "result-line", `Line ${entry.line}`));
188	  // <bdi> keeps right-to-left text from affecting the text around it.
189	  const shownText = createElement("bdi", "result-text");
190	  appendVisible(shownText, getShownText(entry));
191	  head.append(shownText);
192	  if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
193	  head.append(drawStatus(status));
194	  item.append(head);
195	  if (shownText.querySelector(".invisible-character")) {
196	    item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
197	  }
198	
199	  if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));
200	
201	  const details = getDetails(entry);
202	  item.append(drawDetails(details), ...drawSources(details));
203	  if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
204	  return item;
205	}
206	
207	function drawStatus({ name, label }) {
208	  const status = createElement("span", "result-status");
209	  const symbol = createElement("span", "result-symbol", STATUS_SYMBOLS[name]);
210	  symbol.ariaHidden = "true"; // screen readers read the label instead
211	  status.append(symbol, label);
212	  return status;
213	}
214	
215	function drawMessages(messages, className, prefix = "") {
216	  const list = createElement("ul", className);
217	  for (const { message } of messages) {
218	    const line = createElement("li", "", prefix);
219	    appendVisible(line, message); // a message can quote what the user typed
220	    list.append(line);
221	  }
222	  return list;
223	}
224	
225	// Adds text to an element, with a marked code in place of each invisible character (UX-9).
226	function appendVisible(element, text) {
227	  for (const part of splitInvisible(text)) {
228	    element.append(part.invisible ? createElement("span", "invisible-character", part.text) : part.text);
229	  }
230	}
231	
232	function drawDetails(details) {
233	  const list = createElement("dl", "result-details");
234	  for (const { label, value, note } of details) {
235	    const row = document.createElement("div");
236	    const description = createElement("dd", "", value);
237	    if (note) description.append(createElement("small", "", note));
238	    row.append(createElement("dt", "", label), description);
239	    list.append(row);
240	  }
241	  return list;
242	}
243	
244	// Says once where the details came from, such as "Decoded from CIN: listing, state" (DATA-1).
245	function drawSources(details) {
246	  const sources = new Set(details.map((detail) => detail.source).filter((source) => source !== null));
247	  return [...sources].map((source) => {
248	    const labels = details.filter((detail) => detail.source === source).map((detail) => detail.label.toLowerCase());
249	    return createElement("p", "result-source", `${source}: ${labels.join(", ")}`);
250	  });
251	}
252	
253	function createElement(tag, className, text = "") {
254	  const element = document.createElement(tag);
255	  if (className) element.className = className;
256	  element.textContent = text;
257	  return element;
258	}
259	
```

</details>

**Progress note · 00:29:25**

The app code matches the architecture text so far, so I'm checking the page wording, the research on code lists, and the tests that cover CIN details before I edit the requirements.



<details>
<summary>Tool call 1101 · Grep: noscript|format|register|registered|exist|LLP · 00:29:25</summary>

**pattern:** `noscript|format|register|registered|exist|LLP`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\index.html`

**output_mode:** `content`

**-n:** `true`

</details>

<details>
<summary>Output of tool call 1101 · 00:29:25</summary>

```text
6:  <title>CIN Checker: check company and LLP numbers</title>
7:  <meta name="description" content="Paste Indian company (CIN) and LLP (LLPIN) numbers to see which are written correctly, what is wrong with the others, and what each one means.">
25:      <h1>Check your <em>CIN or LLPIN</em></h1>
26:      <p>Validate the format of Indian company and LLP identification numbers.</p>
30:      <label class="checker-label" for="identifiers">CINs and LLPINs, one per line</label>
39:      <noscript><p class="input-error">This page needs JavaScript. Please turn it on in your browser and reload.</p></noscript>
49:      <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>
57:      <p id="nothing-to-show" class="card nothing" hidden>Nothing needs attention. Every entry has a valid format and no warnings.</p>
75:      <p>These parts are read from the number itself. They do not show whether the company is registered or active.</p>
76:      <p>An LLPIN, such as <code>AAA-0565</code>, is only a reference number. It does not contain a state, a year or a listing status.</p>
```

</details>

<details>
<summary>Tool call 1102 · Grep: official list|no official|not officially|does not list|do not list|allowed (state|type)|### 2\.[34]|### 10\.2|### 11\… · 00:29:26</summary>

**pattern:** `official list|no official|not officially|does not list|do not list|allowed (state|type)|### 2\.[34]|### 10\.2|### 11\.12`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\research.md`

**output_mode:** `content`

**-n:** `true`

**-i:** `true`

</details>

<details>
<summary>Output of tool call 1102 · 00:29:26</summary>

```text
24:3. **We found no official MCA API for company lookups.** MCA's own search page now reportedly requires a login.
33:The Companies Act 2013, section 7(3), requires the Registrar to allot each company a corporate identity number as its "distinct identity" [S3]. The text we saw does not describe a format. One legal-tools site states that MCA "has not published a public specification of the CIN" [S4]. We found no official specification either.
58:### 2.3 State code
85:### 2.4 Company type code
121:The LLP Rules 2009, rule 3(2), require LLPs to quote their LLPIN on forms (**UNVERIFIED**, seen only in a search extract). We found no official format definition.
167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
336:### 10.2 Corrections to the earlier sections
338:1. **An official CIN definition does exist.** Sections 1, 2 and 2.1 say none was found. MCA's CDM portal publishes one [S21]. It defines a 21-character code: character 1 listing status (L/U), 2–6 NIC code, 7–8 state code of registration, 9–12 year of incorporation, 13–15 company type, 16–21 registration number. **This matches our layout exactly, which is now VERIFIED from an official source.** It does not list the allowed state or type codes, so unknown codes should still give a warning.
408:**No official documentation was found.** The API's error responses carry no rate-limit headers (**VERIFIED**). Everything else is UNVERIFIED:
561:| **Documented** | No official limit found | n/a |
592:### 11.12 Corrections to earlier sections
```

</details>

<details>
<summary>Tool call 1103 · Grep: L17110MH1973PLC019786|Maharashtra|Not applicable to LLPs|Public limited company · 00:29:27</summary>

**pattern:** `L17110MH1973PLC019786|Maharashtra|Not applicable to LLPs|Public limited company`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests`

**output_mode:** `content`

**-n:** `true`

**head_limit:** `40`

</details>

<details>
<summary>Output of tool call 1103 · 00:29:27</summary>

```text
tests\identifiers.test.js:20:    assert.deepEqual(checkCin("L17110MH1973PLC019786", YEAR), {
tests\identifiers.test.js:21:      original: "L17110MH1973PLC019786",
tests\identifiers.test.js:22:      normalized: "L17110MH1973PLC019786",
tests\identifiers.test.js:29:        state: { code: "MH", name: "Maharashtra" },
tests\identifiers.test.js:31:        type: { code: "PLC", meaning: "Public limited company", note: null },
tests\identifiers.test.js:59:    assert.equal(result.normalized, "L17110MH1973PLC019786");
tests\identifiers.test.js:84:    ["an array holding a valid CIN", ["L17110MH1973PLC019786"]],
tests\identifiers.test.js:85:    ["an object", { cin: "L17110MH1973PLC019786" }],
tests\identifiers.test.js:86:    ["an object that turns into a valid CIN", { toString: () => "L17110MH1973PLC019786" }],
tests\identifiers.test.js:114:    assert.deepEqual(errorCodes("L17110MH1973PLC0197866"), ["CIN_LENGTH"]);
tests\identifiers.test.js:219:    assert.throws(() => checkCin("L17110MH1973PLC019786"), TypeError);
tests\identifiers.test.js:281:    for (const cin of ["L17110MH1973PLC019786", "L27106CT1999PLC013756", "U74999DL2020NPL123456"]) {
tests\identifiers.test.js:352:const CIN = "L17110MH1973PLC019786";
tests\list.test.js:11:const CIN = "L17110MH1973PLC019786";
tests\results.test.js:20:const CIN = "L17110MH1973PLC019786";
tests\results.test.js:57:      { label: "State", value: "Maharashtra", source, note: null },
tests\results.test.js:59:      { label: "Company type", value: "Public limited company", source, note: null },
tests\results.test.js:67:      { label: "Listing", value: "Not applicable to LLPs", source: null, note: null },
```

</details>

<details>
<summary>Tool call 1104 · Bash: Check branch, changed files, line endings and the links in the new text · 00:29:30</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0
cd "/c/Users/PRATHAM/OneDrive/Desktop/cin_checker"
echo "--- branch and status"; git branch --show-current; git status --short
echo "--- diff size"; git diff --stat
echo "--- line endings (index / working copy)"; git ls-files --eol docs/architecture.md docs/requirements.md CLAUDE.md README.md
echo "--- links used in the new text"
for u in "https://cin-checker-inky.vercel.app" "https://github.com/pratham26-sr/cin-checker/tree/hosting-test" "https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md"; do
  printf '%s  %s\n' "$(curl -s -o /dev/null -w '%{http_code}' "$u")" "$u"
done
```

**description:** `Check branch, changed files, line endings and the links in the new text`

</details>

<details>
<summary>Output of tool call 1104 · 00:29:36</summary>

```text
--- branch and status
main
 M docs/architecture.md
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
--- diff size
 docs/architecture.md | 207 ++++++++++++++++++++++++++++++++++++---------------
 1 file changed, 147 insertions(+), 60 deletions(-)
--- line endings (index / working copy)
i/lf    w/crlf  attr/                 	CLAUDE.md
i/lf    w/crlf  attr/                 	README.md
i/lf    w/crlf  attr/                 	docs/architecture.md
i/lf    w/crlf  attr/                 	docs/requirements.md
--- links used in the new text
200  https://cin-checker-inky.vercel.app
200  https://github.com/pratham26-sr/cin-checker/tree/hosting-test
200  https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md
```

</details>

**Progress note · 00:29:42**

The links all check out, and only one file has changed so far. I'm tightening two sentences in the architecture text next, so that the CIN section checks and the unknown-codes point are both stated more precisely.



<details>
<summary>Tool call 1105 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:29:43</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

```text
`checkCin()` in `identifiers.js` checks the length, the characters and each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:
```

**new_string:**

```text
`checkCin()` in `identifiers.js` checks the length, the characters and, if the length is right, each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:
```

</details>

<details>
<summary>Tool call 1106 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:29:44</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:** `It never guesses. The CIN stays valid, because we found no official list of these codes.`

**new_string:** `It never guesses. The CIN stays valid, because MCA's official definition does not list the allowed codes ([research.md](research.md), section 10.2).`

</details>

<details>
<summary>Tool call 1107 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:46</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |

This document says **what** the application must do.
```

**new_string:**

```text
| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
| Production | The core page only. The register lookup is an optional addition that was not released. See [What applies to Production](#what-applies-to-production) |

This document says **what** the application must do.
```

</details>

<details>
<summary>Tool call 1108 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:47</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.

Each requirement shows where it came from:
```

**new_string:**

```text
**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out. For the register lookup, both apply only if the lookup is released, because the assignment does not ask for one.

Each requirement shows where it came from:
```

</details>

<details>
<summary>Output of tool call 1105 · 00:29:51</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: architecture
2	
3	| | |
...
111	
112	### How a CIN is decoded
113	
[your edit]
115	
116	| Positions | Line 1 | What the page does |
117	|---|---|---|
```

</details>

<details>
<summary>Tool call 1109 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:52</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
"R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.

### Terms

```

**new_string:**

```text
"R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.

### What applies to Production

**Decided on 31 December 2026 [D]:** the core page is submitted without the register lookup. The lookup was built and tested on the `hosting-test` branch, but it could not complete long lists reliably ([architecture.md](architecture.md), section 5).

Its rules stay in this document unchanged, as a record of what was approved. They do not apply to Production:

| Section | Only for the lookup |
|---|---|
| 1 | VAL-2 |
| 3 | IN-11, IN-15 and IN-16. The rules code also follows LIST-7 to LIST-9, but the page does not use their result |
| 5.1 | Everything from the register |
| 6 | Everything |
| 7 | The five states that mention the register, and ST-1, ST-2, ST-3 and ST-5 |
| 8 | The "found" columns, the name, the status, and every OUT rule except OUT-8 |
| 9 | DATA-4 to DATA-8, and the label "From register" |
| 10 | The lookup messages |
| 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
| 12 | REL-2 and REL-4 to REL-8 |
| 14 | Sections 14.3 and 14.4, and the lookup part of any other test |

**What this costs:** the assignment asks for a state and a year for each identifier. An LLPIN contains neither, so Production shows "Not available" for both and says why.

### Terms

```

</details>

<details>
<summary>Tool call 1110 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:54</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
| Look up the register | **[D]** Our addition |
| Show the entity's name and status | **[D]** Our addition, from the register |

The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
```

**new_string:**

```text
| Look up the register | **[D]** Our optional addition. Not in Production |
| Show the entity's name and status | **[D]** Our optional addition, from the register. Not in Production |

The assignment never asks for a lookup. We designed one because an LLPIN contains no state or year, although the assignment asks for both. It would also add the name and confirm whether a record exists.
```

</details>

<details>
<summary>Output of tool call 1106 · 00:29:54</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: architecture
2	
3	| | |
...
122	| 13–15 | `PLC` | Finds the company type in `codes.js`: Public limited company |
123	| 16–21 | `019786` | Checks that the registration number is 6 digits. It is not decoded |
124	
125	- **Unknown codes:** the page says "Not known" and gives a warning. It never guesses. The CIN stays valid, because MCA's official definition does not list the allowed codes ([research.md](research.md)… [+16 chars]
126	- **Unlikely years:** a year in the future or before 1850 also gives a warning, not an error.
127	
128	### How an LLPIN is decoded
```

</details>

<details>
<summary>Tool call 1111 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:55</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `The application answers two different questions and never mixes them:`

**new_string:** `There are two different questions, and the application never mixes them. Production answers only the first. The second needs the optional lookup:`

</details>

<details>
<summary>Output of tool call 1107 · 00:29:56</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.
```

</details>

<details>
<summary>Tool call 1112 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:56</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
- Lookup of correctly formed identifiers in the register
- Clear labels showing where each value came from
```

**new_string:**

```text
- Clear labels showing where each value came from
- Optional, not in Production: lookup of correctly formed identifiers in the register
```

</details>

<details>
<summary>Tool call 1113 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:58</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `An LLPIN is only a reference number, so most details must come from the register:`

**new_string:**

```text
An LLPIN is only a reference number, so its other details can only come from the register. Production has no lookup. It follows the last column, and does not show a name or status:
```

</details>

<details>
<summary>Output of tool call 1108 · 00:29:58</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
11	
12	## How to read this document
13	
[your edit]
15	
16	Each requirement shows where it came from:
17	
```

</details>

<details>
<summary>Tool call 1114 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:29:59</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
## 6. API lookup behaviour

| ID | Level | Requirement | Source |
```

**new_string:**

```text
## 6. API lookup behaviour

*Only for the optional lookup. Not in Production.*

| ID | Level | Requirement | Source |
```

</details>

<details>
<summary>Output of tool call 1109 · 00:30:00</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
23	
24	Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it. "R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTIO… [+9 chars]
25	
[your edit]
48	### Terms
49	
50	| Term | Meaning |
```

</details>

<details>
<summary>Tool call 1115 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:00</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
Every identifier ends in exactly one state:

```

**new_string:**

```text
Every identifier ends in exactly one state. Production has three: **Invalid format**, **Not supported** and **Valid format**, which shows the decoded details. The five states below that mention the register need the optional lookup:

```

</details>

<details>
<summary>Tool call 1116 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:02</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].

```

**new_string:**

```text
The assignment asks for details 1 to 7 [A]. The name and status are our additions [D], and need the optional lookup. Production shows details 1 to 7 as in the "not found or unavailable" columns, and no name or status.

```

</details>

<details>
<summary>Output of tool call 1110 · 00:30:02</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
71	| Part | Source |
72	|---|---|
73	| Validate each identifier and decode what it means | **[A]** The core of the task |
[your edit]
76	
[your edit]
78	
79	**The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.
80	
```

</details>

<details>
<summary>Tool call 1117 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:03</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
### Lookup messages

| State | Message |
```

**new_string:**

```text
### Lookup messages

*Only for the optional lookup. Not in Production.*

| State | Message |
```

</details>

<details>
<summary>Output of tool call 1111 · 00:30:03</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
80	
81	### 1.1 Two separate answers
82	
[your edit]
84	
85	| | Format validity | Register existence |
86	|---|---|---|
```

</details>

<details>
<summary>Tool call 1118 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:04</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.`

**new_string:**

```text
**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
```

</details>

<details>
<summary>Output of tool call 1112 · 00:30:05</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
99	
100	- One page with a text box and a results area
101	- Validation that works without the data.gov.in API
102	- Clear labels showing where each value came from
[your edit]
104	
105	Section 13 lists what is out of scope.
106	
```

</details>

<details>
<summary>Tool call 1119 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:05</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
### 14.3 Lookups with the real API

Expected results come from our tests on 29 December 2026.
```

**new_string:**

```text
### 14.3 Lookups with the real API

*Only for the optional lookup. Not in Production.*

Expected results come from our tests on 29 December 2026.
```

</details>

<details>
<summary>Output of tool call 1113 · 00:30:06</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
335	
336	### 5.1 LLP details that need a lookup
337	
[your edit]
339	
340	| Detail | From the LLPIN alone | From the register | If not found or unavailable |
341	|---|---|---|---|
```

</details>

<details>
<summary>Tool call 1120 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:07</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
### 14.4 API failures (simulated)

| # | Situation | Expected result |
```

**new_string:**

```text
### 14.4 API failures (simulated)

*Only for the optional lookup. Not in Production.*

| # | Situation | Expected result |
```

</details>

<details>
<summary>Tool call 1121 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:08</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
3. **Register integration:** name, status, and LLP state and year.
4. **Final deployment and full tests.**

```

**new_string:**

```text
3. **Register integration:** name, status, and LLP state and year.
4. **Final deployment and full tests.**

**What happened:** steps 1 and 2 are done, and the core page is in Production. Step 3 was built on `hosting-test`, but not released, so the core page is the final version.

```

</details>

<details>
<summary>Output of tool call 1114 · 00:30:09</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
358	
359	## 6. API lookup behaviour
360	
[your edit]
363	| ID | Level | Requirement | Source |
364	|---|---|---|---|
365	| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
```

</details>

<details>
<summary>Tool call 1122 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:10</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `1. Does the API work from a free host with servers in India? (REL-5)`

**new_string:**

```text
1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026:** yes, from Vercel's Mumbai servers. But in two tests it answered only 10 of 25 identifiers, then refused more.
```

</details>

<details>
<summary>Output of tool call 1115 · 00:30:10</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
387	
388	## 7. Result states
389	
[your edit]
391	
392	| State | When | What is shown |
393	|---|---|---|
```

</details>

<details>
<summary>Tool call 1123 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:12</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
None of these prevents us from meeting the assignment.

| Assignment expects | Research found | How we handle it |
|---|---|---|
| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
```

**new_string:**

```text
For CINs, none of these prevents us from meeting the assignment. For LLPINs, Production cannot show a state or year (first row). Anything below about the register applies only to the optional lookup.

| Assignment expects | Research found | How we handle it |
|---|---|---|
| State and year for each identifier | An LLPIN contains neither [R 3] | Production shows "Not available" and says why. The lookup would get them from the register |
```

</details>

<details>
<summary>Output of tool call 1116 · 00:30:13</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
407	
408	## 8. Required output fields
409	
[your edit]
411	
412	| # | Detail | Company: found | Company: not found or unavailable | LLP: found | LLP: not found or unavailable |
413	|---|---|---|---|---|---|
```

</details>

<details>
<summary>Tool call 1124 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:13</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |`

**new_string:**

```text
| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Production shows what the CIN says. With the lookup: register first, with a note |
```

</details>

<details>
<summary>Tool call 1125 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:30:15</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
Every requirement in the original assignment:

| Original wording | Covered by | Tests |
```

**new_string:**

```text
Every requirement in the original assignment. Tests T23 to T29, T47 and T48 need the optional lookup. For Production, T54 and the automated tests check the same details from the CIN:

| Original wording | Covered by | Tests |
```

</details>

<details>
<summary>Output of tool call 1117 · 00:30:15</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
504	
505	### Lookup messages
506	
[your edit]
509	| State | Message |
510	|---|---|
511	| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing.… [+2 chars]
```

</details>

<details>
<summary>Output of tool call 1118 · 00:30:17</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
591	
592	## 14. Acceptance criteria and test scenarios
593	
[your edit]
595	
596	### 14.1 Input
597	
```

</details>

<details>
<summary>Output of tool call 1119 · 00:30:19</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
670	
671	### 14.3 Lookups with the real API
672	
[your edit]
675	Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
676	
677	| # | Input | Expected result |
```

</details>

<details>
<summary>Output of tool call 1120 · 00:30:24</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
688	
689	### 14.4 API failures (simulated)
690	
[your edit]
693	| # | Situation | Expected result |
694	|---|---|---|
695	| T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
```

</details>

<details>
<summary>Output of tool call 1121 · 00:30:27</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
772	3. **Register integration:** name, status, and LLP state and year.
773	4. **Final deployment and full tests.**
774	
[your edit]
777	### How the project is scored
778	
779	| Area | Points |
```

</details>

<details>
<summary>Output of tool call 1122 · 00:30:29</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
849	
850	### 16.3 Not yet known
851	
[your edit]
853	2. What exact attribution text does the open data licence require? (DATA-7)
854	3. What do `ULL`, `FLC` and `PLN` officially mean?
855	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
```

</details>

<details>
<summary>Output of tool call 1123 · 00:30:31</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
856	
857	## 17. Where the assignment and research conflict
858	
[your edit]
860	
861	| Assignment expects | Research found | How we handle it |
862	|---|---|---|
[your edit]
864	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
865	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
866	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
```

</details>

<details>
<summary>Output of tool call 1124 · 00:30:33</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
864	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
865	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
866	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
[your edit]
868	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
869	
870	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
```

</details>

<details>
<summary>Output of tool call 1125 · 00:30:46</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
880	
881	## 18. Assignment checklist
882	
[your edit]
884	
885	| Original wording | Covered by | Tests |
886	|---|---|---|
```

</details>

**Progress note · 00:31:08**

The requirements edits are done; I'm tightening three vague phrases, then moving on to CLAUDE.md and README.md.



<details>
<summary>Tool call 1126 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:31:09</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `| 3 | IN-11, IN-15 and IN-16. The rules code also follows LIST-7 to LIST-9, but the page does not use their result |`

**new_string:** `| 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |`

</details>

<details>
<summary>Tool call 1127 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:31:11</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `| 7 | The five states that mention the register, and ST-1, ST-2, ST-3 and ST-5 |`

**new_string:** `| 7 | The five states that begin "Valid format,", and ST-1, ST-2, ST-3 and ST-5 |`

</details>

<details>
<summary>Tool call 1128 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:31:12</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
Production has three: **Invalid format**, **Not supported** and **Valid format**, which shows the decoded details. The five states below that mention the register need the optional lookup:
```

**new_string:**

```text
Production has three: **Invalid format**, **Not supported** and a plain **Valid format**, which shows the decoded details. The five states below that begin "Valid format," need the optional lookup:
```

</details>

<details>
<summary>Tool call 1129 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:31:13</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `For Production, T54 and the automated tests check the same details from the CIN:`

**new_string:** `For Production, T54 and the automated tests check the details decoded from the CIN:`

</details>

<details>
<summary>Tool call 1130 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:14</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
### Additional features (our choice, not in the assignment)

- Looking up identifiers in the data.gov.in register
```

**new_string:**

```text
### Additional features (our choice, not in the assignment)

These exist only on the `hosting-test` branch. They are not in Production.

- Looking up identifiers in the data.gov.in register
```

</details>

<details>
<summary>Output of tool call 1126 · 00:31:15</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
32	| Section | Only for the lookup |
33	|---|---|
34	| 1 | VAL-2 |
[your edit]
36	| 5.1 | Everything from the register |
37	| 6 | Everything |
38	| 7 | The five states that mention the register, and ST-1, ST-2, ST-3 and ST-5 |
```

</details>

<details>
<summary>Tool call 1131 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:16</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
## Current status

- **Research:** complete (29 December 2026).
```

**new_string:**

```text
## Current status

- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit it without the register lookup.
- **Research:** complete (29 December 2026).
```

</details>

<details>
<summary>Tool call 1132 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:17</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:** `- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.`

**new_string:**

```text
- **Build order:** core page (done), then an early hosting test with one real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
```

</details>

<details>
<summary>Output of tool call 1127 · 00:31:19</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
35	| 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |
36	| 5.1 | Everything from the register |
37	| 6 | Everything |
[your edit]
39	| 8 | The "found" columns, the name, the status, and every OUT rule except OUT-8 |
40	| 9 | DATA-4 to DATA-8, and the label "From register" |
41	| 10 | The lookup messages |
```

</details>

<details>
<summary>Tool call 1133 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:19</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
```

**new_string:**

```text
It also chooses up to 25 identifiers to look up, but sends no requests, and Production does not use that list. Use it for the full text a user submits.
- **Core page:** complete, and in Production. It checks format only and never claims that a company or LLP is registered.
```

</details>

<details>
<summary>Tool call 1134 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:22</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
All passed on 29 December 2026. A permanent browser test suite waits until after the hosting test.
- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
```

**new_string:**

```text
All passed on 29 December 2026, and again on the live page on 31 December 2026. There is no permanent browser test suite.
- **Register lookup:** an optional experiment, only on the `hosting-test` branch. In two tests on 30 December 2026, data.gov.in answered 10 of 25 identifiers and then refused more (HTTP 429). So Production shows no names or statuses, and no state or year for LLPs. Do not merge or release the lookup without the developer's approval.
- **Not tested:** Safari, Firefox, real phones and screen readers.
```

</details>

<details>
<summary>Output of tool call 1128 · 00:31:22</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
387	
388	## 7. Result states
389	
390	Every identifier ends in exactly one state. Production has three: **Invalid format**, **Not supported** and a plain **Valid format**, which shows the decoded details. The five states below that begin … [+41 chars]
391	
392	| State | When | What is shown |
393	|---|---|---|
```

</details>

<details>
<summary>Tool call 1135 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:23</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
| `public/js/` | Page code, and the validation rules shared by the browser and the backend |
| `api/` | The backend function that receives lookup requests |
| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
```

**new_string:**

```text
| `public/js/` | Page code and the validation rules |
| `api/` | Only on `hosting-test`: the backend function that receives lookup requests |
| `src/` | Only on `hosting-test`: backend code that talks to data.gov.in and uses the API key. Empty on `main` |
```

</details>

<details>
<summary>Tool call 1136 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:31:25</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
Folders are created when their phase starts. `docs/architecture.md` lists the planned files.
```

**new_string:**

```text
`docs/architecture.md` lists the Production files in section 3, and the extra lookup files in section 5.
```

</details>

<details>
<summary>Output of tool call 1129 · 00:31:25</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
880	
881	## 18. Assignment checklist
882	
883	Every requirement in the original assignment. Tests T23 to T29, T47 and T48 need the optional lookup. For Production, T54 and the automated tests check the details decoded from the CIN:
884	
885	| Original wording | Covered by | Tests |
886	|---|---|---|
```

</details>

<details>
<summary>Tool call 1137 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md · 00:31:26</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md`

**old_string:**

```text
The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
```

**new_string:**

```text
There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in tests the government data service answered only 10 of 25 numbers.
```

</details>

<details>
<summary>Output of tool call 1130 · 00:31:27</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
19	
20	### Additional features (our choice, not in the assignment)
21	
[your edit]
24	- Looking up identifiers in the data.gov.in register
25	- Company/LLP name
26	- Status, such as Active or Strike Off
```

</details>

<details>
<summary>Output of tool call 1131 · 00:31:29</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
40	
41	## Current status
42	
[your edit]
44	- **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
45	- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this … [+31 chars]
46	- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
```

</details>

<details>
<summary>Output of tool call 1132 · 00:31:32</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
43	- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit… [+32 chars]
44	- **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
45	- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this … [+31 chars]
[your edit]
47	- **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
48	- **Validation rules:** complete, in four phases.
49	  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
```

</details>

<details>
<summary>Output of tool call 1133 · 00:31:34</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
49	  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
50	  - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearI… [+10 chars]
51	  - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for any… [+19 chars]
52	  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It also chooses up to 25 … [+126 chars]
[your edit]
54	  - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
55	  - `public/js/app.js` reads the text box, calls `checkList()` and draws the results. Add text only with `textContent` or as plain text, never as HTML.
56	  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
```

</details>

<details>
<summary>Output of tool call 1134 · 00:31:36</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
56	  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
57	- **Run it:** `npm start`, then open http://localhost:3000. `scripts/dev-server.js` is for development only.
58	- **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
59	- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026, and again on the live p… [+66 chars]
[your edit]
62	
63	Update this section when the phase changes.
64	
```

</details>

<details>
<summary>Output of tool call 1135 · 00:31:39</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
97	| `docs/` | Research with sources, requirements, architecture decisions |
98	| `ai-chats/` | Complete, unedited AI conversation logs |
99	| `public/` | Files sent to the browser as they are. Never put secrets here |
[your edit]
103	| `scripts/` | Tools for running the application locally |
104	| `tests/` | Automated tests, mainly for validation rules |
105	
```

</details>

<details>
<summary>Output of tool call 1136 · 00:31:41</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
103	| `scripts/` | Tools for running the application locally |
104	| `tests/` | Automated tests, mainly for validation rules |
105	
```

</details>

<details>
<summary>Output of tool call 1137 · 00:31:43</summary>

````text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md has been updated successfully. (note: the file had been modified on disk since you last read it — the edit applied cleanly, but the file contains other changes not in your context. Read it before edits that depend on surrounding content.)

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells… [+5 chars]
...
90	└── package.json            Project settings and commands
91	```
92	
[your edit]
94	
95	## Deployment
96	
````

</details>

### Claude · 31 December 2026, 00:31:46 IST

The editor warned that `README.md` changed on disk after I last read it. Before going further, I'll find out what changed and whether it's someone else's edit.

<details>
<summary>Tool call 1138 · Bash: Look for any README change that is not mine · 00:31:48</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0
cd "/c/Users/PRATHAM/OneDrive/Desktop/cin_checker"
echo "--- README diff against the last commit"; git diff -- README.md
echo "--- file times"; stat -c '%y  %s bytes  %n' README.md CLAUDE.md docs/architecture.md docs/requirements.md docs/research.md package.json public/index.html
echo "--- status"; git status --short
echo "--- branch / commits"; git branch --show-current; git rev-parse --short HEAD origin/main
echo "--- line endings"; git ls-files --eol README.md CLAUDE.md docs/*.md
```

**description:** `Look for any README change that is not mine`

</details>

<details>
<summary>Output of tool call 1138 · 00:31:54</summary>

````text
--- README diff against the last commit
diff --git a/README.md b/README.md
index 6f8cae7..c2fc825 100644
--- a/README.md
+++ b/README.md
@@ -90,7 +90,7 @@ cin-checker/
 └── package.json            Project settings and commands
 ```
 
-The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
+There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in tests the government data service answered only 10 of 25 numbers.
 
 ## Deployment
 
--- file times
2026-12-31 00:31:43.570988500 +0530  4332 bytes  README.md
2026-12-31 00:31:41.415201500 +0530  6939 bytes  CLAUDE.md
2026-12-31 00:29:54.713428200 +0530  19723 bytes  docs/architecture.md
2026-12-31 00:31:25.026058700 +0530  63288 bytes  docs/requirements.md
2026-12-29 15:23:18.162823400 +0530  40986 bytes  docs/research.md
2026-12-31 00:24:09.299704700 +0530  319 bytes  package.json
2026-12-31 00:24:09.299704700 +0530  4485 bytes  public/index.html
--- status
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
--- branch / commits
main
fatal: Needed a single revision
--- line endings
i/lf    w/crlf  attr/                 	CLAUDE.md
i/lf    w/crlf  attr/                 	README.md
i/lf    w/crlf  attr/                 	docs/architecture.md
i/lf    w/crlf  attr/                 	docs/requirements.md
i/lf    w/lf    attr/                 	docs/research.md
````

</details>

### Claude · 31 December 2026, 00:31:59 IST

The only difference in `README.md` is my one line, so nobody else's edit is involved. Now I'll read the complete diff as a reviewer would.

<details>
<summary>Tool call 1139 · Bash: Show the full architecture document diff · 00:32:00</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0
cd "/c/Users/PRATHAM/OneDrive/Desktop/cin_checker"
git diff -- docs/architecture.md
```

**description:** `Show the full architecture document diff`

</details>

<details>
<summary>Tool call 1140 · Bash: Show the diffs of the other three documents · 00:32:01</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0
cd "/c/Users/PRATHAM/OneDrive/Desktop/cin_checker"
git diff -- docs/requirements.md CLAUDE.md README.md
```

**description:** `Show the diffs of the other three documents`

</details>

<details>
<summary>Output of tool call 1139 · 00:32:11</summary>

````text
diff --git a/docs/architecture.md b/docs/architecture.md
index 95cc01c..6177a22 100644
--- a/docs/architecture.md
+++ b/docs/architecture.md
@@ -2,44 +2,42 @@
 
 | | |
 |---|---|
-| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
+| Status | **Approved** on 29 December 2026. Corrected on 31 December 2026: Production is the static page only, because the register lookup was not released |
 | Implements | [requirements.md](requirements.md) |
+| Production | https://cin-checker-inky.vercel.app, from the `main` branch |
 
 ## 1. Overview
 
-The application has two parts:
-
-1. **A web page** that validates and decodes identifiers inside the visitor's browser.
-2. **One small backend function** that looks up valid identifiers in the government register.
+**Production is a static website.** Vercel sends the files in `public/` to the visitor's browser, and the browser does everything else. There is no backend, no database and no API key. Nothing the visitor pastes is sent anywhere.
 
 ```
- Visitor's browser                         Our backend (Mumbai)         data.gov.in
-┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
-│ 1. Split text into lines     │          │                      │     │          │
-│ 2. Validate and decode       │          │ 4. Check input again │     │          │
-│    → show results at once    │          │ 5. Look up, at most  │     │          │
-│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
-│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
-│ 6. Add name, status and      │ ◄─────── │                      │     │          │
-│    LLP details to results    │          │                      │     │          │
-└──────────────────────────────┘          └──────────────────────┘     └──────────┘
+ Vercel                  Visitor's browser
+┌──────────────┐        ┌───────────────────────────────┐
+│ The files in │        │ 1. Split the text into lines  │
+│ public/      │ ─────► │ 2. Decide what each line is   │
+│              │        │ 3. Validate and decode it     │
+│              │        │ 4. Show the results           │
+└──────────────┘        └───────────────────────────────┘
 ```
 
-**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
+**The main idea:** every detail the assignment asks for about a CIN is written in the CIN itself, so the page needs no outside data. An LLPIN contains no state or year, so the page says "Not available" for those.
+
+**The register lookup is an experiment. It is not in Production.** It adds names, statuses and LLP details from a government register, and exists only on the `hosting-test` branch. Section 5 describes it and explains why it was not released.
 
 ## 2. Technology choices
 
 | Part | Choice | Why |
 |---|---|---|
 | Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
-| Backend | One JavaScript function on Node.js 24 | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
-| Validation rules | One shared JavaScript file | The page and backend use the **same** rules, so they cannot disagree |
+| Validation rules | Plain JavaScript files that never touch the page | Node can test them without a browser |
 | Tests | Node's built-in test runner | Nothing to install |
-| Hosting | Vercel, free plan, Mumbai region | See section 7 |
+| Hosting | Vercel, free plan | See section 7 |
 | Installed packages | **None** | Less to learn, update or break |
 
 ### Considered and rejected
 
+The reasons about Express, caching and data.gov.in matter only for the experimental lookup.
+
 | Option | Why not |
 |---|---|
 | React or Next.js | Adds concepts and a build step that one page doesn't need |
@@ -56,24 +54,18 @@ cin_checker/
 │   ├── index.html          Page structure
 │   ├── styles.css          Design
 │   └── js/
-│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
-│       ├── list.js         Checks a whole list and chooses what to look up
+│       ├── identifiers.js  Validation and decoding rules for one entry
+│       ├── list.js         Checks a whole list: lines, repeats and limits
 │       ├── codes.js        Known state and company type codes
-│       ├── results.js      Combines decoded and register details
+│       ├── results.js      Chooses the words to show: status, details, summary and filter
 │       └── app.js          Connects the page: reads input, shows results
-├── api/
-│   └── lookup.js           The backend function: checks the request, returns results
-├── src/
-│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
 ├── scripts/
 │   └── dev-server.js       Runs the application on your own computer
 ├── tests/                  Automated tests
-├── package.json            Project settings and commands. No dependencies
-└── vercel.json             Hosting region and time limit
+└── package.json            Project settings and commands. No dependencies
 ```
 
-- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
-- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
+- **Why the rules are in `public/`:** the browser can only load files from there. They contain no secrets.
 - **Easy to change:** codes, limits and messages are each kept in one place.
 
 ### How `list.js` and `identifiers.js` work together
@@ -89,16 +81,14 @@ app.js ── all the text ──► list.js ── one line at a time ──►
 | `identifiers.js` | One entry: what it is, whether it is valid, what it means | Other lines, duplicates or limits |
 | `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
 
-- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
+- **`list.js` makes no API calls.** It also prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. That list is for the experimental lookup. Production does not use it.
 - **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
-- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
-- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
 
 The exact rules and result are in [requirements.md](requirements.md), section 3.1.
 
-## 4. Request flow: one example
+## 4. From input to result: one example
 
-A visitor pastes three lines:
+A visitor pastes three lines and presses **Check**:
 
 ```
 L17110MH1973PLC019786
@@ -107,15 +97,97 @@ L17110MH1973PLC01978
 ```
 
 1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
-2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
-3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
-4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
-5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
-6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
-7. **Reply.** It returns only the fields we need, never the key or registered addresses.
-8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
+2. **Decide what each line is.** `list.js` checks each entry with `checkIdentifier()` in `identifiers.js`, which uses the first rule that matches ([requirements.md](requirements.md), section 2). Lines 1 and 3 are treated as CINs, and line 2 as an LLPIN.
+3. **Validate and decode.** Lines 1 and 2 are valid. Line 1 is then decoded, as shown below. Line 3 is invalid, so nothing is decoded.
+4. **Show.** `results.js` chooses the words, and `app.js` puts them on the page as plain text.
+
+| Line | What the visitor sees |
+|---|---|
+| 1 | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
+| 2 | Valid format: LLP. Listing is "Not applicable to LLPs". State and year are "Not available", because an LLPIN does not contain them |
+| 3 | Invalid format: "A CIN has 21 characters. This one has 20." |
+
+Nothing is sent to a server. Checking still works if the internet connection is lost after the page has loaded.
+
+### How a CIN is decoded
+
+`checkCin()` in `identifiers.js` checks the length, the characters and, if the length is right, each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:
+
+| Positions | Line 1 | What the page does |
+|---|---|---|
+| 1 | `L` | Shows "Listed". `U` means "Unlisted" |
+| 2–6 | `17110` | Checks that the industry code is 5 digits. It is not decoded |
+| 7–8 | `MH` | Finds the state in `codes.js`: Maharashtra |
+| 9–12 | `1973` | Shows it as the year of incorporation |
+| 13–15 | `PLC` | Finds the company type in `codes.js`: Public limited company |
+| 16–21 | `019786` | Checks that the registration number is 6 digits. It is not decoded |
+
+- **Unknown codes:** the page says "Not known" and gives a warning. It never guesses. The CIN stays valid, because MCA's official definition does not list the allowed codes ([research.md](research.md), section 10.2).
+- **Unlikely years:** a year in the future or before 1850 also gives a warning, not an error.
+
+### How an LLPIN is decoded
+
+An LLPIN must be 3 letters, a hyphen and 4 digits, such as `AAA-0565`. It is only a reference number, so all it shows is that this is an LLP.
+
+## 5. Experimental register lookup (not in Production)
+
+This optional feature was built and tested, but not released. The assignment does not ask for a lookup ([requirements.md](requirements.md), section 1).
+
+- **What it adds:** the name and status of a company or LLP, and an LLP's state and year.
+- **Where it is:** only on the [`hosting-test`](https://github.com/pratham26-sr/cin-checker/tree/hosting-test) branch. `main` has none of the backend files below.
+- **Why it was not released:** on 30 December 2026 we tested it twice on a private Vercel address, each time with 25 identifiers. Both times data.gov.in answered 10 and refused the next one as too many requests (HTTP 429). Slowing down to 2 requests each second did not help, so long lists could not be completed reliably.
+
+The rest of this section is the design approved on 29 December 2026, before it was built. Some details changed during the work. The [copy of this file on `hosting-test`](https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md) has the later version.
+
+### The design
+
+```
+ Visitor's browser                         Our backend (Mumbai)         data.gov.in
+┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
+│ 1. Split text into lines     │          │                      │     │          │
+│ 2. Validate and decode       │          │ 4. Check input again │     │          │
+│    → show results at once    │          │ 5. Look up, at most  │     │          │
+│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
+│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
+│ 6. Add name, status and      │ ◄─────── │                      │     │          │
+│    LLP details to results    │          │                      │     │          │
+└──────────────────────────────┘          └──────────────────────┘     └──────────┘
+```
+
+**Why Production can leave it out:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
+
+| Part | Choice | Why |
+|---|---|---|
+| Backend | One JavaScript function on Node.js 24, in Vercel's Mumbai region | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
+| Validation rules | The same files as the page | The page and backend use the **same** rules, so they cannot disagree |
+
+It needs these extra files:
+
+```
+├── api/
+│   └── lookup.js           The backend function: checks the request, returns results
+├── src/
+│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
+└── vercel.json             Hosting region and time limit
+```
+
+- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
+- **How the backend gets the rules:** it can read the files in `public/` too.
+
+### The extra steps
+
+With the lookup, the example in section 4 goes on after the results are on screen. Lines 1 and 2 say "Checking the register…", and then:
 
-## 5. The backend request
+1. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
+2. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
+3. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
+4. **Reply.** It returns only the fields we need, never the key or registered addresses.
+5. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
+
+- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
+- **The backend does not rely on the page.** It still checks every identifier and applies the limit of 25 itself.
+
+### The backend request
 
 `POST /api/lookup`
 
@@ -137,7 +209,7 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 
 **One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
 
-## 6. What can go wrong
+### What can go wrong with a lookup
 
 | Problem | What happens | Where |
 |---|---|---|
@@ -148,13 +220,26 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 | A different company's record is returned | Discarded | `register.js` |
 | Our backend is down | The page keeps its decoded results and shows "unavailable" | `app.js` |
 | Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
-| Someone pastes code | Shown as plain text, never run | `app.js` |
 
 **Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.
 
+## 6. What can go wrong
+
+| Problem | What happens | Where |
+|---|---|---|
+| The box is empty | A message asks for at least one CIN or LLPIN | `list.js` |
+| The text has more than 50,000 characters | Nothing is checked. A message gives the limit, and the text stays in the box | `list.js` |
+| One line is wrong | That line says what is wrong. The other lines still get results | `identifiers.js` |
+| A state or company type code is unknown | "Not known" and a warning. The page never guesses | `identifiers.js`, `results.js` |
+| Someone pastes code | Shown as plain text, never run | `app.js` |
+| Our own code fails unexpectedly | A plain message asks the visitor to try again. The text stays in the box | `app.js` |
+| JavaScript is turned off | A message asks the visitor to turn it on | `index.html` |
+
 ## 7. Hosting
 
-Checked in each provider's own documentation on 29 December 2026:
+**Production:** Vercel publishes the `main` branch at https://cin-checker-inky.vercel.app. It serves the files in `public/` as they are, with no build step and no environment variables.
+
+The comparison below also covers backend code and servers in India, because the lookup would need both. Checked in each provider's own documentation on 29 December 2026:
 
 | Host | Free backend code? | Runs in India? | Verdict |
 |---|---|---|---|
@@ -166,34 +251,36 @@ Checked in each provider's own documentation on 29 December 2026:
 
 **Things to watch on Vercel:**
 
-- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
-- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
-- **Changing the API key needs a new deployment** to take effect [H10].
+- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`). *Only for the lookup.*
+- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window. *On 31 December 2026 it opened without signing in.*
+- **Changing the API key needs a new deployment** to take effect [H10]. *Only for the lookup.*
 - **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
 
-**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
+**Tested on 30 December 2026, only for the lookup:** data.gov.in accepts requests from Vercel's Mumbai servers, and Vercel includes the shared rules file in the backend function. The limit described in section 5 was found later that day.
 
 ## 8. Build steps
 
-| Step | Result | Check before continuing |
-|---|---|---|
-| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
-| 2 | The page, on a laptop and a phone | It works with no backend |
-| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
-| 4 | Full register integration | Tests T23–T38 pass |
-| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
+The plan approved on 29 December 2026, and what happened by 31 December:
+
+| Step | Result | Check before continuing | What happened |
+|---|---|---|---|
+| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done. In Production |
+| 2 | The page, on a laptop and a phone | It works with no backend | Done. In Production. Not yet tried on a real phone |
+| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done. The lookup ran on a private address, not in Production |
+| 4 | Full register integration | Tests T23–T38 pass | Built on `hosting-test`, but not released (section 5) |
+| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | The core page is the final version. The lookup tests do not apply to it |
 
 **If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.
 
-**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
+**The developer needs to provide:** a Vercel account and a public GitHub repository. Only the lookup also needs the API key, entered directly in Vercel's settings.
 
 ## 9. Testing
 
 | Kind | How |
 |---|---|
 | Validation rules | Automated, using the examples in the requirements |
-| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
-| Real lookups | A few, run by hand |
+| API failures (only for the lookup) | Automated, using **fake** API responses, so tests don't use the shared limit |
+| Real lookups (only for the lookup) | A few, run by hand |
 | Speed | 500 identifiers timed locally, separately from lookups |
 | Phone, first use and login-free access | By hand |
````

</details>

<details>
<summary>Output of tool call 1140 · 00:32:15</summary>

````text
diff --git a/CLAUDE.md b/CLAUDE.md
index 3298a49..76eee63 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -19,6 +19,8 @@ The page must handle empty, wrong and very long input, and be clear on first use
 
 ### Additional features (our choice, not in the assignment)
 
+These exist only on the `hosting-test` branch. They are not in Production.
+
 - Looking up identifiers in the data.gov.in register
 - Company/LLP name
 - Status, such as Active or Strike Off
@@ -38,23 +40,25 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
 
 ## Current status
 
+- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit it without the register lookup.
 - **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
 - **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
-- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
+- **Build order:** core page (done), then an early hosting test with one real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
 - **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
 - **Validation rules:** complete, in four phases.
   - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
   - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
   - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
-  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
-- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
+  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It also chooses up to 25 identifiers to look up, but sends no requests, and Production does not use that list. Use it for the full text a user submits.
+- **Core page:** complete, and in Production. It checks format only and never claims that a company or LLP is registered.
   - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
   - `public/js/app.js` reads the text box, calls `checkList()` and draws the results. Add text only with `textContent` or as plain text, never as HTML.
   - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
 - **Run it:** `npm start`, then open http://localhost:3000. `scripts/dev-server.js` is for development only.
 - **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
-- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026. A permanent browser test suite waits until after the hosting test.
-- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
+- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026, and again on the live page on 31 December 2026. There is no permanent browser test suite.
+- **Register lookup:** an optional experiment, only on the `hosting-test` branch. In two tests on 30 December 2026, data.gov.in answered 10 of 25 identifiers and then refused more (HTTP 429). So Production shows no names or statuses, and no state or year for LLPs. Do not merge or release the lookup without the developer's approval.
+- **Not tested:** Safari, Firefox, real phones and screen readers.
 
 Update this section when the phase changes.
 
@@ -93,10 +97,10 @@ Act as a senior software engineer and technical collaborator.
 | `docs/` | Research with sources, requirements, architecture decisions |
 | `ai-chats/` | Complete, unedited AI conversation logs |
 | `public/` | Files sent to the browser as they are. Never put secrets here |
-| `public/js/` | Page code, and the validation rules shared by the browser and the backend |
-| `api/` | The backend function that receives lookup requests |
-| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
+| `public/js/` | Page code and the validation rules |
+| `api/` | Only on `hosting-test`: the backend function that receives lookup requests |
+| `src/` | Only on `hosting-test`: backend code that talks to data.gov.in and uses the API key. Empty on `main` |
 | `scripts/` | Tools for running the application locally |
 | `tests/` | Automated tests, mainly for validation rules |
 
-Folders are created when their phase starts. `docs/architecture.md` lists the planned files.
+`docs/architecture.md` lists the Production files in section 3, and the extra lookup files in section 5.
diff --git a/README.md b/README.md
index 6f8cae7..c2fc825 100644
--- a/README.md
+++ b/README.md
@@ -90,7 +90,7 @@ cin-checker/
 └── package.json            Project settings and commands
 ```
 
-The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
+There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in tests the government data service answered only 10 of 25 numbers.
 
 ## Deployment
 
diff --git a/docs/requirements.md b/docs/requirements.md
index a291808..81112bf 100644
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -5,12 +5,13 @@
 | Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026 |
 | Deadline | 31 December 2026, 11:59 PM IST |
 | Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
+| Production | The core page only. The register lookup is an optional addition that was not released. See [What applies to Production](#what-applies-to-production) |
 
 This document says **what** the application must do. It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because later parts depend on them.
 
 ## How to read this document
 
-**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.
+**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out. For the register lookup, both apply only if the lookup is released, because the assignment does not ask for one.
 
 Each requirement shows where it came from:
 
@@ -22,6 +23,28 @@ Each requirement shows where it came from:
 
 Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it. "R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.
 
+### What applies to Production
+
+**Decided on 31 December 2026 [D]:** the core page is submitted without the register lookup. The lookup was built and tested on the `hosting-test` branch, but it could not complete long lists reliably ([architecture.md](architecture.md), section 5).
+
+Its rules stay in this document unchanged, as a record of what was approved. They do not apply to Production:
+
+| Section | Only for the lookup |
+|---|---|
+| 1 | VAL-2 |
+| 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |
+| 5.1 | Everything from the register |
+| 6 | Everything |
+| 7 | The five states that begin "Valid format,", and ST-1, ST-2, ST-3 and ST-5 |
+| 8 | The "found" columns, the name, the status, and every OUT rule except OUT-8 |
+| 9 | DATA-4 to DATA-8, and the label "From register" |
+| 10 | The lookup messages |
+| 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
+| 12 | REL-2 and REL-4 to REL-8 |
+| 14 | Sections 14.3 and 14.4, and the lookup part of any other test |
+
+**What this costs:** the assignment asks for a state and a year for each identifier. An LLPIN contains neither, so Production shows "Not available" for both and says why.
+
 ### Terms
 
 | Term | Meaning |
@@ -48,16 +71,16 @@ A user pastes a list of CINs and LLPINs, one per line, and gets back what each o
 | Part | Source |
 |---|---|
 | Validate each identifier and decode what it means | **[A]** The core of the task |
-| Look up the register | **[D]** Our addition |
-| Show the entity's name and status | **[D]** Our addition, from the register |
+| Look up the register | **[D]** Our optional addition. Not in Production |
+| Show the entity's name and status | **[D]** Our optional addition, from the register. Not in Production |
 
-The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
+The assignment never asks for a lookup. We designed one because an LLPIN contains no state or year, although the assignment asks for both. It would also add the name and confirm whether a record exists.
 
 **The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.
 
 ### 1.1 Two separate answers
 
-The application answers two different questions and never mixes them:
+There are two different questions, and the application never mixes them. Production answers only the first. The second needs the optional lookup:
 
 | | Format validity | Register existence |
 |---|---|---|
@@ -76,8 +99,8 @@ The application answers two different questions and never mixes them:
 
 - One page with a text box and a results area
 - Validation that works without the data.gov.in API
-- Lookup of correctly formed identifiers in the register
 - Clear labels showing where each value came from
+- Optional, not in Production: lookup of correctly formed identifiers in the register
 
 Section 13 lists what is out of scope.
 
@@ -312,7 +335,7 @@ Source: [R 2.4].
 
 ### 5.1 LLP details that need a lookup
 
-An LLPIN is only a reference number, so most details must come from the register:
+An LLPIN is only a reference number, so its other details can only come from the register. Production has no lookup. It follows the last column, and does not show a name or status:
 
 | Detail | From the LLPIN alone | From the register | If not found or unavailable |
 |---|---|---|---|
@@ -335,6 +358,8 @@ Suggested corrections are shown to the user, never applied automatically.
 
 ## 6. API lookup behaviour
 
+*Only for the optional lookup. Not in Production.*
+
 | ID | Level | Requirement | Source |
 |---|---|---|---|
 | API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
@@ -362,7 +387,7 @@ Suggested corrections are shown to the user, never applied automatically.
 
 ## 7. Result states
 
-Every identifier ends in exactly one state:
+Every identifier ends in exactly one state. Production has three: **Invalid format**, **Not supported** and a plain **Valid format**, which shows the decoded details. The five states below that begin "Valid format," need the optional lookup:
 
 | State | When | What is shown |
 |---|---|---|
@@ -382,7 +407,7 @@ Every identifier ends in exactly one state:
 
 ## 8. Required output fields
 
-The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
+The assignment asks for details 1 to 7 [A]. The name and status are our additions [D], and need the optional lookup. Production shows details 1 to 7 as in the "not found or unavailable" columns, and no name or status.
 
 | # | Detail | Company: found | Company: not found or unavailable | LLP: found | LLP: not found or unavailable |
 |---|---|---|---|---|---|
@@ -479,6 +504,8 @@ The values shown in quotes, and the suggested corrections, always come from the
 
 ### Lookup messages
 
+*Only for the optional lookup. Not in Production.*
+
 | State | Message |
 |---|---|
 | Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
@@ -564,7 +591,7 @@ The values shown in quotes, and the suggested corrections, always come from the
 
 ## 14. Acceptance criteria and test scenarios
 
-**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
+**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
 
 ### 14.1 Input
 
@@ -643,6 +670,8 @@ The values shown in quotes, and the suggested corrections, always come from the
 
 ### 14.3 Lookups with the real API
 
+*Only for the optional lookup. Not in Production.*
+
 Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
 
 | # | Input | Expected result |
@@ -659,6 +688,8 @@ Expected results come from our tests on 29 December 2026. They may change when t
 
 ### 14.4 API failures (simulated)
 
+*Only for the optional lookup. Not in Production.*
+
 | # | Situation | Expected result |
 |---|---|---|
 | T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
@@ -741,6 +772,8 @@ The assignment asks for the story of the project [A]: what you built, how the pa
 3. **Register integration:** name, status, and LLP state and year.
 4. **Final deployment and full tests.**
 
+**What happened:** steps 1 and 2 are done, and the core page is in Production. Step 3 was built on `hosting-test`, but not released, so the core page is the final version.
+
 ### How the project is scored
 
 | Area | Points |
@@ -816,22 +849,22 @@ The developer approved all 46 proposals on 29 December 2026, with the conditions
 
 ### 16.3 Not yet known
 
-1. Does the API work from a free host with servers in India? (REL-5)
+1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026:** yes, from Vercel's Mumbai servers. But in two tests it answered only 10 of 25 identifiers, then refused more.
 2. What exact attribution text does the open data licence require? (DATA-7)
 3. What do `ULL`, `FLC` and `PLN` officially mean?
 4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
 
 ## 17. Where the assignment and research conflict
 
-None of these prevents us from meeting the assignment.
+For CINs, none of these prevents us from meeting the assignment. For LLPINs, Production cannot show a state or year (first row). Anything below about the register applies only to the optional lookup.
 
 | Assignment expects | Research found | How we handle it |
 |---|---|---|
-| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
+| State and year for each identifier | An LLPIN contains neither [R 3] | Production shows "Not available" and says why. The lookup would get them from the register |
 | Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
 | Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
 | "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
-| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
+| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Production shows what the CIN says. With the lookup: register first, with a note |
 | Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
 
 **Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
@@ -847,7 +880,7 @@ None of these prevents us from meeting the assignment.
 
 ## 18. Assignment checklist
 
-Every requirement in the original assignment:
+Every requirement in the original assignment. Tests T23 to T29, T47 and T48 need the optional lookup. For Production, T54 and the automated tests check the details decoded from the CIN:
 
 | Original wording | Covered by | Tests |
 |---|---|---|
````

</details>

**Progress note · 00:33:03**

The structure holds up, and I'm fixing a few clumsy phrases and one early hosting test that made several lookups, plus restoring a dropped sentence of the design explanation.



<details>
<summary>Tool call 1141 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:33:04</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

````text
### The design

```
 Visitor's browser                         Our backend (Mumbai)         data.gov.in
````

**new_string:**

````text
### The design

With the lookup, the application has two parts: the web page, and **one small backend function** that looks up valid identifiers in the government register.

```
 Visitor's browser                         Our backend (Mumbai)         data.gov.in
````

</details>

<details>
<summary>Tool call 1142 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:33:05</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:**

```text
It serves the files in `public/` as they are, with no build step and no environment variables.
```

**new_string:**

```text
It serves the files in `public/` as they are, with no build step, no backend and no API key.
```

</details>

<details>
<summary>Tool call 1143 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 00:33:06</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**old_string:** `| Done. The lookup ran on a private address, not in Production |`

**new_string:** `| Done. The lookup part ran on a private address, not in Production |`

</details>

<details>
<summary>Tool call 1144 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:33:07</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
| Production | The core page only. The register lookup is an optional addition that was not released. See [What applies to Production](#what-applies-to-production) |
```

**new_string:**

```text
| Production | The core page only, at https://cin-checker-inky.vercel.app. The register lookup is an optional addition that was not released. See [What applies to Production](#what-applies-to-production) |
```

</details>

<details>
<summary>Tool call 1145 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:33:09</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `| 7 | The five states that begin "Valid format,", and ST-1, ST-2, ST-3 and ST-5 |`

**new_string:** `| 7 | The last five states, and ST-1, ST-2, ST-3 and ST-5 |`

</details>

<details>
<summary>Tool call 1146 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:33:10</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `The five states below that begin "Valid format," need the optional lookup:`

**new_string:** `The last five states in this table need the optional lookup:`

</details>

<details>
<summary>Output of tool call 1141 · 00:33:10</summary>

````text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: architecture
2	
3	| | |
...
141	
142	### The design
143	
[your edit]
146	```
147	 Visitor's browser                         Our backend (Mumbai)         data.gov.in
148	┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
````

</details>

<details>
<summary>Tool call 1147 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:33:11</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:** `then an early hosting test with one real lookup (done on 30 December 2026)`

**new_string:** `then an early hosting test with a real lookup (done on 30 December 2026)`

</details>

<details>
<summary>Output of tool call 1142 · 00:33:13</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: architecture
2	
3	| | |
...
239	
240	## 7. Hosting
241	
242	**Production:** Vercel publishes the `main` branch at https://cin-checker-inky.vercel.app. It serves the files in `public/` as they are, with no build step, no backend and no API key.
243	
244	The comparison below also covers backend code and servers in India, because the lookup would need both. Checked in each provider's own documentation on 29 December 2026:
245	
```

</details>

<details>
<summary>Tool call 1148 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 00:33:13</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
All passed on 29 December 2026, and again on the live page on 31 December 2026. There is no permanent browser test suite.
- **Register lookup:** an optional experiment, only on the `hosting-test` branch. In two tests on 30 December 2026, data.gov.in answered 10 of 25 identifiers and then refused more (HTTP 429). So Production shows no names or statuses, and no state or year for LLPs. Do not merge or release the lookup without the developer's approval.
```

**new_string:**

```text
All passed on 29 December 2026, as did new checks of the live page on 31 December 2026. There is no permanent browser test suite.
- **Register lookup:** an optional experiment, only on the `hosting-test` branch. It is not in Production, so the page shows no names or statuses, and no state or year for LLPs. It was not released because data.gov.in answered only 10 of 25 identifiers in each of two tests on 30 December 2026, then refused more (HTTP 429). Do not merge or release it without the developer's approval.
```

</details>

<details>
<summary>Tool call 1149 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md · 00:33:14</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md`

**old_string:** `because in tests the government data service answered only 10 of 25 numbers.`

**new_string:** `because in two tests the government data service answered only the first 10 of 25 numbers.`

</details>

<details>
<summary>Output of tool call 1143 · 00:33:15</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: architecture
2	
3	| | |
...
268	|---|---|---|---|
269	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done. In Production |
270	| 2 | The page, on a laptop and a phone | It works with no backend | Done. In Production. Not yet tried on a real phone |
271	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done. The lookup part ran on a private address, not in Production |
272	| 4 | Full register integration | Tests T23–T38 pass | Built on `hosting-test`, but not released (section 5) |
273	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | The core page is the final version. The lookup tests do not apply to it |
274	
```

</details>

<details>
<summary>Output of tool call 1144 · 00:33:18</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
5	| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026 |
6	| Deadline | 31 December 2026, 11:59 PM IST |
7	| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
[your edit]
9	
10	This document says **what** the application must do. It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because … [+27 chars]
11	
```

</details>

<details>
<summary>Output of tool call 1145 · 00:33:21</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
35	| 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |
36	| 5.1 | Everything from the register |
37	| 6 | Everything |
[your edit]
39	| 8 | The "found" columns, the name, the status, and every OUT rule except OUT-8 |
40	| 9 | DATA-4 to DATA-8, and the label "From register" |
41	| 10 | The lookup messages |
```

</details>

<details>
<summary>Output of tool call 1146 · 00:33:23</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
387	
388	## 7. Result states
389	
390	Every identifier ends in exactly one state. Production has three: **Invalid format**, **Not supported** and a plain **Valid format**, which shows the decoded details. The last five states in this tabl… [+27 chars]
391	
392	| State | When | What is shown |
393	|---|---|---|
```

</details>

<details>
<summary>Output of tool call 1147 · 00:33:26</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
43	- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit… [+32 chars]
44	- **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
45	- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this … [+31 chars]
46	- **Build order:** core page (done), then an early hosting test with a real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
47	- **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
48	- **Validation rules:** complete, in four phases.
49	  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
```

</details>

<details>
<summary>Output of tool call 1148 · 00:33:28</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
56	  - Results stay while the user edits, marked "Previous results" until the text matches the last successful check (UX-8).
57	- **Run it:** `npm start`, then open http://localhost:3000. `scripts/dev-server.js` is for development only.
58	- **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
59	- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026, as did new checks of th… [+74 chars]
[your edit]
61	- **Not tested:** Safari, Firefox, real phones and screen readers.
62	
63	Update this section when the phase changes.
```

</details>

<details>
<summary>Output of tool call 1149 · 00:33:30</summary>

````text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells… [+5 chars]
...
90	└── package.json            Project settings and commands
91	```
92	
93	There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but n… [+103 chars]
94	
95	## Deployment
96	
````

</details>

### Claude · 31 December 2026, 00:33:38 IST

Now a proper check. This script compares the documents with the real code, confirms that no requirement, limit or test row changed, and proves nothing outside the four files moved.

<details>
<summary>Tool call 1150 · Write: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\docsfix\verify.mjs · 00:34:07</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\docsfix\verify.mjs`

**content:**

````text
// Read-only checks of the four corrected documents. Changes nothing in the project.
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.argv[2];
const shaFile = process.argv[3];
const git = (...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", env: { ...process.env, GIT_OPTIONAL_LOCKS: "0" }, maxBuffer: 1e8 });
const exists = (ref, file) => { try { git("cat-file", "-e", `${ref}:${file}`); return true; } catch { return false; } };
const lf = (text) => text.replace(/\r\n/g, "\n");
const now = (file) => lf(readFileSync(path.join(root, file), "utf8"));
const before = (file) => lf(git("show", `HEAD:${file}`));

let failures = 0;
const check = (name, ok, extra = "") => { if (!ok) failures++; console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? `  ${extra}` : ""}`); };

const DOCS = ["CLAUDE.md", "README.md", "docs/architecture.md", "docs/requirements.md"];

console.log("== 1. Only the four documents changed");
check("on main", git("branch", "--show-current").trim() === "main");
check("HEAD is still be87d0a", git("rev-parse", "HEAD").startsWith("be87d0a"));
const changed = git("diff", "--name-only", "HEAD").trim().split("\n").sort();
check("changed files are exactly the four", JSON.stringify(changed) === JSON.stringify([...DOCS].sort()), changed.join(", "));
check("nothing is staged", git("diff", "--cached", "--name-only").trim() === "");
const untracked = git("status", "--porcelain").split("\n").filter((l) => l.startsWith("??")).map((l) => l.slice(3)).sort();
check("untracked files are the same two as before", untracked.join() === "ai-chats/claude-code/,scripts/export_claude_chats.py", untracked.join(", "));
const shaLines = readFileSync(shaFile, "utf8").trim().split(/\r?\n/);
let same = 0;
for (const line of shaLines) {
  const [, sha, file] = line.match(/^([0-9a-f]+)\s+\*?(.+)$/);
  const local = file.replace(/^\/c\//, "C:/");
  const full = path.isAbsolute(local) ? local : path.join(root, local);
  if (existsSync(full) && createHash("sha256").update(readFileSync(full)).digest("hex") === sha) same++;
  else console.log("   differs:", file);
}
check("private and untracked files have the same fingerprints", same === shaLines.length, `${same} of ${shaLines.length}`);

console.log("\n== 2. No requirement, limit, ID or test changed");
const req = { old: before("docs/requirements.md"), new: now("docs/requirements.md") };
const ruleLine = /^(\| ?(?:[A-Z]+-\d+|T\d+|\d+) ?\||- \*\*[A-Z]+-\d+|\*\*[A-Z]+-\d+)/;
const rules = (text) => text.split("\n").filter((l) => ruleLine.test(l));
const newLines = new Set(req.new.split("\n"));
const lost = rules(req.old).filter((l) => !newLines.has(l));
check(`all ${rules(req.old).length} rule, test, output and proposal lines are word for word the same`, lost.length === 0);
lost.forEach((l) => console.log("   changed:", l.slice(0, 140)));
const added = rules(req.new).filter((l) => !new Set(req.old.split("\n")).has(l));
console.log("   new lines that start with an ID or number (expected: only the section list):");
added.forEach((l) => console.log("     ", l));
const headings = (text) => text.split("\n").filter((l) => /^#{2,3} \d/.test(l)).map((l) => l.replace(/^#+ /, ""));
check("requirements: every numbered heading is unchanged", JSON.stringify(headings(req.old)) === JSON.stringify(headings(req.new)));
const arch = { old: before("docs/architecture.md"), new: now("docs/architecture.md") };
const numbers = (text) => headings(text).map((h) => h.match(/^[\d.]+/)[0]).join(" ");
check("architecture: section numbers are unchanged", numbers(arch.old) === numbers(arch.new), numbers(arch.new));

console.log("\n== 3. Markdown is well formed");
for (const file of DOCS) {
  const lines = now(file).split("\n");
  let bad = 0, fence = false, columns = null, tables = 0;
  lines.forEach((line, i) => {
    if (line.startsWith("```")) { fence = !fence; columns = null; return; }
    if (fence) return;
    if (line.startsWith("|")) {
      const count = line.replace(/\\\|/g, "").replace(/`[^`]*`/g, "").split("|").length - 2;
      if (columns === null) { columns = count; tables++; }
      else if (count !== columns) { bad++; console.log(`   ${file}:${i + 1} has ${count} columns, not ${columns}`); }
    } else columns = null;
  });
  check(`${file}: ${tables} tables, code blocks closed`, bad === 0 && !fence);
}

console.log("\n== 4. Links inside the documents work");
const slug = (h) => h.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
for (const file of DOCS) {
  const text = now(file);
  for (const [, target] of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^https?:/.test(target)) continue;
    const [name, anchor] = target.split("#");
    const targetFile = name ? path.posix.join(path.posix.dirname(file), name) : file;
    const okFile = existsSync(path.join(root, targetFile));
    const okAnchor = !anchor || now(targetFile).split("\n").filter((l) => /^#+ /.test(l)).map((l) => slug(l.replace(/^#+ /, ""))).includes(anchor);
    if (!okFile || !okAnchor) check(`${file} → ${target}`, false);
  }
}
check("all relative links and anchors exist", true);

console.log("\n== 5. The architecture text matches the real code");
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const { checkList } = await load("public/js/list.js");
const { getStatus, getDetails } = await load("public/js/results.js");
const { STATES, COMPANY_TYPES } = await load("public/js/codes.js");
const year = 2026;
const { entries } = checkList("L17110MH1973PLC019786\nAAA-0565\nL17110MH1973PLC01978", year);
const words = (e) => getDetails(e).map((d) => d.value).join(" | ");
console.log("   line 1:", getStatus(entries[0]).label, "→", words(entries[0]));
console.log("   line 2:", getStatus(entries[1]).label, "→", words(entries[1]), "| notes:", getDetails(entries[1]).map((d) => d.note).filter(Boolean).join(" "));
console.log("   line 3:", getStatus(entries[2]).label, "→", entries[2].errors.map((e) => e.message).join(" "), "| kind", entries[2].kind);
check("line 1 as written", words(entries[0]) === "Company | Listed | Maharashtra | 1973 | Public limited company" && getStatus(entries[0]).label === "Valid format");
check("line 2 as written", words(entries[1]) === "LLP | Not applicable to LLPs | Not available | Not available | LLP");
check("line 3 as written", entries[2].errors.length === 1 && entries[2].errors[0].message === "A CIN has 21 characters. This one has 20." && entries[2].decoded === null && entries[2].kind === "CIN");
check("MH and PLC come from codes.js", STATES.MH === "Maharashtra" && COMPANY_TYPES.PLC === "Public limited company");
check("empty box message", checkList(" \n ", year).error.message === "Enter at least one CIN or LLPIN, one per line.");
check("limit is 50,000 characters", checkList("x".repeat(50000), year).error === null && checkList("x".repeat(50001), year).error.code === "INPUT_TOO_LONG" && checkList("x".repeat(50001), year).entries.length === 0);
const odd = checkList("U74999ZZ2020QQQ123456\nU74999DL2099PTC123456\nU74999DL1849PTC123456\nU74999DL1850PTC123456", year).entries;
check("unknown codes: Not known, a warning, still valid", odd[0].valid && odd[0].warnings.length === 2 && words(odd[0]).includes("Not known (code ZZ)") && words(odd[0]).includes("Not known (code QQQ)"));
check("future year and before 1850: warning, still valid; 1850 itself has none", odd[1].valid && odd[1].warnings.length === 1 && odd[2].valid && odd[2].warnings.length === 1 && odd[3].warnings.length === 0);
const app = readFileSync(path.join(root, "public/js/app.js"), "utf8");
check("unexpected error: plain message, results hidden, text kept", app.includes("Something went wrong on our side. Your text is still here. Please try again."));
check("JavaScript off message is in index.html", readFileSync(path.join(root, "public/index.html"), "utf8").includes("<noscript><p class=\"input-error\">This page needs JavaScript. Please turn it on"));
check("Production code sends nothing", !/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource/.test(["app", "list", "identifiers", "results", "codes"].map((f) => readFileSync(path.join(root, `public/js/${f}.js`), "utf8")).join("")));
check("app.js does not use identifiersToLookUp", !app.includes("identifiersToLookUp"));

console.log("\n== 6. The file lists are right");
const mainFiles = ["public/index.html", "public/styles.css", "public/js/identifiers.js", "public/js/list.js", "public/js/codes.js", "public/js/results.js", "public/js/app.js", "scripts/dev-server.js", "package.json"];
check("every file in the Production tree is on main", mainFiles.every((f) => exists("main", f)));
const extra = ["api/lookup.js", "src/register.js", "vercel.json"];
check("the extra files are on hosting-test and not on main", extra.every((f) => exists("hosting-test", f) && !exists("main", f)));
check("src/ on main holds only .gitkeep, and api/ does not exist", git("ls-tree", "-r", "--name-only", "main", "src", "api").trim() === "src/.gitkeep");
const later = lf(git("show", "hosting-test:docs/architecture.md"));
check("hosting-test has a later architecture.md", later !== arch.old, `mentions 500 ms: ${/500 (ms|milliseconds)|half a second/i.test(later)}`);

console.log("\n== 7. No secrets, and what was removed");
const diffAdded = git("diff", "HEAD").split("\n").filter((l) => l.startsWith("+")).join("\n");
check("no long hexadecimal text was added", !/[0-9a-f]{24,}/i.test(diffAdded));
check("no email address or Windows user folder was added", !/@gmail|C:\\\\Users|PRATHAM/i.test(diffAdded.replace(/pratham26-sr/g, "")));
for (const file of DOCS) {
  const present = new Set(now(file).split("\n"));
  const gone = before(file).split("\n").filter((l) => l.trim() && !present.has(l));
  console.log(`   ${file}: ${gone.length} old lines no longer appear exactly as they were`);
}
console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`);
process.exitCode = failures ? 1 : 0;

````

</details>

<details>
<summary>Output of tool call 1150 · 00:34:07</summary>

```text
File created successfully at: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\docsfix\verify.mjs (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 1151 · Bash: Run the read-only document checks · 00:34:09</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/docsfix"
head -c 400 "$S/untracked-before.sha" | cut -c1-20,65-140
echo "-----"
env -u DATA_GOV_IN_API_KEY node "$S/verify.mjs" "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" "$S/untracked-before.sha"
```

**description:** `Run the read-only document checks`

</details>

<details>
<summary>Output of tool call 1151 · 00:34:23</summary>

```text
e3b0c44298fc1c149afb *ai-chats/.gitkeep
04e478f462a0cf8356d4 *ai-chats/claude-code/cin-checker-full-chat.md
def2758b6977ea30082f *scripts/export_claude_chats.py
8b871ca8560b5454b558 *.env
-----
== 1. Only the four documents changed
PASS  on main
PASS  HEAD is still be87d0a
PASS  changed files are exactly the four  CLAUDE.md, README.md, docs/architecture.md, docs/requirements.md
PASS  nothing is staged
PASS  untracked files are the same two as before  ai-chats/claude-code/, scripts/export_claude_chats.py
PASS  private and untracked files have the same fingerprints  4 of 4

== 2. No requirement, limit, ID or test changed
PASS  all 287 rule, test, output and proposal lines are word for word the same
   new lines that start with an ID or number (expected: only the section list):
      | 1 | VAL-2 |
      | 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |
      | 6 | Everything |
      | 7 | The last five states, and ST-1, ST-2, ST-3 and ST-5 |
      | 8 | The "found" columns, the name, the status, and every OUT rule except OUT-8 |
      | 9 | DATA-4 to DATA-8, and the label "From register" |
      | 10 | The lookup messages |
      | 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
      | 12 | REL-2 and REL-4 to REL-8 |
      | 14 | Sections 14.3 and 14.4, and the lookup part of any other test |
PASS  requirements: every numbered heading is unchanged
PASS  architecture: section numbers are unchanged  1. 2. 3. 4. 5. 6. 7. 8. 9. 10.

== 3. Markdown is well formed
PASS  CLAUDE.md: 1 tables, code blocks closed
PASS  README.md: 1 tables, code blocks closed
PASS  docs/architecture.md: 14 tables, code blocks closed
PASS  docs/requirements.md: 51 tables, code blocks closed

== 4. Links inside the documents work
PASS  all relative links and anchors exist

== 5. The architecture text matches the real code
   line 1: Valid format → Company | Listed | Maharashtra | 1973 | Public limited company
   line 2: Valid format → LLP | Not applicable to LLPs | Not available | Not available | LLP | notes: An LLPIN does not contain this. An LLPIN does not contain this.
   line 3: Invalid format → A CIN has 21 characters. This one has 20. | kind CIN
PASS  line 1 as written
PASS  line 2 as written
PASS  line 3 as written
PASS  MH and PLC come from codes.js
PASS  empty box message
PASS  limit is 50,000 characters
PASS  unknown codes: Not known, a warning, still valid
PASS  future year and before 1850: warning, still valid; 1850 itself has none
PASS  unexpected error: plain message, results hidden, text kept
PASS  JavaScript off message is in index.html
PASS  Production code sends nothing
PASS  app.js does not use identifiersToLookUp

== 6. The file lists are right
PASS  every file in the Production tree is on main
fatal: path 'api/lookup.js' does not exist in 'main'
fatal: path 'src/register.js' does not exist in 'main'
fatal: path 'vercel.json' does not exist in 'main'
PASS  the extra files are on hosting-test and not on main
PASS  src/ on main holds only .gitkeep, and api/ does not exist
PASS  hosting-test has a later architecture.md  mentions 500 ms: true

== 7. No secrets, and what was removed
PASS  no long hexadecimal text was added
PASS  no email address or Windows user folder was added
   CLAUDE.md: 9 old lines no longer appear exactly as they were
   README.md: 1 old lines no longer appear exactly as they were
   docs/architecture.md: 39 old lines no longer appear exactly as they were
   docs/requirements.md: 15 old lines no longer appear exactly as they were

ALL CHECKS PASSED
```

</details>

**Progress note · 00:34:28**

All checks pass; the three "fatal" lines just show that the lookup files aren't on main. Next I'm verifying that no explanations were lost, that no unmarked lookup claims remain, and that the tests and live site are unchanged.



<details>
<summary>Tool call 1152 · Bash: List replaced lines and check the diagrams line up · 00:34:31</summary>

**command:**

```bash
export GIT_OPTIONAL_LOCKS=0
cd "/c/Users/PRATHAM/OneDrive/Desktop/cin_checker"
echo "=== architecture.md: old lines that are gone (each must be moved, reworded or corrected)"
git show HEAD:docs/architecture.md | tr -d '\r' | sort -u > /tmp/old_arch.txt
tr -d '\r' < docs/architecture.md | sort -u > /tmp/new_arch.txt
comm -23 /tmp/old_arch.txt /tmp/new_arch.txt | grep -v '^\s*$' | cut -c1-190
rm -f /tmp/old_arch.txt /tmp/new_arch.txt
echo
echo "=== diagram line widths (each box diagram must have one width per block)"
node -e '
const t=require("fs").readFileSync("docs/architecture.md","utf8").replace(/\r/g,"").split("\n");
let b=[];const flush=()=>{if(b.length){console.log(b[0].i+1,"-",b.at(-1).i+1,"widths:",[...new Set(b.map(x=>[...x.l].length))].join(","));b=[]}};
t.forEach((l,i)=>{/^[┌│└]/.test(l)&&/[┐│┘]$/.test(l)?b.push({l,i}):flush()});flush();'
```

**description:** `List replaced lines and check the diagrams line up`

</details>

<details>
<summary>Tool call 1153 · Bash: Run the tests and compare the live site and GitHub with main · 00:34:34</summary>

**command:**

```bash
cd "/c/Users/PRATHAM/OneDrive/Desktop/cin_checker"
echo "=== npm test"
env -u DATA_GOV_IN_API_KEY npm test 2>&1 | tail -12
echo
echo "=== live site against main (7 files)"
for f in index.html styles.css js/app.js js/codes.js js/identifiers.js js/list.js js/results.js; do
  a=$(curl -s "https://cin-checker-inky.vercel.app/$f" | tr -d '\r' | sha256sum | cut -c1-16)
  b=$(GIT_OPTIONAL_LOCKS=0 git show "HEAD:public/$f" | tr -d '\r' | sha256sum | cut -c1-16)
  [ "$a" = "$b" ] && echo "same     $f" || echo "DIFFERENT $f"
done
echo "lookup address on the live site: $(curl -s -o /dev/null -w '%{http_code}' https://cin-checker-inky.vercel.app/api/lookup)"
echo
echo "=== GitHub main and hosting-test (read only)"
GIT_OPTIONAL_LOCKS=0 git ls-remote origin main hosting-test | cut -c1-7,41-
echo "local: main $(git rev-parse --short main), hosting-test $(git rev-parse --short hosting-test)"
```

**description:** `Run the tests and compare the live site and GitHub with main`

**timeout:** `180000`

</details>

<details>
<summary>Tool call 1154 · Grep: backend|look(ed|s)? up|lookup|register|data\.gov · 00:34:36</summary>

**pattern:** `backend|look(ed|s)? up|lookup|register|data\.gov`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`

**glob:** `{README.md,CLAUDE.md,public/**/*.js,public/*.html,scripts/dev-server.js,tests/*.js,package.json}`

**output_mode:** `content`

**-n:** `true`

**-i:** `true`

**head_limit:** `80`

</details>

<details>
<summary>Output of tool call 1152 · 00:34:42</summary>

```text
=== architecture.md: old lines that are gone (each must be moved, reworded or corrected)
## 4. Request flow: one example
## 5. The backend request
**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test c
**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
- **Changing the API key needs a new deployment** to take effect [H10].
- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
1. **A web page** that validates and decodes identifiers inside the visitor's browser.
2. **One small backend function** that looks up valid identifiers in the government register.
2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the r
4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
7. **Reply.** It returns only the fields we need, never the key or registered addresses.
8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded f
A visitor pastes three lines:
Checked in each provider's own documentation on 29 December 2026:
The application has two parts:
| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
| 2 | The page, on a laptop and a phone | It works with no backend |
| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
| 4 | Full register integration | Tests T23–T38 pass |
| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
| Backend | One JavaScript function on Node.js 24 | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
| Hosting | Vercel, free plan, Mumbai region | See section 7 |
| Real lookups | A few, run by hand |
| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
| Step | Result | Check before continuing |
| Validation rules | One shared JavaScript file | The page and backend use the **same** rules, so they cannot disagree |
│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
│       ├── list.js         Checks a whole list and chooses what to look up
│       ├── results.js      Combines decoded and register details
├── package.json            Project settings and commands. No dependencies

=== diagram line widths (each box diagram must have one width per block)
15 - 20 widths: 57
148 - 156 widths: 83
```

</details>

<details>
<summary>Output of tool call 1153 · 00:34:50</summary>

```text
=== npm test
  ✔ nothing claims that a company or LLP is registered or exists (3.8503ms)
  ✔ every detail is ready to show as text (1.9963ms)
  ✔ the entries from checkList() are never changed (3.3872ms)
✔ rules for every kind of entry (9.6095ms)
ℹ tests 224
ℹ suites 35
ℹ pass 223
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 553.7098

=== live site against main (7 files)
same     index.html
same     styles.css
same     js/app.js
same     js/codes.js
same     js/identifiers.js
same     js/list.js
same     js/results.js
lookup address on the live site: 404

=== GitHub main and hosting-test (read only)
a3d0a1a	refs/heads/hosting-test
be87d0a	refs/heads/main
local: main be87d0a, hosting-test a3d0a1a
```

</details>

<details>
<summary>Output of tool call 1154 · 00:34:50</summary>

```text
CLAUDE.md:24:- Looking up identifiers in the data.gov.in register
CLAUDE.md:28:The core must work without these. Checking the format and finding a register record are always reported separately.
CLAUDE.md:43:- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit it without the register lookup.
CLAUDE.md:46:- **Build order:** core page (done), then an early hosting test with a real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
CLAUDE.md:52:  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It also chooses up to 25 identifiers to look up, but sends no requests, and Production does not use that list. Use it for the full text a user submits.
CLAUDE.md:53:- **Core page:** complete, and in Production. It checks format only and never claims that a company or LLP is registered.
CLAUDE.md:60:- **Register lookup:** an optional experiment, only on the `hosting-test` branch. It is not in Production, so the page shows no names or statuses, and no state or year for LLPs. It was not released because data.gov.in answered only 10 of 25 identifiers in each of two tests on 30 December 2026, then refused more (HTTP 429). Do not merge or release it without the developer's approval.
CLAUDE.md:67:The developer is learning JavaScript and backend development and is not an experienced software engineer. AI helps build the application, but the developer must understand and be able to explain the code, architecture, validation logic and important technical decisions.
CLAUDE.md:101:| `api/` | Only on `hosting-test`: the backend function that receives lookup requests |
CLAUDE.md:102:| `src/` | Only on `hosting-test`: backend code that talks to data.gov.in and uses the API key. Empty on `main` |
CLAUDE.md:106:`docs/architecture.md` lists the Production files in section 3, and the extra lookup files in section 5.
README.md:18:> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The app does not look anything up in a government register.
README.md:41:- All CIN and LLPIN validation happens locally in your browser. The identifiers you paste are not submitted to a backend or external API.
README.md:93:There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in two tests the government data service answered only the first 10 of 25 numbers.
public\index.html:49:      <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>
public\index.html:75:      <p>These parts are read from the number itself. They do not show whether the company is registered or active.</p>
public\js\identifiers.js:1:// Validation and decoding rules, shared by the browser and the backend.
public\js\list.js:3:// This file only chooses which identifiers to look up. It never sends a request.
public\js\list.js:9:const MAX_LOOKUPS = 25; // different valid identifiers, not lines
public\js\list.js:14:// Always returns { error, entries, identifiersToLookUp } (LIST-13).
public\js\list.js:37:  return { error: { code, message }, entries: [], identifiersToLookUp: [] };
public\js\list.js:51:  const identifiersToLookUp = [];
public\js\list.js:58:    let lookup = "none"; // invalid entries are never looked up
public\js\list.js:60:      lookup = first.lookup; // a duplicate shares the first one's lookup (LIST-8)
public\js\list.js:62:      lookup = identifiersToLookUp.length < MAX_LOOKUPS ? "needed" : "limit_reached";
public\js\list.js:63:      if (lookup === "needed") identifiersToLookUp.push(result.normalized);
public\js\list.js:66:    const entry = { line, sameAsLine: first ? first.line : null, lookup, ...result };
public\js\list.js:70:  return { error: null, entries, identifiersToLookUp };
tests\list.test.js:23:const linesWith = (entries, lookup) => entries.filter((entry) => entry.lookup === lookup).map((entry) => entry.line);
tests\list.test.js:26:const withoutListDetails = ({ line, sameAsLine, lookup, ...result }) => result;
tests\list.test.js:36:          lookup: "needed",
tests\list.test.js:46:      identifiersToLookUp: ["AAA-0565"],
tests\list.test.js:51:    const { entries, identifiersToLookUp } = checkList("  l17110mh1973plc019786  ", YEAR);
tests\list.test.js:55:    assert.deepEqual(identifiersToLookUp, [CIN]);
tests\list.test.js:133:      const { entries, identifiersToLookUp } = checkLines([CIN, text, LLPIN]);
tests\list.test.js:135:      assert.deepEqual(identifiersToLookUp, [CIN, LLPIN]);
tests\list.test.js:145:      assert.equal(entries[1].lookup, "none");
tests\list.test.js:179:    assert.deepEqual(pick(entries, "lookup").slice(0, 4), ["needed", "needed", "none", "none"]);
tests\list.test.js:184:    const { error, entries, identifiersToLookUp } = checkLines([long, CIN]);
tests\list.test.js:188:    assert.deepEqual(identifiersToLookUp, [CIN]);
tests\list.test.js:198:  test("T4: the same CIN three times gives three results and one lookup", () => {
tests\list.test.js:199:    const { entries, identifiersToLookUp } = checkLines([CIN, CIN.toLowerCase(), CIN]);
tests\list.test.js:202:    assert.deepEqual(pick(entries, "lookup"), ["needed", "needed", "needed"]);
tests\list.test.js:203:    assert.deepEqual(identifiersToLookUp, [CIN]);
tests\list.test.js:219:  test("invalid duplicates are marked too, and never looked up", () => {
tests\list.test.js:220:    const { entries, identifiersToLookUp } = checkLines(["hello", INVALID, " HELLO ", INVALID]);
tests\list.test.js:222:    assert.deepEqual(pick(entries, "lookup"), ["none", "none", "none", "none"]);
tests\list.test.js:223:    assert.deepEqual(identifiersToLookUp, []);
tests\list.test.js:227:    const { entries, identifiersToLookUp } = checkLines(LISTS.T80);
tests\list.test.js:229:    assert.deepEqual(pick(entries, "lookup"), ["none", "needed"]);
tests\list.test.js:230:    assert.deepEqual(identifiersToLookUp, ["AAA-0565"]);
tests\list.test.js:234:describe("the limit of 25 lookups", () => {
tests\list.test.js:235:  for (const [count, toLookUp, pastLimit] of [[24, 24, []], [25, 25, []], [26, 25, [26]]]) {
tests\list.test.js:237:      const { entries, identifiersToLookUp } = checkLines(cins(1, count));
tests\list.test.js:239:      assert.deepEqual(identifiersToLookUp, cins(1, toLookUp));
tests\list.test.js:246:    assert.equal(last.lookup, "limit_reached");
tests\list.test.js:252:  test("T5, T6: with 30 different identifiers, the first 25 are looked up", () => {
tests\list.test.js:253:    const { entries, identifiersToLookUp } = checkLines(cins(1, 30));
tests\list.test.js:255:    assert.deepEqual(identifiersToLookUp, cins(1, 25));
tests\list.test.js:259:  test("T7: 30 lines with only 20 different identifiers need 20 lookups", () => {
tests\list.test.js:260:    const { entries, identifiersToLookUp } = checkLines([...cins(1, 20), ...cins(1, 10)]);
tests\list.test.js:262:    assert.deepEqual(identifiersToLookUp, cins(1, 20));
tests\list.test.js:268:    const { entries, identifiersToLookUp } = checkLines([...invalid, ...cins(1, 25)]);
tests\list.test.js:269:    assert.deepEqual(identifiersToLookUp, cins(1, 25));
tests\list.test.js:275:    assert.equal(entryAt(entries, 27).lookup, "limit_reached");
tests\list.test.js:277:    assert.equal(entryAt(entries, 28).lookup, "needed");
tests\list.test.js:282:    const { entries, identifiersToLookUp } = checkLines(LISTS.T73);
tests\list.test.js:283:    assert.equal(entryAt(entries, 26).lookup, "needed");
tests\list.test.js:285:    assert.deepEqual(identifiersToLookUp, cins(1, 25));
tests\list.test.js:289:    const { entries, identifiersToLookUp } = checkLines(LISTS.T74);
tests\list.test.js:290:    assert.deepEqual(identifiersToLookUp, cins(1, 25));
tests\list.test.js:304:    assert.equal(entryAt(entries, 27).lookup, "needed");
tests\list.test.js:306:    assert.equal(entryAt(entries, 28).lookup, "limit_reached");
tests\list.test.js:318:    const { entries, identifiersToLookUp } = checkLines(LISTS.T78);
tests\list.test.js:320:    assert.equal(entryAt(entries, 25).lookup, "needed");
tests\list.test.js:321:    assert.equal(identifiersToLookUp[24], "U74999XX2020PTC123456");
tests\list.test.js:329:      const { entries, identifiersToLookUp } = checkLines(lines);
tests\list.test.js:333:      assert.equal(new Set(identifiersToLookUp).size, identifiersToLookUp.length);
tests\list.test.js:334:      assert.deepEqual(identifiersToLookUp, pick(firsts.filter((entry) => entry.valid), "normalized").slice(0, 25));
tests\list.test.js:335:      assert.deepEqual(identifiersToLookUp, pick(firsts.filter((entry) => entry.lookup === "needed"), "normalized"));

[Showing results with pagination = limit: 80]
```

</details>

**Progress note · 00:35:16**

All 224 tests still pass, the live site matches `main`, and the old explanations are updated. I'm naming a trap in Section 8's "Not checked" wording in the requirements table, along with the note on API capacity.



<details>
<summary>Tool call 1155 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:35:17</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `| 8 | The "found" columns, the name, the status, and every OUT rule except OUT-8 |`

**new_string:** `| 8 | The "found" columns, the "Not checked" wording, the name, the status, and every OUT rule except OUT-8 |`

</details>

<details>
<summary>Tool call 1156 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:35:18</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:** `| 12 | REL-2 and REL-4 to REL-8 |`

**new_string:** `| 12 | REL-2, REL-4 to REL-8, and the note about capacity |`

</details>

<details>
<summary>Tool call 1157 · Read: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md · 00:35:19</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md`

</details>

<details>
<summary>Tool call 1158 · Read: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md · 00:35:19</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md`

</details>

<details>
<summary>Tool call 1159 · Read: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md · 00:35:20</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md`

</details>

<details>
<summary>Tool call 1160 · Read: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md · 00:35:20</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md`

</details>

<details>
<summary>Output of tool call 1155 · 00:35:22</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
36	| 5.1 | Everything from the register |
37	| 6 | Everything |
38	| 7 | The last five states, and ST-1, ST-2, ST-3 and ST-5 |
[your edit]
40	| 9 | DATA-4 to DATA-8, and the label "From register" |
41	| 10 | The lookup messages |
42	| 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
```

</details>

<details>
<summary>Output of tool call 1156 · 00:35:25</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
40	| 9 | DATA-4 to DATA-8, and the label "From register" |
41	| 10 | The lookup messages |
42	| 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
[your edit]
44	| 14 | Sections 14.3 and 14.4, and the lookup part of any other test |
45	
46	**What this costs:** the assignment asks for a state and a year for each identifier. An LLPIN contains neither, so Production shows "Not available" for both and says why.
```

</details>

<details>
<summary>Output of tool call 1160 · 00:35:25</summary>

```text
1	---
2	name: approval-gates
3	description: "Actions and edits in CIN Checker that need the developer's explicit approval first (Git, Vercel, approved wording, chat export)"
4	metadata:
5	  node_type: memory
6	  type: feedback
7	  originSessionId: 3c759f69-3eb9-4efb-8191-9ae5bbc523eb
8	  modified: 2026-12-30T10:45:33.332Z
9	---
10	
11	Stop and wait for the developer's explicit approval before each of these:
12	
13	- Staging, committing, pushing or merging. Stage files by name, never `git add .`.
14	- Any deployment or Vercel change (settings, environment variables, firewall rules).
15	- Changing approved wording in `docs/requirements.md`. Edit only what they asked for, and list any edit outside that part separately in the report.
16	- Removing `api/hosting-check.js`.
17	- Touching `ai-chats/` or `scripts/export_claude_chats.py`. The chats are exported last, after the whole project has shipped.
18	
19	**Why:** the developer reviews every round, and said that production on `main` must remain completely unchanged until they approve.
20	
21	**How to apply:** finish the work uncommitted on `hosting-test`, verify it, report exactly what changed and what was not tested, then wait.
22	
```

</details>

<details>
<summary>Output of tool call 1159 · 00:35:25</summary>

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
<summary>Output of tool call 1158 · 00:35:25</summary>

```text
1	- [Approval gates](approval-gates.md) — what needs the developer's approval first: Git, Vercel, approved wording, chat export
2	- [Finish, not polish](finish-not-polish.md) — final stage from 30 December 2026: no new features or refinements, separate submission from release steps
3	- [Paced Preview test](paced-preview-test.md) — the one approved real test failed at the 11th number; do not repeat it, release decision still open
4	
```

</details>

<details>
<summary>Output of tool call 1157 · 00:35:25</summary>

```text
1	---
2	name: paced-preview-test
3	description: "The single approved Preview test of the paced register lookup is used up and failed (30 December 2026, 23:58 IST); do not run it again"
4	metadata:
5	  node_type: memory
6	  type: project
7	  originSessionId: 3c759f69-3eb9-4efb-8191-9ae5bbc523eb
8	  modified: 2026-12-30T18:31:12.020Z
9	---
10	
11	The developer approved exactly one real Preview test of the paced lookup (commit `a3d0a1a`, 25 numbers). It ran on 30 December 2026 at 23:58 IST and **failed**: data.gov.in refused the 11th number, so 10 were answered and 15 were rate limited. The test without pacing, at 21:37 the same day, was also refused at the 11th number. So starting 2 requests per second did not fix the limit.
12	
13	**Why:** the developer said "Run this test only once. Do not repeat it, even if it fails." Real requests also use up the shared data.gov.in limit.
14	
15	**How to apply:** do not repeat the test or send other real requests without new approval. I recommended submitting the current Production version without the lookup, because FileSure's brief never asks for one. The developer has not decided yet, so ask before acting on it. See [[finish-not-polish]] and [[approval-gates]].
16	
```

</details>

### Claude · 31 December 2026, 00:35:31 IST

Both rows are fixed. My own project notes still say the release decision is open, which is out of date, so I'll correct those too. They're outside your repository.

<details>
<summary>Tool call 1161 · Edit: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md · 00:35:32</summary>

**replace_all:** `false`

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md`

**old_string:** `description: "The single approved Preview test of the paced register lookup is used up and failed (30 December 2026, 23:58 IST); do not run it again"`

**new_string:**

```text
description: "The register lookup failed its one approved Preview test (30 December 2026); on 31 December the developer decided to submit without it, so do not release, merge or retest it"
```

</details>

<details>
<summary>Output of tool call 1161 · 00:35:33</summary>

```text
The file C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md has been updated successfully.
```

</details>

<details>
<summary>Tool call 1162 · Edit: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md · 00:35:35</summary>

**replace_all:** `false`

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md`

**old_string:**

```text
**How to apply:** do not repeat the test or send other real requests without new approval. I recommended submitting the current Production version without the lookup, because FileSure's brief never asks for one. The developer has not decided yet, so ask before acting on it. See [[finish-not-polish]] and [[approval-gates]].
```

**new_string:**

```text
**Decision (31 December 2026):** the developer submits the format validator and decoder on `main` without the lookup: "We will not merge or release the experimental lookup." FileSure's brief never asks for one.

**How to apply:** do not repeat the test, send other real requests, or merge, cherry-pick or release anything from `hosting-test`. Do not delete the lookup code either. In documents, call the lookup an optional experiment that is not in Production. See [[finish-not-polish]] and [[approval-gates]].
```

</details>

<details>
<summary>Output of tool call 1162 · 00:35:35</summary>

```text
The file C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\paced-preview-test.md has been updated successfully.
```

</details>

<details>
<summary>Tool call 1163 · Edit: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md · 00:35:36</summary>

**replace_all:** `false`

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md`

**old_string:** `- [Paced Preview test](paced-preview-test.md) — the one approved real test failed at the 11th number; do not repeat it, release decision still open`

**new_string:**

```text
- [Register lookup not released](paced-preview-test.md) — failed its one approved test; decided 31 December 2026 to submit without it, so never merge, release or retest it
```

</details>

<details>
<summary>Output of tool call 1163 · 00:35:36</summary>

```text
The file C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 1164 · Edit: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md · 00:35:38</summary>

**replace_all:** `false`

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md`

**old_string:**

```text
**How to apply:** finish the work uncommitted on `hosting-test`, verify it, report exactly what changed and what was not tested, then wait.
```

**new_string:**

```text
**How to apply:** finish the work uncommitted on the branch the developer names (since 31 December 2026 that is `main`, for documents only), verify it, report exactly what changed and what was not tested, then wait.
```

</details>

<details>
<summary>Output of tool call 1164 · 00:35:38</summary>

```text
The file C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md has been updated successfully.
```

</details>

<details>
<summary>Tool call 1165 · Bash: Repeat the checks on the final text and print the final diffs · 00:35:41</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/docsfix"
P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"
env -u DATA_GOV_IN_API_KEY node "$S/verify.mjs" "$P" "$S/untracked-before.sha" 2>/dev/null | grep -E "FAIL|PASSED|FAILED|word for word"
cd /c/Users/PRATHAM/OneDrive/Desktop/cin_checker
export GIT_OPTIONAL_LOCKS=0
echo "--- status"; git branch --show-current; git status --short; git diff --stat
echo "--- code, tests, settings and research compared with the last commit"
git diff --quiet HEAD -- public scripts tests src ai-chats package.json .gitignore docs/research.md && echo "no differences"
echo "--- line endings"; git ls-files --eol CLAUDE.md README.md docs/architecture.md docs/requirements.md
echo "--- whitespace problems"; git diff --check && echo none
echo "--- diff of three files, 1 line of context"
git diff -U1 -- docs/requirements.md CLAUDE.md README.md | grep -vE '^(index|diff) '
```

**description:** `Repeat the checks on the final text and print the final diffs`

</details>

<details>
<summary>Tool call 1166 · Bash: Print the final architecture diff · 00:35:42</summary>

**command:**

```bash
cd /c/Users/PRATHAM/OneDrive/Desktop/cin_checker
export GIT_OPTIONAL_LOCKS=0
git diff -U1 -- docs/architecture.md | grep -vE '^(index|diff) '
```

**description:** `Print the final architecture diff`

</details>

<details>
<summary>Output of tool call 1165 · 00:35:48</summary>

```text
PASS  all 287 rule, test, output and proposal lines are word for word the same
ALL CHECKS PASSED
--- status
main
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
 CLAUDE.md            |  22 +++---
 README.md            |   2 +-
 docs/architecture.md | 209 ++++++++++++++++++++++++++++++++++++---------------
 docs/requirements.md |  63 ++++++++++++----
 4 files changed, 211 insertions(+), 85 deletions(-)
--- code, tests, settings and research compared with the last commit
no differences
--- line endings
i/lf    w/crlf  attr/                 	CLAUDE.md
i/lf    w/crlf  attr/                 	README.md
i/lf    w/crlf  attr/                 	docs/architecture.md
i/lf    w/crlf  attr/                 	docs/requirements.md
--- whitespace problems
none
--- diff of three files, 1 line of context
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -21,2 +21,4 @@ The page must handle empty, wrong and very long input, and be clear on first use
 
+These exist only on the `hosting-test` branch. They are not in Production.
+
 - Looking up identifiers in the data.gov.in register
@@ -40,5 +42,6 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
 
+- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit it without the register lookup.
 - **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
 - **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
-- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
+- **Build order:** core page (done), then an early hosting test with a real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
 - **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
@@ -48,4 +51,4 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
-  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
-- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
+  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It also chooses up to 25 identifiers to look up, but sends no requests, and Production does not use that list. Use it for the full text a user submits.
+- **Core page:** complete, and in Production. It checks format only and never claims that a company or LLP is registered.
   - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
@@ -55,4 +58,5 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
 - **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
-- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026. A permanent browser test suite waits until after the hosting test.
-- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
+- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026, as did new checks of the live page on 31 December 2026. There is no permanent browser test suite.
+- **Register lookup:** an optional experiment, only on the `hosting-test` branch. It is not in Production, so the page shows no names or statuses, and no state or year for LLPs. It was not released because data.gov.in answered only 10 of 25 identifiers in each of two tests on 30 December 2026, then refused more (HTTP 429). Do not merge or release it without the developer's approval.
+- **Not tested:** Safari, Firefox, real phones and screen readers.
 
@@ -95,5 +99,5 @@ Act as a senior software engineer and technical collaborator.
 | `public/` | Files sent to the browser as they are. Never put secrets here |
-| `public/js/` | Page code, and the validation rules shared by the browser and the backend |
-| `api/` | The backend function that receives lookup requests |
-| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
+| `public/js/` | Page code and the validation rules |
+| `api/` | Only on `hosting-test`: the backend function that receives lookup requests |
+| `src/` | Only on `hosting-test`: backend code that talks to data.gov.in and uses the API key. Empty on `main` |
 | `scripts/` | Tools for running the application locally |
@@ -101,2 +105,2 @@ Act as a senior software engineer and technical collaborator.
 
-Folders are created when their phase starts. `docs/architecture.md` lists the planned files.
+`docs/architecture.md` lists the Production files in section 3, and the extra lookup files in section 5.
--- a/README.md
+++ b/README.md
@@ -92,3 +92,3 @@ cin-checker/
 
-The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
+There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in two tests the government data service answered only the first 10 of 25 numbers.
 
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -7,2 +7,3 @@
 | Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
+| Production | The core page only, at https://cin-checker-inky.vercel.app. The register lookup is an optional addition that was not released. See [What applies to Production](#what-applies-to-production) |
 
@@ -12,3 +13,3 @@ This document says **what** the application must do. It does not choose technolo
 
-**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.
+**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out. For the register lookup, both apply only if the lookup is released, because the assignment does not ask for one.
 
@@ -24,2 +25,24 @@ Checked against the original assignment on 29 December 2026. Section 18 maps eve
 
+### What applies to Production
+
+**Decided on 31 December 2026 [D]:** the core page is submitted without the register lookup. The lookup was built and tested on the `hosting-test` branch, but it could not complete long lists reliably ([architecture.md](architecture.md), section 5).
+
+Its rules stay in this document unchanged, as a record of what was approved. They do not apply to Production:
+
+| Section | Only for the lookup |
+|---|---|
+| 1 | VAL-2 |
+| 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |
+| 5.1 | Everything from the register |
+| 6 | Everything |
+| 7 | The last five states, and ST-1, ST-2, ST-3 and ST-5 |
+| 8 | The "found" columns, the "Not checked" wording, the name, the status, and every OUT rule except OUT-8 |
+| 9 | DATA-4 to DATA-8, and the label "From register" |
+| 10 | The lookup messages |
+| 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
+| 12 | REL-2, REL-4 to REL-8, and the note about capacity |
+| 14 | Sections 14.3 and 14.4, and the lookup part of any other test |
+
+**What this costs:** the assignment asks for a state and a year for each identifier. An LLPIN contains neither, so Production shows "Not available" for both and says why.
+
 ### Terms
@@ -50,6 +73,6 @@ A user pastes a list of CINs and LLPINs, one per line, and gets back what each o
 | Validate each identifier and decode what it means | **[A]** The core of the task |
-| Look up the register | **[D]** Our addition |
-| Show the entity's name and status | **[D]** Our addition, from the register |
+| Look up the register | **[D]** Our optional addition. Not in Production |
+| Show the entity's name and status | **[D]** Our optional addition, from the register. Not in Production |
 
-The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
+The assignment never asks for a lookup. We designed one because an LLPIN contains no state or year, although the assignment asks for both. It would also add the name and confirm whether a record exists.
 
@@ -59,3 +82,3 @@ The assignment never asks for a lookup. We add one because an LLPIN contains no
 
-The application answers two different questions and never mixes them:
+There are two different questions, and the application never mixes them. Production answers only the first. The second needs the optional lookup:
 
@@ -78,4 +101,4 @@ The application answers two different questions and never mixes them:
 - Validation that works without the data.gov.in API
-- Lookup of correctly formed identifiers in the register
 - Clear labels showing where each value came from
+- Optional, not in Production: lookup of correctly formed identifiers in the register
 
@@ -314,3 +337,3 @@ Source: [R 2.4].
 
-An LLPIN is only a reference number, so most details must come from the register:
+An LLPIN is only a reference number, so its other details can only come from the register. Production has no lookup. It follows the last column, and does not show a name or status:
 
@@ -337,2 +360,4 @@ Suggested corrections are shown to the user, never applied automatically.
 
+*Only for the optional lookup. Not in Production.*
+
 | ID | Level | Requirement | Source |
@@ -364,3 +389,3 @@ Suggested corrections are shown to the user, never applied automatically.
 
-Every identifier ends in exactly one state:
+Every identifier ends in exactly one state. Production has three: **Invalid format**, **Not supported** and a plain **Valid format**, which shows the decoded details. The last five states in this table need the optional lookup:
 
@@ -384,3 +409,3 @@ Every identifier ends in exactly one state:
 
-The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
+The assignment asks for details 1 to 7 [A]. The name and status are our additions [D], and need the optional lookup. Production shows details 1 to 7 as in the "not found or unavailable" columns, and no name or status.
 
@@ -481,2 +506,4 @@ The values shown in quotes, and the suggested corrections, always come from the
 
+*Only for the optional lookup. Not in Production.*
+
 | State | Message |
@@ -566,3 +593,3 @@ The values shown in quotes, and the suggested corrections, always come from the
 
-**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
+**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
 
@@ -645,2 +672,4 @@ The values shown in quotes, and the suggested corrections, always come from the
 
+*Only for the optional lookup. Not in Production.*
+
 Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
@@ -661,2 +690,4 @@ Expected results come from our tests on 29 December 2026. They may change when t
 
+*Only for the optional lookup. Not in Production.*
+
 | # | Situation | Expected result |
@@ -743,2 +774,4 @@ The assignment asks for the story of the project [A]: what you built, how the pa
 
+**What happened:** steps 1 and 2 are done, and the core page is in Production. Step 3 was built on `hosting-test`, but not released, so the core page is the final version.
+
 ### How the project is scored
@@ -818,3 +851,3 @@ The developer approved all 46 proposals on 29 December 2026, with the conditions
 
-1. Does the API work from a free host with servers in India? (REL-5)
+1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026:** yes, from Vercel's Mumbai servers. But in two tests it answered only 10 of 25 identifiers, then refused more.
 2. What exact attribution text does the open data licence require? (DATA-7)
@@ -825,3 +858,3 @@ The developer approved all 46 proposals on 29 December 2026, with the conditions
 
-None of these prevents us from meeting the assignment.
+For CINs, none of these prevents us from meeting the assignment. For LLPINs, Production cannot show a state or year (first row). Anything below about the register applies only to the optional lookup.
 
@@ -829,3 +862,3 @@ None of these prevents us from meeting the assignment.
 |---|---|---|
-| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
+| State and year for each identifier | An LLPIN contains neither [R 3] | Production shows "Not available" and says why. The lookup would get them from the register |
 | Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
@@ -833,3 +866,3 @@ None of these prevents us from meeting the assignment.
 | "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
-| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
+| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Production shows what the CIN says. With the lookup: register first, with a note |
 | Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
@@ -849,3 +882,3 @@ None of these prevents us from meeting the assignment.
 
-Every requirement in the original assignment:
+Every requirement in the original assignment. Tests T23 to T29, T47 and T48 need the optional lookup. For Production, T54 and the automated tests check the details decoded from the CIN:
```

</details>

<details>
<summary>Output of tool call 1166 · 00:35:51</summary>

````text
--- a/docs/architecture.md
+++ b/docs/architecture.md
@@ -4,4 +4,5 @@
 |---|---|
-| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
+| Status | **Approved** on 29 December 2026. Corrected on 31 December 2026: Production is the static page only, because the register lookup was not released |
 | Implements | [requirements.md](requirements.md) |
+| Production | https://cin-checker-inky.vercel.app, from the `main` branch |
 
@@ -9,21 +10,17 @@
 
-The application has two parts:
-
-1. **A web page** that validates and decodes identifiers inside the visitor's browser.
-2. **One small backend function** that looks up valid identifiers in the government register.
+**Production is a static website.** Vercel sends the files in `public/` to the visitor's browser, and the browser does everything else. There is no backend, no database and no API key. Nothing the visitor pastes is sent anywhere.
 
 ```
- Visitor's browser                         Our backend (Mumbai)         data.gov.in
-┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
-│ 1. Split text into lines     │          │                      │     │          │
-│ 2. Validate and decode       │          │ 4. Check input again │     │          │
-│    → show results at once    │          │ 5. Look up, at most  │     │          │
-│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
-│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
-│ 6. Add name, status and      │ ◄─────── │                      │     │          │
-│    LLP details to results    │          │                      │     │          │
-└──────────────────────────────┘          └──────────────────────┘     └──────────┘
+ Vercel                  Visitor's browser
+┌──────────────┐        ┌───────────────────────────────┐
+│ The files in │        │ 1. Split the text into lines  │
+│ public/      │ ─────► │ 2. Decide what each line is   │
+│              │        │ 3. Validate and decode it     │
+│              │        │ 4. Show the results           │
+└──────────────┘        └───────────────────────────────┘
 ```
 
-**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
+**The main idea:** every detail the assignment asks for about a CIN is written in the CIN itself, so the page needs no outside data. An LLPIN contains no state or year, so the page says "Not available" for those.
+
+**The register lookup is an experiment. It is not in Production.** It adds names, statuses and LLP details from a government register, and exists only on the `hosting-test` branch. Section 5 describes it and explains why it was not released.
 
@@ -34,6 +31,5 @@ The application has two parts:
 | Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
-| Backend | One JavaScript function on Node.js 24 | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
-| Validation rules | One shared JavaScript file | The page and backend use the **same** rules, so they cannot disagree |
+| Validation rules | Plain JavaScript files that never touch the page | Node can test them without a browser |
 | Tests | Node's built-in test runner | Nothing to install |
-| Hosting | Vercel, free plan, Mumbai region | See section 7 |
+| Hosting | Vercel, free plan | See section 7 |
 | Installed packages | **None** | Less to learn, update or break |
@@ -42,2 +38,4 @@ The application has two parts:
 
+The reasons about Express, caching and data.gov.in matter only for the experimental lookup.
+
 | Option | Why not |
@@ -58,11 +56,7 @@ cin_checker/
 │   └── js/
-│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
-│       ├── list.js         Checks a whole list and chooses what to look up
+│       ├── identifiers.js  Validation and decoding rules for one entry
+│       ├── list.js         Checks a whole list: lines, repeats and limits
 │       ├── codes.js        Known state and company type codes
-│       ├── results.js      Combines decoded and register details
+│       ├── results.js      Chooses the words to show: status, details, summary and filter
 │       └── app.js          Connects the page: reads input, shows results
-├── api/
-│   └── lookup.js           The backend function: checks the request, returns results
-├── src/
-│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
 ├── scripts/
@@ -70,8 +64,6 @@ cin_checker/
 ├── tests/                  Automated tests
-├── package.json            Project settings and commands. No dependencies
-└── vercel.json             Hosting region and time limit
+└── package.json            Project settings and commands. No dependencies
 ```
 
-- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
-- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
+- **Why the rules are in `public/`:** the browser can only load files from there. They contain no secrets.
 - **Easy to change:** codes, limits and messages are each kept in one place.
@@ -91,6 +83,4 @@ app.js ── all the text ──► list.js ── one line at a time ──►
 
-- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
+- **`list.js` makes no API calls.** It also prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. That list is for the experimental lookup. Production does not use it.
 - **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
-- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
-- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
 
@@ -98,5 +88,5 @@ The exact rules and result are in [requirements.md](requirements.md), section 3.
 
-## 4. Request flow: one example
+## 4. From input to result: one example
 
-A visitor pastes three lines:
+A visitor pastes three lines and presses **Check**:
 
@@ -109,11 +99,95 @@ L17110MH1973PLC01978
 1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
-2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
-3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
-4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
-5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
-6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
-7. **Reply.** It returns only the fields we need, never the key or registered addresses.
-8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
+2. **Decide what each line is.** `list.js` checks each entry with `checkIdentifier()` in `identifiers.js`, which uses the first rule that matches ([requirements.md](requirements.md), section 2). Lines 1 and 3 are treated as CINs, and line 2 as an LLPIN.
+3. **Validate and decode.** Lines 1 and 2 are valid. Line 1 is then decoded, as shown below. Line 3 is invalid, so nothing is decoded.
+4. **Show.** `results.js` chooses the words, and `app.js` puts them on the page as plain text.
 
-## 5. The backend request
+| Line | What the visitor sees |
+|---|---|
+| 1 | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
+| 2 | Valid format: LLP. Listing is "Not applicable to LLPs". State and year are "Not available", because an LLPIN does not contain them |
+| 3 | Invalid format: "A CIN has 21 characters. This one has 20." |
+
+Nothing is sent to a server. Checking still works if the internet connection is lost after the page has loaded.
+
+### How a CIN is decoded
+
+`checkCin()` in `identifiers.js` checks the length, the characters and, if the length is right, each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:
+
+| Positions | Line 1 | What the page does |
+|---|---|---|
+| 1 | `L` | Shows "Listed". `U` means "Unlisted" |
+| 2–6 | `17110` | Checks that the industry code is 5 digits. It is not decoded |
+| 7–8 | `MH` | Finds the state in `codes.js`: Maharashtra |
+| 9–12 | `1973` | Shows it as the year of incorporation |
+| 13–15 | `PLC` | Finds the company type in `codes.js`: Public limited company |
+| 16–21 | `019786` | Checks that the registration number is 6 digits. It is not decoded |
+
+- **Unknown codes:** the page says "Not known" and gives a warning. It never guesses. The CIN stays valid, because MCA's official definition does not list the allowed codes ([research.md](research.md), section 10.2).
+- **Unlikely years:** a year in the future or before 1850 also gives a warning, not an error.
+
+### How an LLPIN is decoded
+
+An LLPIN must be 3 letters, a hyphen and 4 digits, such as `AAA-0565`. It is only a reference number, so all it shows is that this is an LLP.
+
+## 5. Experimental register lookup (not in Production)
+
+This optional feature was built and tested, but not released. The assignment does not ask for a lookup ([requirements.md](requirements.md), section 1).
+
+- **What it adds:** the name and status of a company or LLP, and an LLP's state and year.
+- **Where it is:** only on the [`hosting-test`](https://github.com/pratham26-sr/cin-checker/tree/hosting-test) branch. `main` has none of the backend files below.
+- **Why it was not released:** on 30 December 2026 we tested it twice on a private Vercel address, each time with 25 identifiers. Both times data.gov.in answered 10 and refused the next one as too many requests (HTTP 429). Slowing down to 2 requests each second did not help, so long lists could not be completed reliably.
+
+The rest of this section is the design approved on 29 December 2026, before it was built. Some details changed during the work. The [copy of this file on `hosting-test`](https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md) has the later version.
+
+### The design
+
+With the lookup, the application has two parts: the web page, and **one small backend function** that looks up valid identifiers in the government register.
+
+```
+ Visitor's browser                         Our backend (Mumbai)         data.gov.in
+┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
+│ 1. Split text into lines     │          │                      │     │          │
+│ 2. Validate and decode       │          │ 4. Check input again │     │          │
+│    → show results at once    │          │ 5. Look up, at most  │     │          │
+│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
+│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
+│ 6. Add name, status and      │ ◄─────── │                      │     │          │
+│    LLP details to results    │          │                      │     │          │
+└──────────────────────────────┘          └──────────────────────┘     └──────────┘
+```
+
+**Why Production can leave it out:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
+
+| Part | Choice | Why |
+|---|---|---|
+| Backend | One JavaScript function on Node.js 24, in Vercel's Mumbai region | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
+| Validation rules | The same files as the page | The page and backend use the **same** rules, so they cannot disagree |
+
+It needs these extra files:
+
+```
+├── api/
+│   └── lookup.js           The backend function: checks the request, returns results
+├── src/
+│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
+└── vercel.json             Hosting region and time limit
+```
+
+- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
+- **How the backend gets the rules:** it can read the files in `public/` too.
+
+### The extra steps
+
+With the lookup, the example in section 4 goes on after the results are on screen. Lines 1 and 2 say "Checking the register…", and then:
+
+1. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
+2. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
+3. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
+4. **Reply.** It returns only the fields we need, never the key or registered addresses.
+5. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
+
+- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
+- **The backend does not rely on the page.** It still checks every identifier and applies the limit of 25 itself.
+
+### The backend request
 
@@ -139,3 +213,3 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 
-## 6. What can go wrong
+### What can go wrong with a lookup
 
@@ -150,3 +224,2 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 | Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
-| Someone pastes code | Shown as plain text, never run | `app.js` |
 
@@ -154,5 +227,19 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 
+## 6. What can go wrong
+
+| Problem | What happens | Where |
+|---|---|---|
+| The box is empty | A message asks for at least one CIN or LLPIN | `list.js` |
+| The text has more than 50,000 characters | Nothing is checked. A message gives the limit, and the text stays in the box | `list.js` |
+| One line is wrong | That line says what is wrong. The other lines still get results | `identifiers.js` |
+| A state or company type code is unknown | "Not known" and a warning. The page never guesses | `identifiers.js`, `results.js` |
+| Someone pastes code | Shown as plain text, never run | `app.js` |
+| Our own code fails unexpectedly | A plain message asks the visitor to try again. The text stays in the box | `app.js` |
+| JavaScript is turned off | A message asks the visitor to turn it on | `index.html` |
+
 ## 7. Hosting
 
-Checked in each provider's own documentation on 29 December 2026:
+**Production:** Vercel publishes the `main` branch at https://cin-checker-inky.vercel.app. It serves the files in `public/` as they are, with no build step, no backend and no API key.
+
+The comparison below also covers backend code and servers in India, because the lookup would need both. Checked in each provider's own documentation on 29 December 2026:
 
@@ -168,8 +255,8 @@ Checked in each provider's own documentation on 29 December 2026:
 
-- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
-- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
-- **Changing the API key needs a new deployment** to take effect [H10].
+- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`). *Only for the lookup.*
+- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window. *On 31 December 2026 it opened without signing in.*
+- **Changing the API key needs a new deployment** to take effect [H10]. *Only for the lookup.*
 - **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
 
-**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
+**Tested on 30 December 2026, only for the lookup:** data.gov.in accepts requests from Vercel's Mumbai servers, and Vercel includes the shared rules file in the backend function. The limit described in section 5 was found later that day.
 
@@ -177,9 +264,11 @@ Checked in each provider's own documentation on 29 December 2026:
 
-| Step | Result | Check before continuing |
-|---|---|---|
-| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
-| 2 | The page, on a laptop and a phone | It works with no backend |
-| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
-| 4 | Full register integration | Tests T23–T38 pass |
-| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
+The plan approved on 29 December 2026, and what happened by 31 December:
+
+| Step | Result | Check before continuing | What happened |
+|---|---|---|---|
+| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done. In Production |
+| 2 | The page, on a laptop and a phone | It works with no backend | Done. In Production. Not yet tried on a real phone |
+| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done. The lookup part ran on a private address, not in Production |
+| 4 | Full register integration | Tests T23–T38 pass | Built on `hosting-test`, but not released (section 5) |
+| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | The core page is the final version. The lookup tests do not apply to it |
 
@@ -187,3 +276,3 @@ Checked in each provider's own documentation on 29 December 2026:
 
-**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
+**The developer needs to provide:** a Vercel account and a public GitHub repository. Only the lookup also needs the API key, entered directly in Vercel's settings.
 
@@ -194,4 +283,4 @@ Checked in each provider's own documentation on 29 December 2026:
 | Validation rules | Automated, using the examples in the requirements |
-| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
-| Real lookups | A few, run by hand |
+| API failures (only for the lookup) | Automated, using **fake** API responses, so tests don't use the shared limit |
+| Real lookups (only for the lookup) | A few, run by hand |
 | Speed | 500 identifiers timed locally, separately from lookups |
````

</details>

### Claude · 31 December 2026, 00:35:59 IST

The documents are final. Before I write the "remaining inaccuracies" list, I'll check the three places I plan to name rather than rely on memory.

<details>
<summary>Tool call 1167 · Bash: Confirm the leftover inaccuracies before reporting them · 00:36:02</summary>

**command:**

````bash
cd /c/Users/PRATHAM/OneDrive/Desktop/cin_checker
export GIT_OPTIONAL_LOCKS=0
echo "=== hosting-test copies: how they describe the app"
git show hosting-test:docs/architecture.md | grep -nE "two parts|^\| Status|Production|not released|experiment" | cut -c1-200 | head -12
echo "--- CLAUDE.md there"
git show hosting-test:CLAUDE.md | grep -nE "Production|production|Register lookup|register integration|Hosting" | cut -c1-260 | head -12
echo
echo "=== research.md: what it recommends"
grep -nE "[Rr]ecommend|backend|serverless" docs/research.md | cut -c1-200 | head -20
echo
echo "=== requirements.md: older reasoning that later tests contradict, and T54"
grep -nE "blocked us once|^\| T54|below that single observation" docs/requirements.md | cut -c1-260
echo
echo "=== README tree against the folders on main"
sed -n '/^cin-checker\//,/^```/p' README.md | cut -c1-80
git ls-tree --name-only main
````

**description:** `Confirm the leftover inaccuracies before reporting them`

</details>

<details>
<summary>Output of tool call 1167 · 00:37:30</summary>

````text
=== hosting-test copies: how they describe the app
5:| Status | **Approved.** 29 December 2026. Updated on 30 December 2026 to match the register lookup as built |
10:The application has two parts:
--- CLAUDE.md there
43:- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
54:- **Hosting test:** done on 30 December 2026. Vercel's Mumbai servers can reach data.gov.in. `api/hosting-check.js` is temporary: report before removing it.
55:- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
67:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.

=== research.md: what it recommends
27:6. **Recommendation:** validate offline first, then look up the register through the data.gov.in API from a small backend. If the lookup fails, still show everything the CIN reveals.
113:The five digits are described as a National Industrial Classification (NIC) code [S5]. The assignment does not ask for industry, so we recommend checking only that it is five digits. The register 
156:### 4.2 data.gov.in API (recommended)
224:## 7. Recommended approach
226:**Validate offline first, then enrich from data.gov.in through a small backend.**
229:Browser  ->  our backend  ->  1. validate and decode (always works)
234:**Why a backend is needed:** the API needs a secret key. Anything in browser code can be read by anyone, so the key must stay on a server.
420:Many hosting services use US servers by default. The app could work on a laptop in India and then fail once deployed. Our backend should run in an **Indian region**, and this should be tested befo
440:**The recommended approach in section 7 still stands, on one condition:** the authenticated tests below must pass first.
458:| S22 | Mirror source code: [relay](https://github.com/shrinivas-sn/india-company-master-api/blob/HEAD/api/data-gov.js), [import script](https://github.com/shrinivas-sn/india-company-master-api/bl
595:2. **Year rule (section 5):** we proposed rejecting future years. The official register contains CINs such as `U99999DL9999PLC905030`. These are probably old placeholders, but MCA did record them.
622:### 11.15 Recommended next step

=== requirements.md: older reasoning that later tests contradict, and T54
234:- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
577:**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application to
725:| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |

=== README tree against the folders on main
cin-checker/
├── public/                 The website
│   ├── index.html          Page structure
│   ├── styles.css          Design
│   └── js/
│       ├── app.js          Connects the page to the code below
│       ├── list.js         Splits the text into lines, finds repeats, a
│       ├── identifiers.js  CIN and LLPIN rules
│       ├── codes.js        State and company type codes
│       └── results.js      Wording, summary and filter
├── scripts/
│   └── dev-server.js       Local development server
├── tests/                  Automated tests
├── docs/
│   ├── research.md         Where the rules come from, with sources
│   ├── requirements.md     What the app must do
│   └── architecture.md     Design decisions
├── CLAUDE.md               Project instructions for the AI assistant
└── package.json            Project settings and commands
```
.gitignore
CLAUDE.md
README.md
ai-chats
docs
package.json
public
scripts
src
tests
````

</details>

### Claude · 31 December 2026, 00:39:20 IST

Written for: FileSure's reviewers and other readers of your public repository.

All four files are corrected on `main`. Nothing is staged, committed or pushed.

Please check two changes in [docs/requirements.md](docs/requirements.md) in particular, because they alter wording you approved:
- **Section 17** now says openly that Production cannot show an LLP's state or year. Before, it said nothing prevents us from meeting the assignment.
- **Section 14** now accepts the MVP on the MUST tests that need no lookup.

## 1. Exact diffs (one line of context)

### `docs/architecture.md`

````diff
@@ -4,4 +4,5 @@
 |---|---|
-| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
+| Status | **Approved** on 29 December 2026. Corrected on 31 December 2026: Production is the static page only, because the register lookup was not released |
 | Implements | [requirements.md](requirements.md) |
+| Production | https://cin-checker-inky.vercel.app, from the `main` branch |
 
@@ -9,21 +10,17 @@
 
-The application has two parts:
-
-1. **A web page** that validates and decodes identifiers inside the visitor's browser.
-2. **One small backend function** that looks up valid identifiers in the government register.
+**Production is a static website.** Vercel sends the files in `public/` to the visitor's browser, and the browser does everything else. There is no backend, no database and no API key. Nothing the visitor pastes is sent anywhere.
 
 ```
- Visitor's browser                         Our backend (Mumbai)         data.gov.in
-┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
-│ 1. Split text into lines     │          │                      │     │          │
-│ 2. Validate and decode       │          │ 4. Check input again │     │          │
-│    → show results at once    │          │ 5. Look up, at most  │     │          │
-│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
-│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
-│ 6. Add name, status and      │ ◄─────── │                      │     │          │
-│    LLP details to results    │          │                      │     │          │
-└──────────────────────────────┘          └──────────────────────┘     └──────────┘
+ Vercel                  Visitor's browser
+┌──────────────┐        ┌───────────────────────────────┐
+│ The files in │        │ 1. Split the text into lines  │
+│ public/      │ ─────► │ 2. Decide what each line is   │
+│              │        │ 3. Validate and decode it     │
+│              │        │ 4. Show the results           │
+└──────────────┘        └───────────────────────────────┘
 ```
 
-**The main idea:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
+**The main idea:** every detail the assignment asks for about a CIN is written in the CIN itself, so the page needs no outside data. An LLPIN contains no state or year, so the page says "Not available" for those.
+
+**The register lookup is an experiment. It is not in Production.** It adds names, statuses and LLP details from a government register, and exists only on the `hosting-test` branch. Section 5 describes it and explains why it was not released.
 
@@ -34,6 +31,5 @@ The application has two parts:
 | Page | HTML, CSS and plain JavaScript | One page doesn't need a framework. The files run exactly as written, so they are easier to explain and change live |
-| Backend | One JavaScript function on Node.js 24 | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
-| Validation rules | One shared JavaScript file | The page and backend use the **same** rules, so they cannot disagree |
+| Validation rules | Plain JavaScript files that never touch the page | Node can test them without a browser |
 | Tests | Node's built-in test runner | Nothing to install |
-| Hosting | Vercel, free plan, Mumbai region | See section 7 |
+| Hosting | Vercel, free plan | See section 7 |
 | Installed packages | **None** | Less to learn, update or break |
@@ -42,2 +38,4 @@ The application has two parts:
 
+The reasons about Express, caching and data.gov.in matter only for the experimental lookup.
+
 | Option | Why not |
@@ -58,11 +56,7 @@ cin_checker/
 │   └── js/
-│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
-│       ├── list.js         Checks a whole list and chooses what to look up
+│       ├── identifiers.js  Validation and decoding rules for one entry
+│       ├── list.js         Checks a whole list: lines, repeats and limits
 │       ├── codes.js        Known state and company type codes
-│       ├── results.js      Combines decoded and register details
+│       ├── results.js      Chooses the words to show: status, details, summary and filter
 │       └── app.js          Connects the page: reads input, shows results
-├── api/
-│   └── lookup.js           The backend function: checks the request, returns results
-├── src/
-│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
 ├── scripts/
@@ -70,8 +64,6 @@ cin_checker/
 ├── tests/                  Automated tests
-├── package.json            Project settings and commands. No dependencies
-└── vercel.json             Hosting region and time limit
+└── package.json            Project settings and commands. No dependencies
 ```
 
-- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
-- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
+- **Why the rules are in `public/`:** the browser can only load files from there. They contain no secrets.
 - **Easy to change:** codes, limits and messages are each kept in one place.
@@ -91,6 +83,4 @@ app.js ── all the text ──► list.js ── one line at a time ──►
 
-- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
+- **`list.js` makes no API calls.** It also prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. That list is for the experimental lookup. Production does not use it.
 - **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
-- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
-- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
 
@@ -98,5 +88,5 @@ The exact rules and result are in [requirements.md](requirements.md), section 3.
 
-## 4. Request flow: one example
+## 4. From input to result: one example
 
-A visitor pastes three lines:
+A visitor pastes three lines and presses **Check**:
 
@@ -109,11 +99,95 @@ L17110MH1973PLC01978
 1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
-2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
-3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
-4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
-5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
-6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
-7. **Reply.** It returns only the fields we need, never the key or registered addresses.
-8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
+2. **Decide what each line is.** `list.js` checks each entry with `checkIdentifier()` in `identifiers.js`, which uses the first rule that matches ([requirements.md](requirements.md), section 2). Lines 1 and 3 are treated as CINs, and line 2 as an LLPIN.
+3. **Validate and decode.** Lines 1 and 2 are valid. Line 1 is then decoded, as shown below. Line 3 is invalid, so nothing is decoded.
+4. **Show.** `results.js` chooses the words, and `app.js` puts them on the page as plain text.
 
-## 5. The backend request
+| Line | What the visitor sees |
+|---|---|
+| 1 | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
+| 2 | Valid format: LLP. Listing is "Not applicable to LLPs". State and year are "Not available", because an LLPIN does not contain them |
+| 3 | Invalid format: "A CIN has 21 characters. This one has 20." |
+
+Nothing is sent to a server. Checking still works if the internet connection is lost after the page has loaded.
+
+### How a CIN is decoded
+
+`checkCin()` in `identifiers.js` checks the length, the characters and, if the length is right, each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:
+
+| Positions | Line 1 | What the page does |
+|---|---|---|
+| 1 | `L` | Shows "Listed". `U` means "Unlisted" |
+| 2–6 | `17110` | Checks that the industry code is 5 digits. It is not decoded |
+| 7–8 | `MH` | Finds the state in `codes.js`: Maharashtra |
+| 9–12 | `1973` | Shows it as the year of incorporation |
+| 13–15 | `PLC` | Finds the company type in `codes.js`: Public limited company |
+| 16–21 | `019786` | Checks that the registration number is 6 digits. It is not decoded |
+
+- **Unknown codes:** the page says "Not known" and gives a warning. It never guesses. The CIN stays valid, because MCA's official definition does not list the allowed codes ([research.md](research.md), section 10.2).
+- **Unlikely years:** a year in the future or before 1850 also gives a warning, not an error.
+
+### How an LLPIN is decoded
+
+An LLPIN must be 3 letters, a hyphen and 4 digits, such as `AAA-0565`. It is only a reference number, so all it shows is that this is an LLP.
+
+## 5. Experimental register lookup (not in Production)
+
+This optional feature was built and tested, but not released. The assignment does not ask for a lookup ([requirements.md](requirements.md), section 1).
+
+- **What it adds:** the name and status of a company or LLP, and an LLP's state and year.
+- **Where it is:** only on the [`hosting-test`](https://github.com/pratham26-sr/cin-checker/tree/hosting-test) branch. `main` has none of the backend files below.
+- **Why it was not released:** on 30 December 2026 we tested it twice on a private Vercel address, each time with 25 identifiers. Both times data.gov.in answered 10 and refused the next one as too many requests (HTTP 429). Slowing down to 2 requests each second did not help, so long lists could not be completed reliably.
+
+The rest of this section is the design approved on 29 December 2026, before it was built. Some details changed during the work. The [copy of this file on `hosting-test`](https://github.com/pratham26-sr/cin-checker/blob/hosting-test/docs/architecture.md) has the later version.
+
+### The design
+
+With the lookup, the application has two parts: the web page, and **one small backend function** that looks up valid identifiers in the government register.
+
+```
+ Visitor's browser                         Our backend (Mumbai)         data.gov.in
+┌──────────────────────────────┐          ┌──────────────────────┐     ┌──────────┐
+│ 1. Split text into lines     │          │                      │     │          │
+│ 2. Validate and decode       │          │ 4. Check input again │     │          │
+│    → show results at once    │          │ 5. Look up, at most  │     │          │
+│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
+│    different identifiers     │          │    (adds secret key) │ ◄── │   copy   │
+│ 6. Add name, status and      │ ◄─────── │                      │     │          │
+│    LLP details to results    │          │                      │     │          │
+└──────────────────────────────┘          └──────────────────────┘     └──────────┘
+```
+
+**Why Production can leave it out:** steps 1 and 2 need no backend. If everything on the right fails, every detail the assignment asks for about a CIN still works.
+
+| Part | Choice | Why |
+|---|---|---|
+| Backend | One JavaScript function on Node.js 24, in Vercel's Mumbai region | Same language as the page. A *serverless function* is code the host runs only when a request arrives, so there is no server to manage |
+| Validation rules | The same files as the page | The page and backend use the **same** rules, so they cannot disagree |
+
+It needs these extra files:
+
+```
+├── api/
+│   └── lookup.js           The backend function: checks the request, returns results
+├── src/
+│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
+└── vercel.json             Hosting region and time limit
+```
+
+- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
+- **How the backend gets the rules:** it can read the files in `public/` too.
+
+### The extra steps
+
+With the lookup, the example in section 4 goes on after the results are on screen. Lines 1 and 2 say "Checking the register…", and then:
+
+1. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
+2. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
+3. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
+4. **Reply.** It returns only the fields we need, never the key or registered addresses.
+5. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
+
+- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
+- **The backend does not rely on the page.** It still checks every identifier and applies the limit of 25 itself.
+
+### The backend request
 
@@ -139,3 +213,3 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 
-## 6. What can go wrong
+### What can go wrong with a lookup
 
@@ -150,3 +224,2 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 | Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
-| Someone pastes code | Shown as plain text, never run | `app.js` |
 
@@ -154,5 +227,19 @@ Our page sends at most 25, so it never causes `not_checked`. That outcome is for
 
+## 6. What can go wrong
+
+| Problem | What happens | Where |
+|---|---|---|
+| The box is empty | A message asks for at least one CIN or LLPIN | `list.js` |
+| The text has more than 50,000 characters | Nothing is checked. A message gives the limit, and the text stays in the box | `list.js` |
+| One line is wrong | That line says what is wrong. The other lines still get results | `identifiers.js` |
+| A state or company type code is unknown | "Not known" and a warning. The page never guesses | `identifiers.js`, `results.js` |
+| Someone pastes code | Shown as plain text, never run | `app.js` |
+| Our own code fails unexpectedly | A plain message asks the visitor to try again. The text stays in the box | `app.js` |
+| JavaScript is turned off | A message asks the visitor to turn it on | `index.html` |
+
 ## 7. Hosting
 
-Checked in each provider's own documentation on 29 December 2026:
+**Production:** Vercel publishes the `main` branch at https://cin-checker-inky.vercel.app. It serves the files in `public/` as they are, with no build step, no backend and no API key.
+
+The comparison below also covers backend code and servers in India, because the lookup would need both. Checked in each provider's own documentation on 29 December 2026:
 
@@ -168,8 +255,8 @@ Checked in each provider's own documentation on 29 December 2026:
 
-- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
-- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
-- **Changing the API key needs a new deployment** to take effect [H10].
+- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`). *Only for the lookup.*
+- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window. *On 31 December 2026 it opened without signing in.*
+- **Changing the API key needs a new deployment** to take effect [H10]. *Only for the lookup.*
 - **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
 
-**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
+**Tested on 30 December 2026, only for the lookup:** data.gov.in accepts requests from Vercel's Mumbai servers, and Vercel includes the shared rules file in the backend function. The limit described in section 5 was found later that day.
 
@@ -177,9 +264,11 @@ Checked in each provider's own documentation on 29 December 2026:
 
-| Step | Result | Check before continuing |
-|---|---|---|
-| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
-| 2 | The page, on a laptop and a phone | It works with no backend |
-| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
-| 4 | Full register integration | Tests T23–T38 pass |
-| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
+The plan approved on 29 December 2026, and what happened by 31 December:
+
+| Step | Result | Check before continuing | What happened |
+|---|---|---|---|
+| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done. In Production |
+| 2 | The page, on a laptop and a phone | It works with no backend | Done. In Production. Not yet tried on a real phone |
+| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done. The lookup part ran on a private address, not in Production |
+| 4 | Full register integration | Tests T23–T38 pass | Built on `hosting-test`, but not released (section 5) |
+| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | The core page is the final version. The lookup tests do not apply to it |
 
@@ -187,3 +276,3 @@ Checked in each provider's own documentation on 29 December 2026:
 
-**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
+**The developer needs to provide:** a Vercel account and a public GitHub repository. Only the lookup also needs the API key, entered directly in Vercel's settings.
 
@@ -194,4 +283,4 @@ Checked in each provider's own documentation on 29 December 2026:
 | Validation rules | Automated, using the examples in the requirements |
-| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
-| Real lookups | A few, run by hand |
+| API failures (only for the lookup) | Automated, using **fake** API responses, so tests don't use the shared limit |
+| Real lookups (only for the lookup) | A few, run by hand |
 | Speed | 500 identifiers timed locally, separately from lookups |
````

### `docs/requirements.md`

````diff
@@ -7,2 +7,3 @@
 | Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
+| Production | The core page only, at https://cin-checker-inky.vercel.app. The register lookup is an optional addition that was not released. See [What applies to Production](#what-applies-to-production) |
 
@@ -12,3 +13,3 @@ This document says **what** the application must do. It does not choose technolo
 
-**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out.
+**MUST** is required for the MVP. **SHOULD** is wanted, but can be dropped if time runs out. For the register lookup, both apply only if the lookup is released, because the assignment does not ask for one.
 
@@ -24,2 +25,24 @@ Checked against the original assignment on 29 December 2026. Section 18 maps eve
 
+### What applies to Production
+
+**Decided on 31 December 2026 [D]:** the core page is submitted without the register lookup. The lookup was built and tested on the `hosting-test` branch, but it could not complete long lists reliably ([architecture.md](architecture.md), section 5).
+
+Its rules stay in this document unchanged, as a record of what was approved. They do not apply to Production:
+
+| Section | Only for the lookup |
+|---|---|
+| 1 | VAL-2 |
+| 3 | IN-11, IN-15 and IN-16. LIST-7 to LIST-9 are built and tested, but the page does not use their result |
+| 5.1 | Everything from the register |
+| 6 | Everything |
+| 7 | The last five states, and ST-1, ST-2, ST-3 and ST-5 |
+| 8 | The "found" columns, the "Not checked" wording, the name, the status, and every OUT rule except OUT-8 |
+| 9 | DATA-4 to DATA-8, and the label "From register" |
+| 10 | The lookup messages |
+| 11 | SEC-1 to SEC-3, SEC-5 and SEC-7 |
+| 12 | REL-2, REL-4 to REL-8, and the note about capacity |
+| 14 | Sections 14.3 and 14.4, and the lookup part of any other test |
+
+**What this costs:** the assignment asks for a state and a year for each identifier. An LLPIN contains neither, so Production shows "Not available" for both and says why.
+
 ### Terms
@@ -50,6 +73,6 @@ A user pastes a list of CINs and LLPINs, one per line, and gets back what each o
 | Validate each identifier and decode what it means | **[A]** The core of the task |
-| Look up the register | **[D]** Our addition |
-| Show the entity's name and status | **[D]** Our addition, from the register |
+| Look up the register | **[D]** Our optional addition. Not in Production |
+| Show the entity's name and status | **[D]** Our optional addition, from the register. Not in Production |
 
-The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
+The assignment never asks for a lookup. We designed one because an LLPIN contains no state or year, although the assignment asks for both. It would also add the name and confirm whether a record exists.
 
@@ -59,3 +82,3 @@ The assignment never asks for a lookup. We add one because an LLPIN contains no
 
-The application answers two different questions and never mixes them:
+There are two different questions, and the application never mixes them. Production answers only the first. The second needs the optional lookup:
 
@@ -78,4 +101,4 @@ The application answers two different questions and never mixes them:
 - Validation that works without the data.gov.in API
-- Lookup of correctly formed identifiers in the register
 - Clear labels showing where each value came from
+- Optional, not in Production: lookup of correctly formed identifiers in the register
 
@@ -314,3 +337,3 @@ Source: [R 2.4].
 
-An LLPIN is only a reference number, so most details must come from the register:
+An LLPIN is only a reference number, so its other details can only come from the register. Production has no lookup. It follows the last column, and does not show a name or status:
 
@@ -337,2 +360,4 @@ Suggested corrections are shown to the user, never applied automatically.
 
+*Only for the optional lookup. Not in Production.*
+
 | ID | Level | Requirement | Source |
@@ -364,3 +389,3 @@ Suggested corrections are shown to the user, never applied automatically.
 
-Every identifier ends in exactly one state:
+Every identifier ends in exactly one state. Production has three: **Invalid format**, **Not supported** and a plain **Valid format**, which shows the decoded details. The last five states in this table need the optional lookup:
 
@@ -384,3 +409,3 @@ Every identifier ends in exactly one state:
 
-The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
+The assignment asks for details 1 to 7 [A]. The name and status are our additions [D], and need the optional lookup. Production shows details 1 to 7 as in the "not found or unavailable" columns, and no name or status.
 
@@ -481,2 +506,4 @@ The values shown in quotes, and the suggested corrections, always come from the
 
+*Only for the optional lookup. Not in Production.*
+
 | State | Message |
@@ -566,3 +593,3 @@ The values shown in quotes, and the suggested corrections, always come from the
 
-**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
+**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
 
@@ -645,2 +672,4 @@ The values shown in quotes, and the suggested corrections, always come from the
 
+*Only for the optional lookup. Not in Production.*
+
 Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
@@ -661,2 +690,4 @@ Expected results come from our tests on 29 December 2026. They may change when t
 
+*Only for the optional lookup. Not in Production.*
+
 | # | Situation | Expected result |
@@ -743,2 +774,4 @@ The assignment asks for the story of the project [A]: what you built, how the pa
 
+**What happened:** steps 1 and 2 are done, and the core page is in Production. Step 3 was built on `hosting-test`, but not released, so the core page is the final version.
+
 ### How the project is scored
@@ -818,3 +851,3 @@ The developer approved all 46 proposals on 29 December 2026, with the conditions
 
-1. Does the API work from a free host with servers in India? (REL-5)
+1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026:** yes, from Vercel's Mumbai servers. But in two tests it answered only 10 of 25 identifiers, then refused more.
 2. What exact attribution text does the open data licence require? (DATA-7)
@@ -825,3 +858,3 @@ The developer approved all 46 proposals on 29 December 2026, with the conditions
 
-None of these prevents us from meeting the assignment.
+For CINs, none of these prevents us from meeting the assignment. For LLPINs, Production cannot show a state or year (first row). Anything below about the register applies only to the optional lookup.
 
@@ -829,3 +862,3 @@ None of these prevents us from meeting the assignment.
 |---|---|---|
-| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
+| State and year for each identifier | An LLPIN contains neither [R 3] | Production shows "Not available" and says why. The lookup would get them from the register |
 | Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
@@ -833,3 +866,3 @@ None of these prevents us from meeting the assignment.
 | "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
-| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
+| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Production shows what the CIN says. With the lookup: register first, with a note |
 | Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
@@ -849,3 +882,3 @@ None of these prevents us from meeting the assignment.
 
-Every requirement in the original assignment:
+Every requirement in the original assignment. Tests T23 to T29, T47 and T48 need the optional lookup. For Production, T54 and the automated tests check the details decoded from the CIN:
````

### `CLAUDE.md`

````diff
@@ -21,2 +21,4 @@ The page must handle empty, wrong and very long input, and be clear on first use
 
+These exist only on the `hosting-test` branch. They are not in Production.
+
 - Looking up identifiers in the data.gov.in register
@@ -40,5 +42,6 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
 
+- **Production:** public at https://cin-checker-inky.vercel.app. Vercel deploys it from `main`. It is a static page, with no backend and no API key. On 31 December 2026 the developer decided to submit it without the register lookup.
 - **Research:** complete (29 December 2026). See `docs/research.md`; where its sections disagree, the latest one is correct.
 - **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
-- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
+- **Build order:** core page (done), then an early hosting test with a real lookup (done on 30 December 2026), then register integration (built, but not released). The core page is the final version.
 - **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
@@ -48,4 +51,4 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
-  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
-- **Core page:** complete, and runs only on the developer's computer so far. It checks format only and never claims that a company or LLP is registered.
+  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It also chooses up to 25 identifiers to look up, but sends no requests, and Production does not use that list. Use it for the full text a user submits.
+- **Core page:** complete, and in Production. It checks format only and never claims that a company or LLP is registered.
   - `public/js/results.js` turns entries into the words to show: status, details, summary, filter, groups of 100, and codes for invisible characters. It never touches the page.
@@ -55,4 +58,5 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
 - **Tests:** run `npm test`. There are no dependencies to install. On 29 December 2026 there were 224 tests: 223 passed and 1 was skipped, because Windows did not allow a link to a single file.
-- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026. A permanent browser test suite waits until after the hosting test.
-- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Hosting and register lookups have not been started, so there are no names or statuses, and LLPs show no state or year. Get approval before starting either.
+- **Browser checks:** done in Chrome with temporary scripts that are not in the repository, so `npm test` does not cover `app.js` or the design. All passed on 29 December 2026, as did new checks of the live page on 31 December 2026. There is no permanent browser test suite.
+- **Register lookup:** an optional experiment, only on the `hosting-test` branch. It is not in Production, so the page shows no names or statuses, and no state or year for LLPs. It was not released because data.gov.in answered only 10 of 25 identifiers in each of two tests on 30 December 2026, then refused more (HTTP 429). Do not merge or release it without the developer's approval.
+- **Not tested:** Safari, Firefox, real phones and screen readers.
 
@@ -95,5 +99,5 @@ Act as a senior software engineer and technical collaborator.
 | `public/` | Files sent to the browser as they are. Never put secrets here |
-| `public/js/` | Page code, and the validation rules shared by the browser and the backend |
-| `api/` | The backend function that receives lookup requests |
-| `src/` | Backend-only code that talks to data.gov.in and uses the API key |
+| `public/js/` | Page code and the validation rules |
+| `api/` | Only on `hosting-test`: the backend function that receives lookup requests |
+| `src/` | Only on `hosting-test`: backend code that talks to data.gov.in and uses the API key. Empty on `main` |
 | `scripts/` | Tools for running the application locally |
@@ -101,2 +105,2 @@ Act as a senior software engineer and technical collaborator.
 
-Folders are created when their phase starts. `docs/architecture.md` lists the planned files.
+`docs/architecture.md` lists the Production files in section 3, and the extra lookup files in section 5.
````

### `README.md`

````diff
@@ -92,3 +92,3 @@ cin-checker/
 
-The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
+There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in two tests the government data service answered only the first 10 of 25 numbers.
 
````

## 2. Why each correction was needed

**`docs/architecture.md`**
- **Sections 1–3** described an app with a backend and listed files that are not on `main`. They now describe the static page and its real files.
- **Section 4** now ends when the results appear. It also explains how a CIN is decoded, position by position, and why an LLPIN only shows "LLP".
- **Section 5** now holds everything about the lookup: the original diagram, steps, request format and failure table. It also says where the lookup is and why it was not released.
- **Sections 6–9** now cover Production's own failure cases, the real hosting setup and what happened at each build step.

**`docs/requirements.md`**
- A new part, "What applies to Production", records your decision and lists which rules are only for the lookup.
- MUST and SHOULD rules about the lookup now apply only if it is released.
- Short labels mark the lookup-only sections, and dated notes record what happened.

**`CLAUDE.md`**
- It said the page ran only on your computer and hosting had not started. It now gives the public address.
- It says the lookup exists only on `hosting-test` and must not be merged or released without your approval.

**`README.md`**
- Line 93 called the lookup "planned". It now says it is optional, not part of the app, and why.

## 3. Production and code are untouched

- **Code:** `public/`, `scripts/`, `tests/`, `src/`, `package.json` and `.gitignore` match the last commit.
- **Live site:** all 7 files are identical to `main`. I changed nothing on Vercel and merged nothing.
- **Tests:** the result is the same as before: 224 tests, 223 passed, 1 skipped.
- **Approved rules:** all 287 rule, test and approved-proposal lines in the requirements are word for word the same, so no limit changed.
- **Private files:** the chat export, the export script and `.env` are unchanged.
- **Accuracy:** I ran the three example lines through the real code, and the results match the document. I checked tables and links with a script, not by viewing the pages on GitHub.

## 4. Git status

```
Branch: main (be87d0a, same as GitHub)
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

## 5. Remaining inaccuracies

None of these affects the app:

1. **Code comments:** [identifiers.js:1](public/js/identifiers.js#L1) says the rules are shared with "the backend", and [list.js:3](public/js/list.js#L3) mentions choosing lookups. I left both because you ruled out code changes.
2. **Limit of 25:** [requirements.md:234](docs/requirements.md#L234) and [line 577](docs/requirements.md#L577) give the original reasoning, which our two tests disproved. I kept it as a record of your approved limit.
3. **Test T54:** [requirements.md:725](docs/requirements.md#L725) expects name and status to show "Not available". Production does not show those two rows at all.
4. **`docs/research.md`:** it still recommends a lookup through a backend. It is a dated record from 29 December.
5. **`hosting-test` documents:** that public branch still describes the lookup as part of the app, and its `CLAUDE.md` says it has not run on Vercel yet.
6. **README file tree:** it leaves out `ai-chats/`, which should be added when the chats are committed, and the empty `src/`.

If you approve, I would commit only these four files. Pushing `main` would make Vercel redeploy the same page, because none of these files is in `public/`.

I'm stopping here for your approval.

## User message 83 · 31 December 2026, 00:42:09 IST



<pasted_content id="54b1">
Make **only the wording correction in Section 14 of `docs/requirements.md`** described below.

Replace the current sentence:

> The MVP is accepted when every MUST test passes. Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.

With:

> **The Production MVP is considered complete for submission when every MUST test that can be satisfied without an external register lookup passes.** This is the developer's documented scope decision, not a claim that every detail in the original assignment is available. In particular, Production cannot provide an LLP's state or year because an LLPIN does not encode them and the optional register lookup was not released. Tests marked "Simulated" use a fake API response, so they are repeatable and do not use the shared key.

### Strict restrictions
- Modify only `docs/requirements.md`.
- Do not change any other wording, formatting, files, tests, or code.
- Do not stage, commit, push, merge, deploy, or change Production.
- Preserve all untracked files, including `ai-chats/claude-code/` and `scripts/export_claude_chats.py`.

### Before editing
Verify that you are on `main` and that the four documentation files have the previously reviewed changes. If the branch or files differ, stop and report instead of guessing.

### After editing
1. Show the exact diff for this one change.
2. Confirm that no other tracked file changed.
3. Show `git status` and confirm nothing is staged.
4. Confirm Production and Vercel were not touched.
5. Stop and wait for approval. Do not commit or push.
</pasted_content id="54b1">


### Claude · 31 December 2026, 00:42:23 IST

I'll start with the checks you asked for. To compare against exactly what you reviewed, I'll match the current files with the diffs recorded in this conversation, not just look for the same file names.

<details>
<summary>Tool call 1168 · Bash: Check the branch and that the four files are exactly as reviewed · 00:42:32</summary>

**command:**

```bash
cd /c/Users/PRATHAM/OneDrive/Desktop/cin_checker
export GIT_OPTIONAL_LOCKS=0
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/docsfix"
echo "branch: $(git branch --show-current)   HEAD: $(git rev-parse --short HEAD)"
echo "--- status"; git status --short
echo "--- staged files: $(git diff --cached --name-only | wc -l)"
echo "--- size of changes (reviewed: CLAUDE 22, README 2, architecture 209, requirements 63; 211 added, 85 removed)"
git diff --stat
git diff -U1 -- docs/requirements.md CLAUDE.md README.md | grep -vE '^(index|diff) ' > "$S/now-three.txt"
git diff -U1 -- docs/architecture.md | grep -vE '^(index|diff) ' > "$S/now-arch.txt"
cat > "$S/same-as-reviewed.mjs" <<'EOF'
// Finds the diffs shown to the developer earlier in this conversation and compares them
// with the diffs of the files as they are now. Prints only yes or no.
import { createReadStream, readFileSync, readdirSync } from "node:fs";
import { createInterface } from "node:readline";
const [dir, scratch] = process.argv.slice(2);
const clean = (t) => t.replace(/\r/g, "").split("\n").map((l) => l.trimEnd()).join("\n").trim();
const three = clean(readFileSync(`${scratch}/now-three.txt`, "utf8"));
const arch = clean(readFileSync(`${scratch}/now-arch.txt`, "utf8"));
const MARK = "--- diff of three files, 1 line of context\n";
let sawThree = null, sawArch = null;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".jsonl"))) {
  for await (const line of createInterface({ input: createReadStream(`${dir}/${file}`) })) {
    if (!line.includes("tool_result") || !line.includes("docs/architecture.md") && !line.includes("1 line of context")) continue;
    let data; try { data = JSON.parse(line); } catch { continue; }
    const content = data.message?.content;
    if (!Array.isArray(content)) continue;
    for (const part of content.filter((p) => p.type === "tool_result")) {
      const text = typeof part.content === "string" ? part.content : (part.content ?? []).map((c) => c.text ?? "").join("");
      const plain = text.replace(/\r/g, "");
      if (plain.includes(MARK) && plain.includes("ALL CHECKS PASSED")) sawThree = clean(plain.slice(plain.indexOf(MARK) + MARK.length));
      if (plain.startsWith("--- a/docs/architecture.md\n+++ b/docs/architecture.md\n@@ -4,4 +4,5 @@")) sawArch = clean(plain);
    }
  }
}
console.log("found the reviewed diffs in the conversation:", sawThree !== null && sawArch !== null);
console.log("CLAUDE.md, README.md and requirements.md are exactly as reviewed:", sawThree === three);
console.log("architecture.md is exactly as reviewed:", sawArch === arch);
EOF
echo "--- compared with the diffs you reviewed"
node "$S/same-as-reviewed.mjs" "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker" "$S"
echo "--- the sentence to replace"
grep -n "The MVP is accepted when every MUST test passes" docs/requirements.md
echo "--- untracked and private files against their fingerprints"
sha256sum -c "$S/untracked-before.sha" 2>&1
```

**description:** `Check the branch and that the four files are exactly as reviewed`

</details>

<details>
<summary>Output of tool call 1168 · 00:42:43</summary>

```text
branch: main   HEAD: be87d0a
--- status
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
--- staged files: 0
--- size of changes (reviewed: CLAUDE 22, README 2, architecture 209, requirements 63; 211 added, 85 removed)
 CLAUDE.md            |  22 +++---
 README.md            |   2 +-
 docs/architecture.md | 209 ++++++++++++++++++++++++++++++++++++---------------
 docs/requirements.md |  63 ++++++++++++----
 4 files changed, 211 insertions(+), 85 deletions(-)
--- compared with the diffs you reviewed
found the reviewed diffs in the conversation: true
CLAUDE.md, README.md and requirements.md are exactly as reviewed: true
architecture.md is exactly as reviewed: true
--- the sentence to replace
594:**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
--- untracked and private files against their fingerprints
ai-chats/.gitkeep: OK
ai-chats/claude-code/cin-checker-full-chat.md: OK
scripts/export_claude_chats.py: OK
.env: OK
```

</details>

### Claude · 31 December 2026, 00:42:46 IST

You're on `main`, and all four files are exactly as you reviewed them. I'll save a copy outside the project, so the diff can show this one change alone, and then make the edit.

<details>
<summary>Tool call 1169 · Bash: Copy the reviewed files outside the project and fingerprint all tracked files · 00:42:49</summary>

**command:**

```bash
S="/c/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/docsfix"
cd /c/Users/PRATHAM/OneDrive/Desktop/cin_checker
mkdir -p "$S/reviewed/docs" && cp -p CLAUDE.md README.md "$S/reviewed/" && cp -p docs/architecture.md docs/requirements.md "$S/reviewed/docs/"
# Fingerprints of every tracked file, to prove afterwards that only one changed
GIT_OPTIONAL_LOCKS=0 git ls-files -z | xargs -0 sha256sum > "$S/tracked-before-section14.sha"
wc -l < "$S/tracked-before-section14.sha"
for f in CLAUDE.md README.md docs/architecture.md docs/requirements.md; do cmp "$f" "$S/reviewed/$f" && echo "copied $f"; done
```

**description:** `Copy the reviewed files outside the project and fingerprint all tracked files`

</details>

<details>
<summary>Tool call 1170 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:42:49</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `590`

**limit:** `8`

</details>

<details>
<summary>Output of tool call 1169 · 00:42:52</summary>

```text
24
copied CLAUDE.md
copied README.md
copied docs/architecture.md
copied docs/requirements.md
```

</details>

<details>
<summary>Output of tool call 1170 · 00:42:52</summary>

```text
590	- Caching, until the core application works
591	
592	## 14. Acceptance criteria and test scenarios
593	
594	**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
595	
596	### 14.1 Input
597	
```

</details>

<details>
<summary>Tool call 1171 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 00:42:56</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
```

**new_string:**

```text
**The Production MVP is considered complete for submission when every MUST test that can be satisfied without an external register lookup passes.** This is the developer's documented scope decision, not a claim that every detail in the original assignment is available. In particular, Production cannot provide an LLP's state or year because an LLPIN does not encode them and the optional register lookup was not released. Tests marked "Simulated" use a fake API response, so they are repeatable and do not use the shared key.
```

</details>

<details>
<summary>Output of tool call 1171 · 00:43:05</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.
```

</details>

<details>
<summary>Tool call 1172 · Bash: Show the single change and confirm nothing else moved · 00:43:14</summary>

**command:**

```bash
S="/c/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/docsfix"
cd /c/Users/PRATHAM/OneDrive/Desktop/cin_checker
export GIT_OPTIONAL_LOCKS=0
echo "=== 1. exact diff of this one change (reviewed copy against the file now)"
git diff --no-index -U2 -- "$S/reviewed/docs/requirements.md" docs/requirements.md | grep -vE '^(index|diff|warning) ' | tr -d '\r'
echo
echo "=== the new paragraph matches the requested text exactly"
node -e '
const text = require("fs").readFileSync("docs/requirements.md", "utf8");
const wanted = "**The Production MVP is considered complete for submission when every MUST test that can be satisfied without an external register lookup passes.** This is the developer\u0027s documented scope decision, not a claim that every detail in the original assignment is available. In particular, Production cannot provide an LLP\u0027s state or year because an LLPIN does not encode them and the optional register lookup was not released. Tests marked \"Simulated\" use a fake API response, so they are repeatable and do not use the shared key.";
const lines = text.split(/\r?\n/);
console.log("lines equal to it:", lines.filter((l) => l === wanted).length, " at line", lines.indexOf(wanted) + 1);
console.log("old sentence still present:", text.includes("The MVP is accepted when every MUST test passes"));
console.log("every line still ends the same way (CRLF):", (text.match(/\r\n/g) || []).length === (text.match(/\n/g) || []).length);'
echo
echo "=== 2. tracked files that differ from just before this edit"
sha256sum -c "$S/tracked-before-section14.sha" 2>/dev/null | grep -v ': OK$'
echo "unchanged: $(sha256sum -c "$S/tracked-before-section14.sha" 2>/dev/null | grep -c ': OK$') of 24"
echo "code, tests, settings and research against the last commit:"; git diff --quiet HEAD -- public scripts tests src ai-chats package.json .gitignore docs/research.md && echo "no differences"
echo
echo "=== 3. git status"
git status
echo "staged files: $(git diff --cached --name-only | wc -l)"
echo "HEAD: $(git rev-parse --short HEAD)"
echo
echo "=== untracked and private files"
sha256sum -c "$S/untracked-before.sha" 2>&1
echo
echo "=== 4. GitHub and the live site (read only)"
git ls-remote origin main hosting-test | cut -c1-7,41-
for f in index.html styles.css js/app.js js/codes.js js/identifiers.js js/list.js js/results.js; do
  a=$(curl -s "https://cin-checker-inky.vercel.app/$f" | tr -d '\r' | sha256sum | cut -c1-16)
  b=$(git show "HEAD:public/$f" | tr -d '\r' | sha256sum | cut -c1-16)
  [ "$a" = "$b" ] && echo "same as main: $f" || echo "DIFFERENT: $f"
done
```

**description:** `Show the single change and confirm nothing else moved`

</details>

<details>
<summary>Output of tool call 1172 · 00:43:32</summary>

```text
=== 1. exact diff of this one change (reviewed copy against the file now)
--- a/C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/docsfix/reviewed/docs/requirements.md
+++ b/docs/requirements.md
@@ -592,5 +592,5 @@ The values shown in quotes, and the suggested corrections, always come from the
 ## 14. Acceptance criteria and test scenarios
 
-**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
+**The Production MVP is considered complete for submission when every MUST test that can be satisfied without an external register lookup passes.** This is the developer's documented scope decision, not a claim that every detail in the original assignment is available. In particular, Production cannot provide an LLP's state or year because an LLPIN does not encode them and the optional register lookup was not released. Tests marked "Simulated" use a fake API response, so they are repeatable and do not use the shared key.
 
 ### 14.1 Input

=== the new paragraph matches the requested text exactly
lines equal to it: 1  at line 594
old sentence still present: false
every line still ends the same way (CRLF): true

=== 2. tracked files that differ from just before this edit
docs/requirements.md: FAILED
unchanged: 23 of 24
code, tests, settings and research against the last commit:
no differences

=== 3. git status
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   CLAUDE.md
	modified:   README.md
	modified:   docs/architecture.md
	modified:   docs/requirements.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	ai-chats/claude-code/
	scripts/export_claude_chats.py

no changes added to commit (use "git add" and/or "git commit -a")
staged files: 0
HEAD: be87d0a

=== untracked and private files
ai-chats/.gitkeep: OK
ai-chats/claude-code/cin-checker-full-chat.md: OK
scripts/export_claude_chats.py: OK
.env: OK

=== 4. GitHub and the live site (read only)
a3d0a1a	refs/heads/hosting-test
be87d0a	refs/heads/main
same as main: index.html
same as main: styles.css
same as main: js/app.js
same as main: js/codes.js
same as main: js/identifiers.js
same as main: js/list.js
same as main: js/results.js
```

</details>

### Claude · 31 December 2026, 00:43:49 IST

Written for: FileSure's reviewers and other readers of your public repository.

The Section 14 wording is replaced with exactly the text you gave. Before editing, I confirmed that you were on `main` and that all four files matched the diffs you reviewed.

## 1. Exact diff for this change

This compares `docs/requirements.md` with the version you reviewed:

```diff
@@ -592,5 +592,5 @@
 ## 14. Acceptance criteria and test scenarios
 
-**The MVP is accepted when every MUST test passes.** Since the decision of 31 December 2026, that means every MUST test that needs no lookup. Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
+**The Production MVP is considered complete for submission when every MUST test that can be satisfied without an external register lookup passes.** This is the developer's documented scope decision, not a claim that every detail in the original assignment is available. In particular, Production cannot provide an LLP's state or year because an LLPIN does not encode them and the optional register lookup was not released. Tests marked "Simulated" use a fake API response, so they are repeatable and do not use the shared key.
 
 ### 14.1 Input
```

## 2. No other tracked file changed

Of the 24 tracked files, only `docs/requirements.md` differs from just before this edit, and only on line 594.

## 3. Git status

```
On branch main (be87d0a)
Changes not staged for commit:
	modified:   CLAUDE.md
	modified:   README.md
	modified:   docs/architecture.md
	modified:   docs/requirements.md

Untracked files:
	ai-chats/claude-code/
	scripts/export_claude_chats.py

no changes added to commit
```

Nothing is staged. The other three files are listed because of the earlier changes you reviewed, which are not committed yet. Both untracked items are unchanged.

## 4. Production and Vercel were not touched

`main` on GitHub is still at `be87d0a`, and all 7 live files are identical to it. I did not commit, push, merge or deploy anything.

## Tests still open under this wording

As far as I know, these tests need no lookup but have not passed yet:
- **T46:** the page on a real phone, using mobile data
- **T50 and T51:** the AI chats on GitHub, complete and in Markdown
- **T52:** the video
- **T55:** someone who has never seen the page uses it without help

I'm stopping here for your approval.
