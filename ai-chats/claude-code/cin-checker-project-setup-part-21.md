# CIN Checker project setup, part 21

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 31 December 2026, 00:09:09 IST to 31 December 2026, 00:19:26 IST |
| Contains | 1 user messages, 5 replies, 23 tool calls |

[All conversations](../README.md) · [Part 20](cin-checker-project-setup-part-20.md) · [Part 22](cin-checker-project-setup-part-22.md)

---

## User message 81 · 31 December 2026, 00:09:09 IST



<pasted_content id="54b1">
We have made the final decision for the FileSure assignment:

**Submit the stable CIN/LLPIN format validator and decoder without the experimental live register lookup.**

The original assignment brief does not require a government register lookup.

### Current state
- Production branch: `main` at `be87d0a`.
- Experimental lookup: `hosting-test` at `a3d0a1a`.
- The Preview lookup test failed because data.gov.in returned HTTP 429.
- We will not merge or release the experimental lookup.

### Your task: Final Production-readiness audit

Inspect the current `main` branch and verify:

1. Production functionality satisfies the original FileSure assignment requirements.
2. CIN and LLPIN validation and decoding work correctly.
3. Invalid identifiers receive clear explanations.
4. Input limits and edge cases are handled safely.
5. The application is publicly accessible and responsive.
6. README instructions and repository documentation accurately describe the Production version.
7. No experimental register lookup code or API-key dependency is required by Production.
8. No secrets or API keys are exposed in tracked files or Git history.

### Important
- Do not modify application code.
- Do not merge `hosting-test`.
- Do not cherry-pick commits.
- Do not deploy or change Vercel settings.
- Do not push or commit.
- Do not delete experimental lookup code.
- Do not modify AI conversation exports.
- Do not make cosmetic changes or add features.

### Report
Give me:
1. A checklist of mandatory assignment requirements and whether Production satisfies each.
2. Any genuine defects or submission blockers.
3. Any documentation inaccuracies.
4. The final Git status and branch/commit information.
5. A clear verdict: READY FOR SUBMISSION or NOT READY FOR SUBMISSION.

If the original assignment brief is unavailable, use the requirements we previously documented and clearly state that limitation.

Stop after the audit. Do not make changes.
</pasted_content id="54b1">


### Claude · 31 December 2026, 00:10:02 IST

This audit is read-only. I'll stay on `hosting-test` and work from an exact copy of `main` in my temporary folder, so nothing in your project changes. First I'll look at what is on `main`, the brief, and how the two branches differ.

<details>
<summary>Tool call 1059 · Bash: Record the starting state, copy main to the temporary folder and re-read the brief · 00:10:06</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; date "+%d %b %Y %H:%M:%S"
mkdir -p "$S/audit/main" "$S/audit/out"; { git ls-files; git ls-files --others --exclude-standard; } | sort | xargs -d '\n' sha256sum > "$S/audit/before.sha"; { sha256sum .env; find .git -maxdepth 1 -type f -print0 | xargs -0 sha256sum; find .git/refs .git/logs -type f -print0 | xargs -0 sha256sum; } > "$S/audit/private-before.sha"
echo "=== state"; git status --short --branch; for r in HEAD main origin/main origin/hosting-test; do echo "$r $(git rev-parse --short $r)"; done; git ls-remote origin | cut -c1-7,41-
echo "=== exact copy of main in the temporary folder"; git archive main | tar -x -C "$S/audit/main"; (cd "$S/audit/main" && find . -type f | sort | xargs wc -c)
echo "=== differences main..hosting-test"; git diff --stat main hosting-test
echo "=== commits on main"; git log --format='%h %ad %an | %s' --date=format:'%d %b %H:%M' main
echo "=== the brief"; cat "$S/final/brief.txt"
```

**description:** `Record the starting state, copy main to the temporary folder and re-read the brief`

</details>

<details>
<summary>Tool call 1060 · Bash: Check whether hosting-test contains fixes that Production lacks · 00:10:07</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo "=== code in the shared files that differs between main and hosting-test: are there fixes that main lacks?"; git diff main hosting-test -- public/index.html public/styles.css public/js/codes.js public/js/identifiers.js public/js/list.js public/js/results.js public/js/app.js scripts/ package.json .gitignore .env.example vercel.json | cut -c1-240
```

**description:** `Check whether hosting-test contains fixes that Production lacks`

</details>

<details>
<summary>Output of tool call 1059 · 00:11:35</summary>

```text
31 Dec 2026 00:11:32
=== state
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
HEAD a3d0a1a
main be87d0a
origin/main be87d0a
origin/hosting-test a3d0a1a
be87d0a	HEAD
a3d0a1a	refs/heads/hosting-test
be87d0a	refs/heads/main
=== exact copy of main in the temporary folder
   349 ./.gitignore
  6320 ./CLAUDE.md
  4142 ./README.md
     0 ./ai-chats/.gitkeep
     0 ./docs/.gitkeep
 13339 ./docs/architecture.md
 60198 ./docs/requirements.md
 41619 ./docs/research.md
   319 ./package.json
     0 ./public/.gitkeep
  4485 ./public/index.html
  9668 ./public/js/app.js
  2064 ./public/js/codes.js
 12488 ./public/js/identifiers.js
  3009 ./public/js/list.js
  5789 ./public/js/results.js
  9109 ./public/styles.css
  3054 ./scripts/dev-server.js
     0 ./src/.gitkeep
     0 ./tests/.gitkeep
  6349 ./tests/dev-server.test.js
 23177 ./tests/identifiers.test.js
 17741 ./tests/list.test.js
 11691 ./tests/results.test.js
234910 total
=== differences main..hosting-test
 CLAUDE.md                |  20 +-
 README.md                |  97 +++++++++-
 api/hosting-check.js     |  82 ++++++++
 api/lookup.js            | 131 +++++++++++++
 docs/architecture.md     | 193 ++++++++++++++++---
 docs/requirements.md     | 135 +++++++++++--
 package.json             |   2 +-
 public/index.html        |   3 +
 public/js/app.js         | 121 +++++++++++-
 public/js/list.js        |   2 +-
 public/js/lookup.js      |  44 +++++
 public/js/results.js     | 130 ++++++++++++-
 public/styles.css        |  27 ++-
 scripts/dev-server.js    |  26 +++
 src/register.js          | 172 +++++++++++++++++
 tests/app.test.js        | 493 +++++++++++++++++++++++++++++++++++++++++++++++
 tests/dev-server.test.js |  44 ++++-
 tests/lookup-api.test.js | 453 +++++++++++++++++++++++++++++++++++++++++++
 tests/lookup.test.js     |  94 +++++++++
 tests/pretend-clock.js   |  29 +++
 tests/register.test.js   | 411 +++++++++++++++++++++++++++++++++++++++
 tests/results.test.js    | 264 +++++++++++++++++++++++++
 vercel.json              |   8 +
 23 files changed, 2893 insertions(+), 88 deletions(-)
=== commits on main
be87d0a 30 Dec 11:04 Pratham | docs: add README
6af5bb1 29 Dec 22:01 Pratham | feat: add core page
a59c455 29 Dec 19:22 Pratham | feat: add whole-list handling
117cd97 29 Dec 19:02 Pratham | docs: define whole-list handling
2ca654b 29 Dec 18:02 Pratham | feat: add LLPIN checks and entry recognition
36d5203 29 Dec 17:35 Pratham | feat: add CIN warnings
6c05293 29 Dec 17:23 Pratham | feat: add CIN validation and decoding
633fe99 29 Dec 16:46 Pratham | docs: add CIN and LLPIN research with sources
f69ad66 29 Dec 16:39 Pratham | docs: add approved requirements and architecture
cdfe8ef 29 Dec 11:23 Pratham | chore: initialize CIN Checker project structure
=== the brief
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
```

</details>

<details>
<summary>Output of tool call 1060 · 00:11:41</summary>

```text
=== code in the shared files that differs between main and hosting-test: are there fixes that main lacks?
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
+      <p class="register-source">Details marked “From register” come from a dated copy of the Ministry of Corporate Affairs register, published on <a href="https://www.data.gov.in/">data.gov.in</a>. When checked on 29 December 2026, it
     </section>
 
     <section class="anatomy" aria-labelledby="anatomy-heading">
diff --git a/public/js/app.js b/public/js/app.js
index 3c2b864..53bec89 100644
--- a/public/js/app.js
+++ b/public/js/app.js
@@ -1,23 +1,28 @@
 // Connects the page: reads the text box, checks it, and shows the results.
 // The rules are in identifiers.js and list.js. The wording is in results.js.
+// lookup.js asks our backend about the register, after the format results are on the page.
 // Everything is added with textContent, so pasted text can never run as HTML (SEC-6).
 
 import { currentYearInIndia } from "./identifiers.js";
 import { checkList } from "./list.js";
+import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
 import {
   filterEntries,
   getDetails,
   getNextEntries,
+  getRegister,
   getShownText,
   getStatus,
   needsAttention,
   splitInvisible,
   summarize,
+  summarizeRegister,
 } from "./results.js";
 
 const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
 const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
 const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
+const WAITING = { outcome: "waiting" }; // in place of an answer, while an identifier is being looked up
 
 const find = (id) => document.getElementById(id);
 const textBox = find("identifiers");
@@ -34,6 +39,15 @@ let allEntries = []; // everything from the last check
 let matchingEntries = []; // the entries that pass the filter
 let shownCount = 0; // how many of those are on the page
 let checkedText = null; // the exact text that gave the results on the page
+let isDrawing = false; // true from pressing Check until the results are on screen
+
+// identifier → WAITING, or the answer from the register. It covers everything asked about since the
+// page was opened, whatever is in the text box now. The page does not ask about these again (UX-4).
+const registerResults = new Map();
+
+// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
+// them, but our backend may still be working on them, so they are not sent again (UX-10).
+const inOpenRequests = new Set();
 
 textBox.addEventListener("input", safely(handleTextChange));
 checkButton.addEventListener("click", safely(checkOnce));
@@ -57,27 +71,47 @@ function safely(action) {
 
 // ---------- Checking ----------
 
-// The button stays off until the results are on screen, so a double click checks once (UX-4).
+// Pressing the button again does nothing until the first press has finished.
 async function checkOnce() {
-  checkButton.disabled = true;
+  if (isBusy()) return;
+  isDrawing = true;
+  updateCheckButton();
   try {
     check();
     await nextPaint();
   } finally {
-    checkButton.disabled = false;
+    isDrawing = false;
+    updateCheckButton();
   }
 }
 
+// Changed text can be checked straight away. Only text that still waits for the register cannot.
+function isBusy() {
+  const isWaiting = (entry) => registerResults.get(entry.normalized) === WAITING;
+  return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));
+}
+
+function updateCheckButton() {
+  const busy = isBusy();
+  checkButton.disabled = busy;
+  checkButton.textContent = busy ? "Checking…" : "Check";
+}
+
 function check() {
   // The year is worked out on every check, because a page can stay open past New Year.
   const text = textBox.value;
-  const { error, entries } = checkList(text, currentYearInIndia());
+  const { error, entries, identifiersToLookUp } = checkList(text, currentYearInIndia());
   if (error) {
     showInputError(error.message);
     return;
   }
 
   clearInputError();
+  // Answers are kept while the page is open, so correcting one line does not look up
+  // the others again. Failed lookups are forgotten, so they get another try.
+  registerResults.forEach(({ outcome }, identifier) => {
+    if (outcome === "unavailable") registerResults.delete(identifier);
+  });
   allEntries = entries;
   showSummary();
   find("filter-all").checked = true;
@@ -88,6 +122,9 @@ function check() {
   results.hidden = false;
   resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
   resultsHeading.focus({ preventScroll: true });
+
+  // Not awaited, so the format results never wait for the register (REL-2).
+  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
 }
 
 function nextPaint() {
@@ -114,6 +151,7 @@ function clearInputError() {
 function handleTextChange() {
   clearInputError();
   if (!results.hidden) setOutdated(textBox.value !== checkedText);
+  updateCheckButton();
 }
 
 function setOutdated(isOutdated) {
@@ -121,10 +159,13 @@ function setOutdated(isOutdated) {
   resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
 }
 
+// Lookups that are still running carry on, and their answers are remembered.
 function clearResults() {
+  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back
   setOutdated(false);
   results.hidden = true;
   resultList.replaceChildren();
+  updateCheckButton();
 }
 
 function fillExample() {
@@ -136,11 +177,56 @@ function fillExample() {
   textBox.focus();
 }
 
+// ---------- The register ----------
+
+// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
+// are in a request that is still open, and this check will share its answer. So the page never has two
+// open requests for the same identifier, and two replies can never disagree about it (UX-4).
+// After a lost connection the browser may still repeat a request by itself. We cannot prevent that.
+async function startLookup(identifiers) {
+  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
+  for (const identifier of unanswered) registerResults.set(identifier, WAITING);
+
+  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
+  if (needed.length === 0) return;
+  for (const identifier of needed) inOpenRequests.add(identifier);
+
+  // After the time limit the page stops waiting, so the user can go on. The request stays open.
+  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
+  const answers = await lookUpRegister(needed); // never throws, and always ends
+  clearTimeout(timer);
+  for (const identifier of needed) inOpenRequests.delete(identifier);
+  saveAnswers(answers);
+}
+
+function saveAnswers(answers) {
+  for (const answer of answers) registerResults.set(answer.identifier, answer);
+  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
+  showAnswers(answers.map((answer) => answer.identifier));
+}
+
+// Fills in the entries on the page that were waiting for these answers. There may be none, because
+// the user may have checked something else since. Entries drawn later will use registerResults.
+function showAnswers(identifiers) {
+  const isAnswered = (entry) => identifiers.includes(entry.normalized);
+  if (!allEntries.some(isAnswered)) return;
+
+  showRegisterSummary();
+  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
+    if (isAnswered(entry)) fillEntry(resultList.children[position], entry);
+  });
+}
+
+function showRegisterSummary() {
+  find("register-summary").textContent = summarizeRegister(allEntries, registerResults);
+}
+
 // ---------- Showing results ----------
 
 function showSummary() {
   const formatNumber = (number) => number.toLocaleString("en-US");
   find("summary").textContent = summarize(allEntries);
+  showRegisterSummary();
   find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
   find("filter-attention-text").textContent =
     `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
@@ -179,9 +265,17 @@ function showMore() {
 }
 
 function drawEntry(entry) {
-  const status = getStatus(entry);
-  const item = createElement("li", `result result-${status.name}`);
+  const item = createElement("li", `result result-${getStatus(entry).name}`);
   item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
+  fillEntry(item, entry);
+  return item;
+}
+
+// Also used to fill an entry again when the register replies. The <li> itself stays,
+// so the keyboard position is not lost.
+function fillEntry(item, entry) {
+  const result = registerResults.get(entry.normalized);
+  item.replaceChildren();
 
   const head = createElement("div", "result-head");
   head.append(createElement("span", "result-line", `Line ${entry.line}`));
@@ -190,7 +284,7 @@ function drawEntry(entry) {
   appendVisible(shownText, getShownText(entry));
   head.append(shownText);
   if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
-  head.append(drawStatus(status));
+  head.append(drawStatus(getStatus(entry)));
   item.append(head);
   if (shownText.querySelector(".invisible-character")) {
     item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
@@ -198,10 +292,19 @@ function drawEntry(entry) {
 
   if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));
 
-  const details = getDetails(entry);
+  const register = getRegister(entry, result);
+  if (register) item.append(drawRegister(register));
+
+  const details = getDetails(entry, result);
   item.append(drawDetails(details), ...drawSources(details));
   if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
-  return item;
+}
+
+function drawRegister({ state, details, messages }) {
+  const box = createElement("div", `register register-${state}`);
+  if (details.length > 0) box.append(drawDetails(details), ...drawSources(details));
+  for (const message of messages) box.append(createElement("p", "", message));
+  return box;
 }
 
 function drawStatus({ name, label }) {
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
diff --git a/public/js/results.js b/public/js/results.js
index 3cd40b4..ea67077 100644
--- a/public/js/results.js
+++ b/public/js/results.js
@@ -4,11 +4,14 @@
 // IDs such as UX-6 refer to docs/requirements.md.
 
 import { normalize } from "./identifiers.js";
+import { MAX_LOOKUPS } from "./list.js";
 
 const RESULTS_PER_STEP = 100; // UX-6
 const MAX_SHOWN_CHARACTERS = 100; // IN-12
 
 const DECODED = "Decoded from CIN"; // DATA-1
+const FROM_REGISTER = "From register";
+const NOT_GIVEN = "The register does not give this.";
 
 // What an entry that is not valid appears to be (section 8).
 const APPEARS_TO_BE = {
@@ -27,38 +30,149 @@ export function getStatus(entry) {
 
 // The details to show for one entry, in order. Each has { label, value, source, note }.
 // source and note are null when there is nothing to say.
-export function getDetails({ kind, valid, decoded }) {
+// result is what the register lookup gave, if there is one. Its outcome is "waiting" until the reply.
+export function getDetails(entry, result) {
+  const { kind, valid, decoded } = entry;
   if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];
 
+  const record = result?.outcome === "found" ? result.record : null;
   if (kind === "LLPIN") {
-    const note = "An LLPIN does not contain this.";
+    const whyMissing = record ? NOT_GIVEN : "An LLPIN does not contain this.";
+    const whyNoYear = record?.dateIsWrong ? "The register's date is not usable." : whyMissing;
     return [
       detail("Company or LLP", decoded.entity),
       detail("Listing", "Not applicable to LLPs"),
-      detail("State", "Not available", null, note),
-      detail("Year of incorporation", "Not available", null, note),
+      registerDetail("State", record?.state, entry, result, whyMissing),
+      registerDetail("Year of incorporation", record?.year, entry, result, whyNoYear),
       detail("Company type", "LLP"),
     ];
   }
 
   const { entity, listing, state, year, type } = decoded;
-  return [
+  const details = [
     detail("Company or LLP", entity),
-    detail("Listing", listing, DECODED),
-    detail("State", state.name ?? notKnown(state.code), DECODED),
-    detail("Year of incorporation", year.code, DECODED),
+    companyDetail("Listing", record?.listing, listing, `The CIN indicates the listing as ${listing}.`),
+    companyDetail("State", record?.state, state.name ?? notKnown(state.code),
+      `The CIN indicates the state as ${state.name ?? `code ${state.code}`}.`),
+    companyDetail("Year of incorporation", record?.year, year.code, `The CIN indicates the year as ${year.code}.`),
     detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
   ];
+  if (record) {
+    if (record.dateIsWrong) details[3].note = "The register's date is not usable, so this year comes from the CIN."; // OUT-5
+    // Not the same thing as the type: a Section 8 company can be class "Private" (OUT-4).
+    details.push(registerDetail("Class in the register", record.companyClass, entry, result, NOT_GIVEN));
+  }
+  return details;
 }
 
 function detail(label, value, source = null, note = null) {
   return { label, value, source, note };
 }
 
+// A detail that both can give. The register's value comes first, and a note gives the CIN's
+// value if it is different (OUT-3). Without a register value, the CIN's is used (OUT-2).
+function companyDetail(label, inRegister, inCin, noteIfDifferent) {
+  if (!inRegister) return detail(label, inCin, DECODED);
+  return detail(label, String(inRegister), FROM_REGISTER, isSame(inRegister, inCin) ? null : noteIfDifferent);
+}
+
+// The register writes "and" where our state names have "&".
+function isSame(inRegister, inCin) {
+  const simplify = (value) => String(value).toLowerCase().replaceAll("&", "and");
+  return simplify(inRegister) === simplify(inCin);
+}
+
+// A detail that only the register can give.
+function registerDetail(label, value, entry, result, whyMissing = null) {
+  if (value) return detail(label, String(value), FROM_REGISTER);
+  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
+}
+
+// Never looked up, because of the limit of 25. That is not the same as looked up without success (ST-2).
+function isPastLimit(entry, result) {
+  return !result && entry.lookup === "limit_reached";
+}
+
+// An entry past the limit can be waiting too, if an earlier check has already asked about it.
+function isWaiting(entry, result) {
+  return result ? result.outcome === "waiting" : !isPastLimit(entry, result);
+}
+
 function notKnown(code) {
   return `Not known (code ${code})`;
 }
 
+// ---------- The register ----------
+// Kept apart from the format: a lookup never makes an entry valid or invalid (VAL-2).
+
+// What the register says about one entry: { state, details, messages }, or null if the entry is not valid.
+// state is "waiting", "found", "not_found", "unavailable" or "not_checked".
+// details are the name and status, which are never left out once the answer is known (section 8).
+export function getRegister(entry, result) {
+  if (!entry.valid) return null;
+  if (isWaiting(entry, result)) {
+    return { state: "waiting", details: [], messages: ["Checking the register…"] };
+  }
+
+  const record = result?.outcome === "found" ? result.record : null;
+  const details = [
+    registerDetail("Name", record?.name, entry, result),
+    registerDetail("Status", record?.status, entry, result),
+  ];
+  if (record) {
+    const messages = hasMissingDetails(entry.kind, record)
+      ? ["We found this record, but some details are missing from the register."]
+      : [];
+    return { state: "found", details, messages };
+  }
+  if (!result) {
+    return { state: "not_checked", details, messages: [
+      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
+    ] };
+  }
+  if (result.outcome === "not_found") {
+    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."];
+    if (entry.decoded.state?.code === "CT") messages.push("The copy appears to have no Chhattisgarh companies."); // DATA-8
+    return { state: "not_found", details, messages };
+  }
+  if (result.reason === "record_too_large") { // waiting does not make it smaller, so never suggest that (ST-5)
+    return { state: "unavailable", details, messages: [
+      "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue.",
+    ] };
+  }
+  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
+  return { state: "unavailable", details, messages: [
+    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
+  ] };
+}
+
+// Details that LLPs do not have never count as missing (ST-3).
+function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
+  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
+  return expected.some((value) => !value);
+}
+
+// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
+// results is a Map from identifier to lookup result.
+export function summarizeRegister(entries, results) {
+  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
+  const count = (state) => states.filter((other) => other === state).length;
+
+  const waiting = count("waiting");
+  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;
+
+  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
+  const parts = Object.entries(labels)
+    .filter(([state]) => count(state) > 0)
+    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
+  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up
+
+  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
+  return `Register: ${parts.join(", ")}.${reassurance}`;
+}
+
+// ---------- Showing entries ----------
+
 // The entry as the user typed it, without blank characters at the ends, and shortened
 // if it is very long (IN-12). entry.original itself is never changed.
 export function getShownText({ original, normalized }) {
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
new file mode 100644
index 0000000..49a9145
--- /dev/null
+++ b/vercel.json
@@ -0,0 +1,8 @@
+{
+  "$schema": "https://openapi.vercel.sh/vercel.json",
+  "regions": ["bom1"],
+  "functions": {
+    "api/hosting-check.js": { "maxDuration": 15 },
+    "api/lookup.js": { "maxDuration": 40 }
+  }
+}
```

</details>

### Claude · 31 December 2026, 00:11:44 IST

The only code differences are the lookup itself, so `main` isn't missing any fix. Now I'll read what Production actually runs, in full.

<details>
<summary>Tool call 1061 · Bash: Read the page and the validation rules on main · 00:11:45</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; echo "=== package.json"; cat package.json; echo "=== .gitignore"; cat .gitignore; echo "=== index.html"; cat public/index.html; echo "=== identifiers.js"; cat public/js/identifiers.js; echo "=== codes.js"; cat public/js/codes.js
```

**description:** `Read the page and the validation rules on main`

</details>

<details>
<summary>Output of tool call 1061 · 00:11:46</summary>

```text
=== package.json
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
    "start": "node scripts/dev-server.js",
    "test": "node --test"
  }
}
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
=== index.html
<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CIN Checker: check company and LLP numbers</title>
  <meta name="description" content="Paste Indian company (CIN) and LLP (LLPIN) numbers to see which are written correctly, what is wrong with the others, and what each one means.">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%238f3f9e'/%3E%3Cpath d='M9 17l5 5 9-12' fill='none' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="styles.css">
  <script type="module" src="js/app.js"></script>
</head>
<body>
  <header class="site-header">
    <p class="brand">
      <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8"/>
        <path d="M9 17l5 5 9-12"/>
      </svg>
      CIN Checker
    </p>
  </header>

  <main>
    <section class="intro">
      <h1>Check your <em>CIN or LLPIN</em></h1>
      <p>Validate the format of Indian company and LLP identification numbers.</p>
    </section>

    <section class="card checker" aria-label="Check numbers">
      <label class="checker-label" for="identifiers">CINs and LLPINs, one per line</label>
      <textarea id="identifiers" rows="7" spellcheck="false" autocomplete="off" autocapitalize="characters"
        aria-describedby="example input-error"></textarea>
      <p id="input-error" class="input-error" role="alert" hidden></p>
      <div class="checker-actions">
        <p id="example" class="hint">For example, <code>L17110MH1973PLC019786</code> or <code>AAA-0565</code></p>
        <button id="example-button" class="button button-quiet" type="button">Try an example</button>
        <button id="check-button" class="button button-main" type="button">Check</button>
      </div>
      <noscript><p class="input-error">This page needs JavaScript. Please turn it on in your browser and reload.</p></noscript>
    </section>

    <!-- Filled in by app.js -->
    <section id="results" class="results" aria-labelledby="results-heading" hidden>
      <div role="status">
        <p id="outdated-notice" class="outdated-notice" hidden>Your text has changed. Press Check to update these results.</p>
      </div>
      <h2 id="results-heading" tabindex="-1" aria-describedby="summary">Results</h2>
      <p id="summary" class="summary"></p>
      <p class="format-note">“Valid format” means the number is written correctly. It does <strong>not</strong> confirm that the company or LLP is registered.</p>

      <fieldset class="filter">
        <legend>Show</legend>
        <label><input type="radio" name="filter" id="filter-all" checked> <span id="filter-all-text"></span></label>
        <label><input type="radio" name="filter" id="filter-attention"> <span id="filter-attention-text"></span></label>
      </fieldset>

      <p id="nothing-to-show" class="card nothing" hidden>Nothing needs attention. Every entry has a valid format and no warnings.</p>
      <ol id="result-list" class="card result-list"></ol>
      <div class="more">
        <p id="progress" role="status"></p>
        <button id="more-button" class="button button-quiet" type="button" hidden></button>
      </div>
    </section>

    <section class="anatomy" aria-labelledby="anatomy-heading">
      <h2 id="anatomy-heading">What a CIN tells you</h2>
      <dl class="anatomy-parts">
        <div><dt>L</dt><dd>Listed, or U for unlisted</dd></div>
        <div><dt>17110</dt><dd>Industry code</dd></div>
        <div><dt>MH</dt><dd>State</dd></div>
        <div><dt>1973</dt><dd>Year of incorporation</dd></div>
        <div><dt>PLC</dt><dd>Company type</dd></div>
        <div><dt>019786</dt><dd>Registration number</dd></div>
      </dl>
      <p>These parts are read from the number itself. They do not show whether the company is registered or active.</p>
      <p>An LLPIN, such as <code>AAA-0565</code>, is only a reference number. It does not contain a state, a year or a listing status.</p>
    </section>
  </main>

  <footer class="site-footer">
    <p>An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.</p>
  </footer>
</body>
</html>
=== identifiers.js
// Validation and decoding rules, shared by the browser and the backend.
// Use only plain JavaScript here: no document, no process.env, no secrets.
// IDs such as CIN-1 refer to docs/requirements.md.

import { STATES, COMPANY_TYPES, TYPE_NOTES } from "./codes.js";

const CIN_LENGTH = 21;
const OLDEST_EXPECTED_YEAR = 1850; // our assumption, so it only causes a warning (CIN-15)

// The sections of a CIN. Positions count from 1, as in the error messages.
const CIN_SECTIONS = [
  { code: "CIN_LISTING", from: 1, to: 1, pattern: /^[LU]$/, label: "", rule: "L (listed) or U (unlisted)" },
  { code: "CIN_INDUSTRY", from: 2, to: 6, pattern: /^[0-9]{5}$/, label: "industry code", rule: "5 digits" },
  { code: "CIN_STATE", from: 7, to: 8, pattern: /^[A-Z]{2}$/, label: "state code", rule: "2 letters" },
  { code: "CIN_YEAR", from: 9, to: 12, pattern: /^[0-9]{4}$/, label: "year", rule: "4 digits" },
  { code: "CIN_TYPE", from: 13, to: 15, pattern: /^[A-Z]{3}$/, label: "company type", rule: "3 letters" },
  { code: "CIN_NUMBER", from: 16, to: 21, pattern: /^[0-9]{6}$/, label: "registration number", rule: "6 digits" },
];

const INVISIBLE = /[\p{Cc}\p{Cf}]/u; // control and formatting characters
const SPACE_OR_INVISIBLE = /[\s\p{Cc}\p{Cf}]/u;

// Checks one CIN. "valid" is only about the format, not whether the company exists.
// Anything that is not text (null, a number, a list...) is invalid with NOT_TEXT.
// It is never converted to text, because ["L17110..."] would then pass as a CIN.
// currentYear comes from our own code (see currentYearInIndia), never from the user.
// errors make a CIN invalid. warnings only ask the user to look closer (CIN-16).
export function checkCin(original, currentYear) {
  if (!Number.isInteger(currentYear)) {
    throw new TypeError("checkCin needs the current year as a whole number");
  }

  if (typeof original !== "string") {
    const error = { code: "NOT_TEXT", message: "This entry is not text, so it cannot be checked." };
    return { original, normalized: "", valid: false, errors: [error], warnings: [], decoded: null };
  }

  const normalized = normalize(original);
  const errors = findCinErrors(normalized);
  const valid = errors.length === 0;
  const decoded = valid ? decodeCin(normalized) : null;

  return {
    original,
    normalized,
    valid,
    errors,
    warnings: valid ? findCinWarnings(decoded, currentYear) : [],
    decoded,
  };
}

// The year in India at a given moment (CIN-17). Never uses the computer's own time zone,
// because a server on UTC reaches each new year 5½ hours after India does.
export function currentYearInIndia(now = new Date()) {
  const options = { timeZone: "Asia/Kolkata", year: "numeric" };
  return Number(new Intl.DateTimeFormat("en-US", options).format(now));
}

// Cleans up both ends (IN-4) and capitalises a-z (IN-5). Never changes the middle (IN-7).
// Returns "" for anything that is not text, so it never throws.
export function normalize(text) {
  if (typeof text !== "string") return "";

  let start = 0;
  let end = text.length;
  while (start < end && SPACE_OR_INVISIBLE.test(text[start])) start++;
  while (end > start && SPACE_OR_INVISIBLE.test(text[end - 1])) end--;

  // toUpperCase() on the whole text would also turn "ß" into "SS".
  return text.slice(start, end).replace(/[a-z]/g, (letter) => letter.toUpperCase());
}

function findCinErrors(cin) {
  // [...cin] splits by character, so an emoji counts as 1. cin.length would say 2.
  const characters = [...cin];
  const errors = [];

  if (characters.length !== CIN_LENGTH) {
    errors.push({
      code: "CIN_LENGTH",
      message: `A CIN has ${CIN_LENGTH} characters. This one has ${characters.length}.`,
    });
  }

  const characterError = findCharacterError(characters);
  if (characterError) errors.push(characterError);

  // With the wrong length, every later position has shifted, so checking
  // the sections would give misleading errors (CIN-10).
  if (characters.length !== CIN_LENGTH) return errors;

  for (const section of CIN_SECTIONS) {
    const found = characters.slice(section.from - 1, section.to).join("");
    if (!section.pattern.test(found)) {
      errors.push({ code: section.code, message: sectionMessage(section, found) });
    }
  }
  return errors;
}

function findCharacterError(characters) {
  const problems = [];
  characters.forEach((character, index) => {
    if (!/^[A-Z0-9]$/.test(character)) {
      problems.push(`${describe(character)} at position ${index + 1}`);
    }
  });
  if (problems.length === 0) return null;

  // Name the first 3 only, so a badly wrong line still gives a short message.
  const extra = problems.length - 3;
  const list = problems.slice(0, 3).join(", ") + (extra > 0 ? `, and ${extra} more` : "");
  return { code: "CIN_CHARACTERS", message: `A CIN has only letters and digits. Found ${list}.` };
}

function describe(character) {
  if (INVISIBLE.test(character)) return "an invisible character";
  if (/\s/.test(character)) return "a space";
  return `"${character}"`;
}

function sectionMessage({ from, to, label, rule }, found) {
  const place = from === to ? `Position ${from}` : `Positions ${from}–${to} (${label})`;
  let message = `${place} must be ${rule}. Found "${found}".`;

  if (rule.endsWith("digits")) {
    if (found.includes("O")) message += " Did you mean the number 0 instead of the letter O?";
    if (found.includes("I")) message += " Did you mean the number 1 instead of the letter I?";
  }
  return message;
}

// Only call this with a CIN that has no errors.
// null means "we cannot say", so the page never has to guess.
function decodeCin(cin) {
  const stateCode = cin.slice(6, 8);
  const yearCode = cin.slice(8, 12);
  const typeCode = cin.slice(12, 15);

  return {
    entity: "Company",
    listing: cin[0] === "L" ? "Listed" : "Unlisted",
    state: { code: stateCode, name: STATES[stateCode] ?? null },
    year: { code: yearCode, value: Number(yearCode) }, // even if it is in the future
    type: {
      code: typeCode,
      meaning: COMPANY_TYPES[typeCode] ?? null,
      note: TYPE_NOTES[typeCode] ?? null,
    },
  };
}

// Reads the decoded details and never changes them.
function findCinWarnings({ state, year, type }, currentYear) {
  const warnings = [];

  if (state.name === null) {
    warnings.push({
      code: "UNKNOWN_STATE_CODE",
      message: `State code "${state.code}" is not in our list. It may be new, so this does not make the CIN invalid.`,
    });
  }
  if (year.value > currentYear) {
    warnings.push({
      code: "FUTURE_YEAR",
      message: `The year ${year.code} is in the future. Check for a typing mistake.`,
    });
  }
  if (year.value < OLDEST_EXPECTED_YEAR) {
    warnings.push({
      code: "VERY_OLD_YEAR",
      message: `The year ${year.code} is unusually early. Check for a typing mistake.`,
    });
  }
  if (type.meaning === null) {
    warnings.push({
      code: "UNKNOWN_TYPE_CODE",
      message: `We do not have a confirmed meaning for company type "${type.code}". This does not make the CIN invalid.`,
    });
  }
  return warnings;
}

// ---------- Any kind of entry ----------

const MAX_LINE_LENGTH = 100;

// \p{Pd} is every kind of dash, including the plain hyphen. U+2212 is the minus sign.
const LLPIN = /^[A-Z]{3}-[0-9]{4}$/;
const LLPIN_WRONG_SEPARATOR = /^([A-Z]{3})(\s*[\p{Pd}\u2212]?\s*)([0-9]{4})$/u;
const LLPIN_PARTS = /^(.*?)(\s*[\p{Pd}\u2212][\s\p{Pd}\u2212]*)(.*)$/su;
const ANY_DASH = /[\p{Pd}\u2212]/u;

// How we decide what an entry is (ID-1). The FIRST match wins, so the order matters.
const RECOGNITION_RULES = [
  { type: "TOO_LONG", matches: (text, length) => length > MAX_LINE_LENGTH },
  { type: "MULTIPLE", matches: (text) => /[,;]/.test(text) || countCompleteIdentifiers(text) > 1 },
  { type: "LLPIN", matches: (text) => LLPIN.test(text) },
  { type: "CIN", matches: (text, length) => length === CIN_LENGTH },
  { type: "LLPIN", matches: (text, length) => LLPIN_WRONG_SEPARATOR.test(text) || (length <= 10 && ANY_DASH.test(text)) },
  { type: "CIN", matches: (text, length) => /^[LU][0-9]/.test(text) || looksLikeCin(text, length) },
  { type: "FOREIGN", matches: (text) => /^F[0-9]{5}$/.test(text) },
];

// Checks one entry of any kind. Gives the same result as checkCin, plus "kind":
// "CIN", "LLPIN", "FOREIGN" or "UNKNOWN" (ID-3).
export function checkIdentifier(original, currentYear) {
  if (!Number.isInteger(currentYear)) {
    throw new TypeError("checkIdentifier needs the current year as a whole number");
  }
  // checkCin already reports NOT_TEXT, so that rule stays in one place.
  if (typeof original !== "string") return { kind: "UNKNOWN", ...checkCin(original, currentYear) };

  const normalized = normalize(original);
  const length = [...normalized].length;
  const rule = RECOGNITION_RULES.find(({ matches }) => matches(normalized, length));

  const reject = (kind, code, message) => (
    { kind, original, normalized, valid: false, errors: [{ code, message }], warnings: [], decoded: null }
  );

  switch (rule?.type) {
    case "CIN":
      return { kind: "CIN", ...checkCin(original, currentYear) };
    case "LLPIN": {
      const error = findLlpinError(normalized);
      if (error) return reject("LLPIN", error.code, error.message);
      // An LLPIN contains no state, year or listing status, so we decode only this (LLP-4).
      return { kind: "LLPIN", original, normalized, valid: true, errors: [], warnings: [], decoded: { entity: "LLP" } };
    }
    case "TOO_LONG":
      return reject("UNKNOWN", "TOO_LONG",
        `This line has ${length.toLocaleString("en-US")} characters, which is too long for a CIN or LLPIN.`);
    case "MULTIPLE":
      return reject("UNKNOWN", "MULTIPLE_ON_LINE", "Enter one identifier per line, without commas or semicolons.");
    case "FOREIGN":
      return reject("FOREIGN", "FOREIGN_NOT_SUPPORTED",
        "This looks like a foreign company number, which this tool does not support.");
    default:
      return reject("UNKNOWN", "NOT_RECOGNISED",
        "This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).");
  }
}

function countCompleteIdentifiers(text) {
  const isComplete = (part) => LLPIN.test(part) || findCinErrors(part).length === 0;
  return text.split(/\s+/).filter(isComplete).length;
}

function looksLikeCin(text, length) {
  return length >= 18 && length <= 24 && /[A-Z]/.test(text) && /[0-9]/.test(text);
}

// Suggests a correction but never applies it (LLP-2, LLP-3, LLP-6).
function findLlpinError(text) {
  if (LLPIN.test(text)) return null;

  const almost = text.match(LLPIN_WRONG_SEPARATOR);
  if (!almost) return { code: "LLPIN_FORMAT", message: llpinFormatMessage(text) };

  const [, letters, separator, digits] = almost;
  let problem = `An LLPIN needs a plain hyphen (-). Found "${separator}".`;
  if (separator === "") problem = "The hyphen is missing.";
  if (/\s/.test(separator)) problem = `An LLPIN has a plain hyphen (-) and no spaces. Found "${text}".`;
  return { code: "LLPIN_HYPHEN", message: `${problem} Did you mean ${letters}-${digits}?` };
}

// Names every wrong part and shows what was entered (LLP-7).
// The text always contains a dash here, because of the recognition rules.
function llpinFormatMessage(text) {
  const [, first, separator, last] = text.match(LLPIN_PARTS);
  const problems = ["An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234."];

  if (!/^[A-Z]{3}$/.test(first)) problems.push(`The first part must be 3 letters. ${foundText(first)}`);
  if (separator !== "-") problems.push(`The middle must be one plain hyphen (-). ${foundText(separator)}`);
  if (!/^[0-9]{4}$/.test(last)) {
    problems.push(`The last part must be 4 digits. ${foundText(last)}`);
    if (last.includes("O")) problems.push("Did you mean the number 0 instead of the letter O?");
    if (last.includes("I")) problems.push("Did you mean the number 1 instead of the letter I?");
  }
  return problems.join(" ");
}

function foundText(part) {
  if (part === "") return "Found nothing.";
  const visible = [...part].filter((character) => !INVISIBLE.test(character)).join("");
  return `Found "${visible}"${visible === part ? "" : " with an invisible character"}.`;
}
=== codes.js
// Known codes that appear inside a CIN.
// Sources: docs/requirements.md, sections 4.3 and 4.4.
// Codes with an unconfirmed meaning are left out on purpose:
//   states: CG (one published list says Chhattisgarh)
//   types:  ULL, FLC and PLN

export const STATES = {
  AN: "Andaman & Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  // CT is supported by a real company's CIN (L27106CT1999PLC013756, from Raipur) and
  // secondary sources. It is not confirmed by an official MCA code list.
  CT: "Chhattisgarh",
  DC: "Delhi",
  DD: "Daman & Diu",
  DL: "Delhi",
  DN: "Dadra & Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu & Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  LH: "Ladakh",
  ME: "Maharashtra",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MR: "Maharashtra",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha",
  PB: "Punjab",
  PN: "Maharashtra",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  TZ: "Tamil Nadu",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand",
  UT: "Uttarakhand",
  UW: "Uttar Pradesh",
  WB: "West Bengal",
  WR: "West Bengal",
};

export const COMPANY_TYPES = {
  FTC: "Private subsidiary of a foreign company",
  GAP: "Public guarantee and association company",
  GAT: "Private guarantee and association company",
  GOI: "Union government company",
  NPL: "Not-for-profit (Section 8) company",
  OPC: "One Person Company",
  PLC: "Public limited company",
  PTC: "Private limited company",
  SGC: "State government company",
  ULT: "Private company with unlimited liability",
};

// Cautions that must be shown together with a type's meaning.
export const TYPE_NOTES = {
  NPL: "This meaning comes from secondary sources, not from official data.",
};
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 1062 · Bash: Read the list handling, wording, page code and local server on main · 00:11:46</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; echo "=== list.js"; cat public/js/list.js; echo "=== results.js"; cat public/js/results.js; echo "=== app.js"; cat public/js/app.js; echo "=== dev-server.js"; cat scripts/dev-server.js
```

**description:** `Read the list handling, wording, page code and local server on main`

</details>

<details>
<summary>Output of tool call 1062 · 00:11:47</summary>

```text
=== list.js
// Checks everything the user submitted: lines, duplicates and limits.
// The rules for a single entry are in identifiers.js.
// This file only chooses which identifiers to look up. It never sends a request.
// IDs such as LIST-1 refer to docs/requirements.md, section 3.1.

import { checkIdentifier, normalize } from "./identifiers.js";

const MAX_INPUT_LENGTH = 50_000; // the same number as 50000
const MAX_LOOKUPS = 25; // different valid identifiers, not lines

// \r\n comes first, so that a Windows line ending counts once, not twice (LIST-1).
const LINE_ENDING = /\r\n|\r|\n/;

// Always returns { error, entries, identifiersToLookUp } (LIST-13).
// "error" is about the whole input. Problems with one line stay in that line's entry.
// currentYear comes from our own code, so a bad one is our mistake and throws (LIST-12).
export function checkList(text, currentYear) {
  if (!Number.isInteger(currentYear)) {
    throw new TypeError("checkList needs the current year as a whole number");
  }
  if (typeof text !== "string") {
    return rejectInput("NOT_TEXT", "This input is not text, so it cannot be checked.");
  }
  if (text.length > MAX_INPUT_LENGTH) {
    const limit = MAX_INPUT_LENGTH.toLocaleString("en-US");
    return rejectInput("INPUT_TOO_LONG", `This text is too long to check. The limit is ${limit} characters.`);
  }

  const lines = findFilledLines(text);
  if (lines.length === 0) {
    return rejectInput("EMPTY_INPUT", "Enter at least one CIN or LLPIN, one per line.");
  }
  return checkLines(lines, currentYear);
}

function rejectInput(code, message) {
  return { error: { code, message }, entries: [], identifiersToLookUp: [] };
}

// Numbers the lines before removing the blank ones, so the numbers still match
// what the user sees in the text box (LIST-2, LIST-4).
function findFilledLines(text) {
  return text
    .split(LINE_ENDING)
    .map((original, index) => ({ line: index + 1, original }))
    .filter(({ original }) => normalize(original) !== "");
}

function checkLines(lines, currentYear) {
  const entries = [];
  const identifiersToLookUp = [];
  const firstEntries = new Map(); // normalized text → the first entry that has it

  for (const { line, original } of lines) {
    const result = checkIdentifier(original, currentYear);
    const first = firstEntries.get(result.normalized);

    let lookup = "none"; // invalid entries are never looked up
    if (first) {
      lookup = first.lookup; // a duplicate shares the first one's lookup (LIST-8)
    } else if (result.valid) {
      lookup = identifiersToLookUp.length < MAX_LOOKUPS ? "needed" : "limit_reached";
      if (lookup === "needed") identifiersToLookUp.push(result.normalized);
    }

    const entry = { line, sameAsLine: first ? first.line : null, lookup, ...result };
    entries.push(entry);
    if (!first) firstEntries.set(result.normalized, entry);
  }
  return { error: null, entries, identifiersToLookUp };
}
=== results.js
// Turns the entries from checkList() into the words shown on the page.
// This file never validates anything and never touches the page, so Node can test it.
// It returns plain text. The page must show it with textContent, never as HTML (SEC-6).
// IDs such as UX-6 refer to docs/requirements.md.

import { normalize } from "./identifiers.js";

const RESULTS_PER_STEP = 100; // UX-6
const MAX_SHOWN_CHARACTERS = 100; // IN-12

const DECODED = "Decoded from CIN"; // DATA-1

// What an entry that is not valid appears to be (section 8).
const APPEARS_TO_BE = {
  CIN: "Entered as a CIN (company)",
  LLPIN: "Entered as an LLPIN (LLP)",
  FOREIGN: "Foreign company number",
  UNKNOWN: "Not recognised",
};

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

// Characters that look like nothing or like an ordinary space: control and formatting
// characters, unusual spaces, and others such as U+2800. An ordinary space is not included.
const INVISIBLE = /((?! )[\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800])/u;

// Splits text into parts for the page. An invisible character becomes its code, so that the
// user can see it (UX-9). This is only for display: the text that is checked never changes.
export function splitInvisible(text) {
  // The brackets in INVISIBLE make split() keep the characters it splits at.
  return text.split(INVISIBLE).filter((part) => part !== "").map((part) => {
    if (!INVISIBLE.test(part)) return { text: part, invisible: false };
    const code = part.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
    return { text: `U+${code}`, invisible: true };
  });
}

export function needsAttention(entry) {
  return !entry.valid || entry.warnings.length > 0;
}

// Always give this ALL the entries, not only those on the page (UX-7).
export function filterEntries(entries, onlyNeedsAttention) {
  return onlyNeedsAttention ? entries.filter(needsAttention) : entries;
}

// The next group to add to the page, after those already there (UX-6).
export function getNextEntries(entries, alreadyShown) {
  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
}

// Such as "4 entries: 2 with a valid format, 2 with an invalid format. 1 repeat." (ST-4)
// Always give this ALL the entries. Repeats and warnings overlap with the other counts,
// so they come after the full stop.
export function summarize(entries) {
  const count = (matches) => entries.filter(matches).length;
  const valid = count((entry) => getStatus(entry).name === "valid");
  const invalid = count((entry) => getStatus(entry).name === "invalid");
  const unsupported = count((entry) => getStatus(entry).name === "unsupported");
  const repeats = count((entry) => entry.sameAsLine !== null);
  const warned = count((entry) => entry.warnings.length > 0);

  const statuses = [];
  if (valid > 0) statuses.push(`${formatNumber(valid)} with a valid format`);
  if (invalid > 0) statuses.push(`${formatNumber(invalid)} with an invalid format`);
  if (unsupported > 0) statuses.push(`${formatNumber(unsupported)} not supported`);

  let summary = `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}: ${statuses.join(", ")}.`;
  if (repeats > 0) summary += ` ${formatNumber(repeats)} ${repeats === 1 ? "repeat" : "repeats"}.`;
  if (warned > 0) summary += ` ${formatNumber(warned)} with a warning.`;
  return summary;
}

function formatNumber(number) {
  return number.toLocaleString("en-US");
}
=== app.js
// Connects the page: reads the text box, checks it, and shows the results.
// The rules are in identifiers.js and list.js. The wording is in results.js.
// Everything is added with textContent, so pasted text can never run as HTML (SEC-6).

import { currentYearInIndia } from "./identifiers.js";
import { checkList } from "./list.js";
import {
  filterEntries,
  getDetails,
  getNextEntries,
  getShownText,
  getStatus,
  needsAttention,
  splitInvisible,
  summarize,
} from "./results.js";

const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)

const find = (id) => document.getElementById(id);
const textBox = find("identifiers");
const inputError = find("input-error");
const checkButton = find("check-button");
const exampleButton = find("example-button");
const results = find("results");
const resultsHeading = find("results-heading");
const attentionFilter = find("filter-attention");
const resultList = find("result-list");
const moreButton = find("more-button");

let allEntries = []; // everything from the last check
let matchingEntries = []; // the entries that pass the filter
let shownCount = 0; // how many of those are on the page
let checkedText = null; // the exact text that gave the results on the page

textBox.addEventListener("input", safely(handleTextChange));
checkButton.addEventListener("click", safely(checkOnce));
exampleButton.addEventListener("click", safely(fillExample));
moreButton.addEventListener("click", safely(showMore));
find("filter-all").addEventListener("change", safely(applyFilter));
attentionFilter.addEventListener("change", safely(applyFilter));

// Wraps a function so that an unexpected error becomes a plain message.
// Results are hidden too, because they may be only half drawn.
function safely(action) {
  return async () => {
    try {
      await action();
    } catch (error) {
      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
      showInputError(UNEXPECTED_PROBLEM);
    }
  };
}

// ---------- Checking ----------

// The button stays off until the results are on screen, so a double click checks once (UX-4).
async function checkOnce() {
  checkButton.disabled = true;
  try {
    check();
    await nextPaint();
  } finally {
    checkButton.disabled = false;
  }
}

function check() {
  // The year is worked out on every check, because a page can stay open past New Year.
  const text = textBox.value;
  const { error, entries } = checkList(text, currentYearInIndia());
  if (error) {
    showInputError(error.message);
    return;
  }

  clearInputError();
  allEntries = entries;
  showSummary();
  find("filter-all").checked = true;
  applyFilter();

  checkedText = text; // only now, because everything above has worked
  setOutdated(false);
  results.hidden = false;
  resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
  resultsHeading.focus({ preventScroll: true });
}

function nextPaint() {
  return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
}

// The user's text is never changed or removed (UX-3).
function showInputError(message) {
  clearResults();
  inputError.textContent = message;
  inputError.hidden = false;
  textBox.setAttribute("aria-invalid", "true");
  textBox.focus();
}

function clearInputError() {
  inputError.hidden = true;
  inputError.textContent = "";
  textBox.removeAttribute("aria-invalid");
}

// Old results stay while the user corrects the text, because they list the mistakes to fix.
// The browser fires "input" for typing, pasting, cutting and undoing, but not for our own changes.
function handleTextChange() {
  clearInputError();
  if (!results.hidden) setOutdated(textBox.value !== checkedText);
}

function setOutdated(isOutdated) {
  find("outdated-notice").hidden = !isOutdated;
  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
}

function clearResults() {
  setOutdated(false);
  results.hidden = true;
  resultList.replaceChildren();
}

function fillExample() {
  const wouldLoseText = textBox.value.trim() !== "" && textBox.value !== EXAMPLE;
  if (wouldLoseText && !window.confirm("Replace your text with the example?")) return;
  textBox.value = EXAMPLE;
  clearInputError();
  clearResults();
  textBox.focus();
}

// ---------- Showing results ----------

function showSummary() {
  const formatNumber = (number) => number.toLocaleString("en-US");
  find("summary").textContent = summarize(allEntries);
  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
  find("filter-attention-text").textContent =
    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
}

// Filters every entry, then starts again from the first 100 matches (UX-7).
function applyFilter() {
  matchingEntries = filterEntries(allEntries, attentionFilter.checked);
  shownCount = 0;
  resultList.replaceChildren();
  find("nothing-to-show").hidden = matchingEntries.length > 0;
  showNextEntries();
}

// Builds the next group away from the page, then adds it in one step (UX-6).
function showNextEntries() {
  const group = document.createDocumentFragment();
  const entries = getNextEntries(matchingEntries, shownCount);
  for (const entry of entries) group.append(drawEntry(entry));
  resultList.append(group);
  shownCount += entries.length;

  const [shown, total] = [shownCount, matchingEntries.length].map((number) => number.toLocaleString("en-US"));
  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";

  const next = getNextEntries(matchingEntries, shownCount).length;
  moreButton.hidden = next === 0;
  moreButton.textContent = `Show ${next} more`;
}

// Moves the keyboard position to the first new result, because the button may disappear.
function showMore() {
  const firstNew = shownCount;
  showNextEntries();
  resultList.children[firstNew].focus({ preventScroll: true });
}

function drawEntry(entry) {
  const status = getStatus(entry);
  const item = createElement("li", `result result-${status.name}`);
  item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop

  const head = createElement("div", "result-head");
  head.append(createElement("span", "result-line", `Line ${entry.line}`));
  // <bdi> keeps right-to-left text from affecting the text around it.
  const shownText = createElement("bdi", "result-text");
  appendVisible(shownText, getShownText(entry));
  head.append(shownText);
  if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
  head.append(drawStatus(status));
  item.append(head);
  if (shownText.querySelector(".invisible-character")) {
    item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
  }

  if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));

  const details = getDetails(entry);
  item.append(drawDetails(details), ...drawSources(details));
  if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
  return item;
}

function drawStatus({ name, label }) {
  const status = createElement("span", "result-status");
  const symbol = createElement("span", "result-symbol", STATUS_SYMBOLS[name]);
  symbol.ariaHidden = "true"; // screen readers read the label instead
  status.append(symbol, label);
  return status;
}

function drawMessages(messages, className, prefix = "") {
  const list = createElement("ul", className);
  for (const { message } of messages) {
    const line = createElement("li", "", prefix);
    appendVisible(line, message); // a message can quote what the user typed
    list.append(line);
  }
  return list;
}

// Adds text to an element, with a marked code in place of each invisible character (UX-9).
function appendVisible(element, text) {
  for (const part of splitInvisible(text)) {
    element.append(part.invisible ? createElement("span", "invisible-character", part.text) : part.text);
  }
}

function drawDetails(details) {
  const list = createElement("dl", "result-details");
  for (const { label, value, note } of details) {
    const row = document.createElement("div");
    const description = createElement("dd", "", value);
    if (note) description.append(createElement("small", "", note));
    row.append(createElement("dt", "", label), description);
    list.append(row);
  }
  return list;
}

// Says once where the details came from, such as "Decoded from CIN: listing, state" (DATA-1).
function drawSources(details) {
  const sources = new Set(details.map((detail) => detail.source).filter((source) => source !== null));
  return [...sources].map((source) => {
    const labels = details.filter((detail) => detail.source === source).map((detail) => detail.label.toLowerCase());
    return createElement("p", "result-source", `${source}: ${labels.join(", ")}`);
  });
}

function createElement(tag, className, text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}
=== dev-server.js
// Runs the page on your own computer: npm start
// Browsers refuse to load JavaScript modules from a double-clicked file, so we need a server.
// It is only for development. The real website uses the host's own server.

import { createServer } from "node:http";
import { readFile, realpath } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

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

const server = createServer(async (request, response) => {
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

<details>
<summary>Tool call 1063 · Bash: Read the README and CLAUDE.md as they are on main · 00:11:47</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; echo "=== README.md"; cat -n README.md; echo; echo "=== CLAUDE.md"; cat -n CLAUDE.md
```

**description:** `Read the README and CLAUDE.md as they are on main`

</details>

<details>
<summary>Output of tool call 1063 · 00:11:48</summary>

````text
=== README.md
     1	# CIN Checker
     2	
     3	Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you.
     4	
     5	## Live Demo
     6	
     7	### 👉 [cin-checker-inky.vercel.app](https://cin-checker-inky.vercel.app)
     8	
     9	No sign-in needed. Press **Try an example**, then **Check**.
    10	
    11	| Input | Result |
    12	|---|---|
    13	| `L17110MH1973PLC019786` | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
    14	| `AAA-0565` | Valid format: LLP |
    15	| `L17110MH1973PLC01978` | Invalid format: A CIN has 21 characters. This one has 20. |
    16	| `AAA0565` | Invalid format: The hyphen is missing. Did you mean AAA-0565? |
    17	
    18	> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The app does not look anything up in a government register.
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
    30	**Working with long lists**
    31	
    32	- Keeps the original line numbers and points out repeated entries
    33	- Shows a summary and a "Needs attention" filter for errors and warnings
    34	- Shows results 100 at a time
    35	- Marks results as out of date when the text changes
    36	
    37	**Using the page**
    38	
    39	- Reveals invisible characters that are often copied along with a number
    40	- Adapts to phones and laptops, and works with a keyboard
    41	- All CIN and LLPIN validation happens locally in your browser. The identifiers you paste are not submitted to a backend or external API.
    42	
    43	## Technologies Used
    44	
    45	- **HTML, CSS and JavaScript** (ES modules), with no framework or build step
    46	- **Node.js 24** for the local development server and the built-in test runner
    47	- **Vercel** for hosting
    48	
    49	The project has no third-party packages.
    50	
    51	## How to Run Locally
    52	
    53	You need [Git](https://git-scm.com/) and [Node.js 24](https://nodejs.org/).
    54	
    55	```bash
    56	git clone https://github.com/pratham26-sr/cin-checker.git
    57	cd cin-checker
    58	npm start
    59	```
    60	
    61	Then open http://localhost:3000. There is nothing to install and no configuration to add.
    62	
    63	To run the automated tests:
    64	
    65	```bash
    66	npm test
    67	```
    68	
    69	## Project Structure
    70	
    71	```
    72	cin-checker/
    73	├── public/                 The website
    74	│   ├── index.html          Page structure
    75	│   ├── styles.css          Design
    76	│   └── js/
    77	│       ├── app.js          Connects the page to the code below
    78	│       ├── list.js         Splits the text into lines, finds repeats, applies limits
    79	│       ├── identifiers.js  CIN and LLPIN rules
    80	│       ├── codes.js        State and company type codes
    81	│       └── results.js      Wording, summary and filter
    82	├── scripts/
    83	│   └── dev-server.js       Local development server
    84	├── tests/                  Automated tests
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

=== CLAUDE.md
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
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

### Claude · 31 December 2026, 00:11:58 IST

Next, the design documents on `main`. Point 6 asks whether they describe Production accurately, so I need to read them, not just search them.

<details>
<summary>Tool call 1064 · Bash: Read the architecture document as it is on main · 00:11:59</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; cat -n docs/architecture.md
```

**description:** `Read the architecture document as it is on main`

</details>

<details>
<summary>Output of tool call 1064 · 00:11:59</summary>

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
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

<details>
<summary>Tool call 1065 · Bash: Read the first part of the requirements as they are on main · 00:12:00</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; sed -n '1,330p' docs/requirements.md | cat -n
```

**description:** `Read the first part of the requirements as they are on main`

</details>

<details>
<summary>Output of tool call 1065 · 00:12:00</summary>

````text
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
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

<details>
<summary>Tool call 1066 · Bash: Read the rest of the requirements as they are on main · 00:12:01</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; cat -n docs/requirements.md | sed -n '331,900p'
```

**description:** `Read the rest of the requirements as they are on main`

</details>

<details>
<summary>Output of tool call 1066 · 00:12:01</summary>

```text
<persisted-output>
Output too large (42.1KB). Full output saved to: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tool-results\bcdqsmvvw.txt

Preview (first 2KB):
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
...
</persisted-output>
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

Claude Code kept the full output in a separate file. This is that file:

```text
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

```

</details>

<details>
<summary>Tool call 1067 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\main\docs\requirements.md · 00:12:03</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\main\docs\requirements.md`

**offset:** `358`

</details>

<details>
<summary>Output of tool call 1067 · 00:12:03</summary>

```text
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
<summary>Tool call 1068 · Bash: Read the research headings and the parts about the CIN and LLPIN format · 00:12:04</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/main"; echo "=== research.md: headings"; grep -nE "^#" docs/research.md; echo "=== sections 1 to 3 (format, codes, LLPIN)"; sed -n '1,150p' docs/research.md
```

**description:** `Read the research headings and the parts about the CIN and LLPIN format`

</details>

<details>
<summary>Output of tool call 1068 · 00:12:04</summary>

```text
=== research.md: headings
1:# CIN Checker: research
7:## How to read this document
20:## 1. Executive summary
31:## 2. CIN structure
35:### 2.1 Layout
54:### 2.2 Listing status
58:### 2.3 State code
85:### 2.4 Company type code
107:### 2.5 Year
111:### 2.6 Industry code
115:### 2.7 A CIN can change
119:## 3. LLPIN structure
129:### What each identifier reveals
142:## 4. MCA data sources
152:### 4.1 MCA portal
156:### 4.2 data.gov.in API (recommended)
178:## 5. Validation versus verification
193:### Proposed validation rules
209:## 6. Third-party alternatives
224:## 7. Recommended approach
244:### Results shown to the user
255:### Rejected options
262:## 8. Risks and unresolved questions
291:## 9. Source references
320:## 10. Supplementary findings: data sources
326:### 10.1 What was and wasn't tested
336:### 10.2 Corrections to the earlier sections
342:### 10.3 Does the API return records newer than November 2023?
357:### 10.4 Is there a separate official LLP dataset and API?
368:### 10.5 Fields returned
393:### 10.6 Can we retrieve one record, and what if it is absent?
406:### 10.7 Are there documented rate limits?
416:### 10.8 New risk: the API may block foreign servers
422:### 10.9 data.gov.in compared with the MCA CDM portal
438:### 10.10 Conclusion
453:### 10.11 Additional sources
467:## 11. API Feasibility Test Results — 29 December 2026
471:### 11.1 Results at a glance
486:### 11.2 Test 1: connectivity
493:### 11.3 Test 2: data freshness
513:### 11.4 Test 3: response fields
524:### 11.5 Test 4: individual CIN lookup
532:### 11.6 Test 5: individual LLPIN lookup
540:### 11.7 Test 6: absent identifier
549:### 11.8 Test 7: separate LLP resource
557:### 11.9 Test 8: rate limits
569:### 11.10 Problem found: requests sometimes hang
584:### 11.11 Problem found: missing Chhattisgarh companies
592:### 11.12 Corrections to earlier sections
598:### 11.13 Is data.gov.in suitable for the MVP?
612:### 11.14 Remaining risks
622:### 11.15 Recommended next step
628:### 11.16 Additional sources
=== sections 1 to 3 (format, codes, LLPIN)
# CIN Checker: research

Research date: 29 December 2026. All links were accessed on this date.

> **Updated:** section 10 adds supplementary findings, and section 11 gives results from the official API. Both correct some earlier statements. Where sections disagree, the latest one is correct.

## How to read this document

| Label | Meaning |
|---|---|
| **VERIFIED** | Seen directly in a legal text, a live system response, a provider's own page, or real register records |
| **UNVERIFIED** | Reported by secondary sources, or by search extracts of pages we could not open |
| **ASSUMPTION** | Our own reasoning, not yet confirmed |

**Limits of this research**

- `mca.gov.in` and `www.data.gov.in` refused automated page access (HTTP 403). We did not try to bypass this, so no page on either site was read directly.
- **The register sample.** To check rules against real data, we retrieved 1,940 records: 1,792 companies, 146 LLPs and 2 foreign companies. They came from a public third-party mirror of the government dataset [S1]. Its records for FileSure and Swiggy use the same CINs that FileSure publishes [S2]. The sample was chosen by company name, so it is not random. It can prove that a code exists, but not that a code doesn't.

## 1. Executive summary

1. **A CIN describes itself; an LLPIN does not.** A CIN contains listing status, industry, state, year and company type. An LLPIN is only a reference number.
2. **Neither contains a name, or proves that the entity exists.** Both need a database lookup.
3. **We found no official MCA API for company lookups.** MCA's own search page now reportedly requires a login.
4. **There is an official government API**, on data.gov.in, for a monthly copy of the MCA register. It needs an API key, reported to be free. It covers companies and LLPs.
5. **MCA has reportedly never published a CIN specification.** Published state and type code lists are incomplete, and some contradict each other. An unknown code should therefore produce a **warning, not an error**.
6. **Recommendation:** validate offline first, then look up the register through the data.gov.in API from a small backend. If the lookup fails, still show everything the CIN reveals.

**Needed first:** a data.gov.in API key. We have not yet made an authenticated call to that API.

## 2. CIN structure

The Companies Act 2013, section 7(3), requires the Registrar to allot each company a corporate identity number as its "distinct identity" [S3]. The text we saw does not describe a format. One legal-tools site states that MCA "has not published a public specification of the CIN" [S4]. We found no official specification either.

### 2.1 Layout

**VERIFIED** against the sample: all 1,792 company records fit this layout. Secondary sources agree on it [S4][S5][S6].

Example: `L17110MH1973PLC019786` (Reliance Industries Limited)

| Position | Length | Content | Example | Meaning |
|---|---|---|---|---|
| 1 | 1 | Listing status | `L` | Listed |
| 2–6 | 5 digits | Industry (NIC) code | `17110` | Industry activity |
| 7–8 | 2 letters | State or registrar code | `MH` | Maharashtra |
| 9–12 | 4 digits | Year of incorporation | `1973` | 1973 |
| 13–15 | 3 letters | Company type | `PLC` | Public limited |
| 16–21 | 6 digits | Registration number | `019786` | Issued by the registrar |

Total length: **21 characters**. As a pattern: `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`

No source describes a check digit (a final digit calculated from the others to catch typing mistakes). A mistyped CIN can therefore still look valid.

### 2.2 Listing status

`L` means listed and `U` means unlisted. **VERIFIED:** this matched the register's own listing field in all 1,792 company records, though only 15 of those were listed.

### 2.3 State code

**VERIFIED** in the sample, by comparing each code with the state in the same record:

| Code | State / UT | Code | State / UT | Code | State / UT |
|---|---|---|---|---|---|
| AN | Andaman & Nicobar | HR | Haryana | NL | Nagaland |
| AP | Andhra Pradesh | JH | Jharkhand | OR, **OD** | Odisha |
| AR | Arunachal Pradesh | JK | Jammu & Kashmir | PB | Punjab |
| AS | Assam | KA | Karnataka | PY | Puducherry |
| BR | Bihar | KL | Kerala | RJ | Rajasthan |
| CH | Chandigarh | LD | Lakshadweep | TG, **TS** | Telangana |
| DD | Daman & Diu | LH | Ladakh | TN, **TZ** | Tamil Nadu |
| DL, **DC** | Delhi | MH, **PN, MR, ME** | Maharashtra | TR | Tripura |
| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, **UW** | Uttar Pradesh |
| GA | Goa | MN | Manipur | UR, **UT** | Uttarakhand |
| GJ | Gujarat | MP | Madhya Pradesh | WB, **WR** | West Bengal |
| HP | Himachal Pradesh | MZ | Mizoram | | |

Three findings affect the design:

- **Some codes changed around 2023.** In the sample, `OR`, `TG` and `UR` appear only up to 2022 or 2023, and `OD`, `TS` and `UT` only from 2023. Both old and new codes must be accepted.
- **Some codes stand for a registrar office, not a state.** `PN` (Pune) and `TZ` (Coimbatore) are long-standing. `DC`, `UW`, `MR`, `ME` and `WR` appear only in 2026 records. A secondary source counted seven such codes (these five plus `PN` and `TZ`) in 26% of new CINs in October 2026 [S7]. **The percentage is UNVERIFIED.**
- **Some published lists are out of date.** One checked in October 2026 omits `OD`, `TS`, `UT` and the registrar codes [S4].

**Unresolved:** Chhattisgarh is `CT` in one list [S4] and `CG` in another [S6]. Sikkim is `SK` in both. Neither state's companies appeared in our sample.

### 2.4 Company type code

| Code | Meaning | Status |
|---|---|---|
| PTC | Private limited company | VERIFIED |
| PLC | Public limited company | VERIFIED |
| OPC | One Person Company | VERIFIED |
| NPL | Not-for-profit (Section 8) company | Code VERIFIED; meaning from [S5][S8] |
| GOI | Union government company | VERIFIED |
| SGC | State government company | VERIFIED |
| FTC | Private subsidiary of a foreign company | VERIFIED |
| GAP | Guarantee and association company, public | VERIFIED |
| GAT | Guarantee and association company, private | VERIFIED |
| ULT | Private company, unlimited liability | VERIFIED (1 record) |
| ULL | Public company, unlimited liability | UNVERIFIED [S5][S8] |
| FLC | Financial lease company, public | UNVERIFIED; sources conflict [S5][S8][S9] |
| PLN | Not in any list we read. All 3 examples are public "Nidhi" companies | Code VERIFIED; meaning ASSUMPTION |

`PLN` shows that published type lists are incomplete too.

The type code does not always match the register. A few `PTC` companies are recorded as public, and one `PLC` as private. When register data is available, it should take priority.

### 2.5 Year

The year matched the registration date in all but two of the 1,792 company records. One of the two has an obvious placeholder date (`1111-11-11`). The other is a real difference: the CIN says 2006 and the register says 2008. The oldest CIN year in the sample is 1905.

### 2.6 Industry code

The five digits are described as a National Industrial Classification (NIC) code [S5]. The assignment does not ask for industry, so we recommend checking only that it is five digits. The register shows no NIC code for Reliance ("NA").

### 2.7 A CIN can change

**UNVERIFIED:** secondary sources say a CIN changes when a company lists or delists, moves state, changes its main activity or converts to another type [S5][S8]. An old CIN could therefore be well formed but missing from the current register.

## 3. LLPIN structure

The LLP Rules 2009, rule 3(2), require LLPs to quote their LLPIN on forms (**UNVERIFIED**, seen only in a search extract). We found no official format definition.

**Format: three letters, a hyphen, four digits**, for example `AAA-0001`. As a pattern: `^[A-Z]{3}-[0-9]{4}$`

**VERIFIED:** all 146 LLPs in the sample fit. That is 7 letters and digits, or 8 characters with the hyphen, which explains why sources quote both lengths [S2][S5].

The parts have no documented meaning. Secondary sources agree that an LLPIN does not show state, year or industry [S9][S10].

### What each identifier reveals

| Required field | From the CIN alone | From the LLPIN alone | In the register: company | In the register: LLP |
|---|---|---|---|---|
| Format validity | Yes | Yes | n/a | n/a |
| Name | **No** | **No** | Yes | Yes |
| Listed/unlisted | Yes | No | Yes | Empty: show "Not applicable" |
| State | Yes, if the code is known | No | Yes | Yes |
| Incorporation year | Yes | No | Yes, full date | Yes, full date |
| Company type | Yes, if the code is known | Only that it is an LLP | Yes | Empty: show "LLP" |

**VERIFIED** for LLPs: all 146 had a state and a registration date, and none had a listing status, class or category.

## 4. MCA data sources

| Source | Official? | Access | Usable by our app? |
|---|---|---|---|
| MCA portal, "View Company/LLP Master Data" | Yes | Reported to need a login | No |
| MCA lookup API | n/a | None found | No |
| MCA data portal export (`mcacdm.nic.in`) | Yes | CSV after a captcha, reportedly no login | No, manual only |
| **data.gov.in API** | **Yes** | **API key** | **Yes** |
| data.gov.in bulk file | Yes | Download | Possible, but 3.7 million rows |
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 00:12:49**

I've finished reading `main`, and next I'll test the README from a fresh GitHub clone and scan the Git history for secrets.



<details>
<summary>Tool call 1069 · Bash: Clone the public repository, run the tests and start the app as the README says · 00:12:54</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cd "$S" && rm -rf clone && env -u DATA_GOV_IN_API_KEY git -c credential.helper= clone -q https://github.com/pratham26-sr/cin-checker.git clone && cd clone && echo "cloned without signing in: branch $(git branch --show-current), commit $(git rev-parse --short HEAD), default branch on GitHub: $(git symbolic-ref --short refs/remotes/origin/HEAD)"
diff -rq --exclude=.git "$S/main" . > ../out/clone-diff.txt; echo "differences from my copy of main (line endings may differ): $(wc -l < ../out/clone-diff.txt)"; diff -rq --strip-trailing-cr --exclude=.git "$S/main" . && echo "same content"
echo "node $(node --version), npm $(npm --version)"; ls -a | tr '\n' ' '; echo
echo "=== npm test"; env -u DATA_GOV_IN_API_KEY npm test > ../out/npm-test.txt 2>&1; echo "exit $?"; grep -E "^ℹ (tests|pass|fail|cancelled|skipped|todo|duration)" ../out/npm-test.txt; grep -nE "# SKIP|﹣" ../out/npm-test.txt | cut -c1-200
echo "=== npm start"; (netstat -ano | grep -E "127.0.0.1:3000 .*LISTEN") && echo "port 3000 is busy" || { env -u DATA_GOV_IN_API_KEY npm start > ../out/npm-start.txt 2>&1 & sleep 3; cat ../out/npm-start.txt; for p in "" styles.css js/app.js js/list.js js/identifiers.js js/codes.js js/results.js; do curl -s -o /dev/null -w "   %{http_code} /$p\n" "http://localhost:3000/$p"; done; pid=$(netstat -ano | grep -E "127.0.0.1:3000 .*LISTEN" | awk '{print $5}' | head -1); taskkill //PID $pid //F > /dev/null 2>&1; sleep 0.5; netstat -ano | grep -cE ":3000 .*LISTEN" | sed 's/^/   servers left on port 3000: /'; }
```

**description:** `Clone the public repository, run the tests and start the app as the README says`

**timeout:** `180000`

</details>

<details>
<summary>Tool call 1070 · Bash: Search every file and commit in the Git history for the API key and other secrets · 00:13:09</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cat > "$S/secrets.mjs" <<'EOF'
// Read only. Searches every object in the Git history for the API key and for common kinds of secret. Never prints a secret.
import fs from "node:fs"; import { execFileSync } from "node:child_process";
const P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker", env = { ...process.env, GIT_OPTIONAL_LOCKS: "0" }, git = (args, options = {}) => execFileSync("git", ["-C", P, ...args], { env, maxBuffer: 1 << 30, ...options });
const values = fs.readFileSync(`${P}/.env`, "utf8").split(/\r?\n/).map((l) => /^\s*([\w.]+)\s*=\s*["']?([^"'\r\n]+)/.exec(l)).filter(Boolean).map((m) => ({ name: m[1], value: m[2].trim() })).filter((v) => v.value.length > 5);
const forms = values.flatMap(({ name, value }) => [value, value.slice(0, 16), value.slice(-16), encodeURIComponent(value), Buffer.from(value).toString("base64").replace(/=+$/, "").slice(0, 24), Buffer.from(value).toString("hex")].map((form) => ({ name, form: form.toLowerCase() })));
const kinds = { "private key": /-----BEGIN [A-Z ]*PRIVATE KEY-----/, "GitHub token": /\bgh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}/, "AWS key": /\bAKIA[0-9A-Z]{16}\b/, "login token (JWT)": /\beyJ[\w-]{15,}\.[\w-]{15,}/, "Anthropic, OpenAI or similar key": /\bsk-[A-Za-z0-9_-]{20,}/, "Google key": /\bAIza[\w-]{30,}/, "Slack token": /\bxox[abpr]-[\w-]{10,}/, "Vercel token": /\bvc[pkrai]_[A-Za-z0-9]{20,}/i,
  "api-key with a value": /api[-_]?key["']?\s*[=:]\s*["']?(?!MADE-UP|made-up|YOUR|your|undefined|null|\$|<|\{|process)[A-Za-z0-9]{16,}/, "long hexadecimal text": /\b[0-9a-f]{40,}\b/i, "password": /\b(password|passwd|secret)\s*[=:]\s*["'][^"']{6,}["']/i };
const all = git(["cat-file", "--batch-all-objects", "--batch-check=%(objectname) %(objecttype) %(objectsize)"], { encoding: "utf8" }).trim().split("\n").map((l) => l.split(" "));
const names = new Map(git(["rev-list", "--all", "--objects"], { encoding: "utf8" }).trim().split("\n").map((l) => [l.slice(0, 40), l.slice(41)])), onMain = new Set(git(["rev-list", "origin/main", "--objects"], { encoding: "utf8" }).trim().split("\n").map((l) => l.slice(0, 40)));
let checked = 0; const hits = [];
for (const [id, type] of all) { if (type === "tree") continue; const text = git(["cat-file", type, id]).toString("utf8"); checked++; const where = `${id.slice(0, 7)} ${names.get(id) || type}${names.has(id) ? (onMain.has(id) ? " [main]" : " [hosting-test]") : " [not on any branch]"}`;
  for (const { name, form } of forms) if (text.toLowerCase().includes(form)) hits.push(`!!! ${name} found in ${where}`);
  for (const [kind, pattern] of Object.entries(kinds)) { const m = pattern.exec(text); if (m) hits.push(`${kind}: ${where}: ${m[0].slice(0, 12)}… (${m[0].length} characters)`); } }
console.log(`values in .env that were searched for: ${values.map((v) => v.name).join(", ")}, in ${forms.length} forms each checked against ${checked} files and commits (every object in the repository, all branches)`);
console.log(hits.length ? [...new Set(hits)].join("\n") : "nothing found"); 
const everTracked = git(["log", "--all", "--name-only", "--format="], { encoding: "utf8" }).split("\n").filter(Boolean); console.log("\nfiles that were ever committed and could hold secrets:", [...new Set(everTracked)].filter((f) => /(^|\/)\.env|\.pem$|\.key$|credential|\.vercel|jsonl|transcript/i.test(f)).join(", ") || "none");
console.log("everything ever committed on main:", [...new Set(git(["log", "origin/main", "--name-only", "--format="], { encoding: "utf8" }).split("\n").filter(Boolean))].sort().join(", "));
EOF
node "$S/secrets.mjs"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo; echo "=== is .env ignored and untracked?"; git check-ignore -v .env; git ls-files --error-unmatch .env 2>&1 | head -1
echo "=== personal details in tracked files on main (not secrets)"; git grep -nIiE "[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|C:\\\\Users|/Users/" main -- . | cut -c1-160 | head; echo "(end)"; echo "=== author details in the commits"; git log --all --format='%an, %cn, coauthors: %(trailers:key=Co-Authored-By,valueonly,separator=%x2C)' | sort | uniq -c
```

**description:** `Search every file and commit in the Git history for the API key and other secrets`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 1069 · 00:14:08</summary>

```text
cloned without signing in: branch main, commit be87d0a, default branch on GitHub: origin/main
differences from my copy of main (line endings may differ): 0
same content
node v24.16.0, npm 11.13.0
. .. .git .gitignore CLAUDE.md README.md ai-chats docs package.json public scripts src tests 
=== npm test
exit 0
ℹ tests 224
ℹ pass 223
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 553.0407
23:  ﹣ a file link to the outside (1.6398ms) # this computer does not allow file links (EPERM)
=== npm start

> cin-checker@0.1.0 start
> node scripts/dev-server.js

CIN Checker is running at http://localhost:3000
Press Ctrl+C to stop.
   200 /
   200 /styles.css
   200 /js/app.js
   200 /js/list.js
   200 /js/identifiers.js
   200 /js/codes.js
   200 /js/results.js
   servers left on port 3000: 0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 1070 · 00:14:14</summary>

```text
values in .env that were searched for: DATA_GOV_IN_API_KEY, in 6 forms each checked against 81 files and commits (every object in the repository, all branches)
password: 0af438b tests/dev-server.test.js [hosting-test]: SECRET = "MA… (25 characters)
long hexadecimal text: 117cd97 commit [main]: 3bb2fa2b04ab… (40 characters)
long hexadecimal text: 1fa221b docs/architecture.md [hosting-test]: fd974def10e5… (40 characters)
password: 223f212 tests/dev-server.test.js [main]: SECRET = "MA… (25 characters)
long hexadecimal text: 2ca654b commit [main]: eec746f6e6d1… (40 characters)
long hexadecimal text: 36d5203 commit [main]: 98d71dac3fc6… (40 characters)
long hexadecimal text: 4336f94 docs/architecture.md [hosting-test]: fd974def10e5… (40 characters)
long hexadecimal text: 451cfd7 commit [hosting-test]: 93ced17451fb… (40 characters)
long hexadecimal text: 633fe99 commit [main]: 77b4d5d264f0… (40 characters)
long hexadecimal text: 6af5bb1 commit [main]: e313c886d5b0… (40 characters)
long hexadecimal text: 6c05293 commit [main]: 0c9b72c04c5c… (40 characters)
long hexadecimal text: a3d0a1a commit [hosting-test]: cc37e6a6f015… (40 characters)
long hexadecimal text: a59c455 commit [main]: 69700e896e64… (40 characters)
long hexadecimal text: be87d0a commit [main]: 6fef02ffbd44… (40 characters)
long hexadecimal text: cdfe8ef commit [main]: c70ba0aa65e7… (40 characters)
long hexadecimal text: f24b291 commit [hosting-test]: 9f6d2462887c… (40 characters)
long hexadecimal text: f69ad66 commit [main]: b83136b533cd… (40 characters)

files that were ever committed and could hold secrets: none
everything ever committed on main: .gitignore, CLAUDE.md, README.md, ai-chats/.gitkeep, docs/.gitkeep, docs/architecture.md, docs/requirements.md, docs/research.md, package.json, public/.gitkeep, public/index.html, public/js/app.js, public/js/codes.js, public/js/identifiers.js, public/js/list.js, public/js/results.js, public/styles.css, scripts/dev-server.js, src/.gitkeep, tests/.gitkeep, tests/dev-server.test.js, tests/identifiers.test.js, tests/list.test.js, tests/results.test.js

=== is .env ignored and untracked?
.gitignore:10:.env	.env
error: pathspec '.env' did not match any file(s) known to git
=== personal details in tracked files on main (not secrets)
(end)
=== author details in the commits
     10 Pratham, Pratham, coauthors: 
      3 Pratham, Pratham, coauthors: Claude Opus 5.6 <noreply@anthropic.com>
```

</details>

**Progress note · 00:14:18**

The README steps work from a fresh clone and the API key is absent from the history. I'm checking two search hits, then testing the live rules against an independent copy written from the documents.



<details>
<summary>Tool call 1071 · Bash: Check the two hits, compare the live site with main and look for lookup code or exposed files · 00:14:26</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo "=== the SECRET in the test file on main"; git show main:tests/dev-server.test.js | grep -nE "SECRET" | cut -c1-200; echo "=== the 40-character text in the architecture document (hosting-test only)"; git show hosting-test:docs/architecture.md | grep -noE ".{0,90}fd974def10e5[0-9a-f]*.{0,40}" | cut -c1-260
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; rm -rf "$S/live"; mkdir -p "$S/live/js"; echo '{"type":"module"}' > "$S/live/package.json"
echo "=== the live site: every file compared with main"; for f in index.html styles.css js/app.js js/codes.js js/identifiers.js js/list.js js/results.js; do p=$f; [ "$f" = index.html ] && p=""; curl -s --max-time 25 "https://cin-checker-inky.vercel.app/$p" -o "$S/live/$f"; git show "main:public/$f" | cmp -s - "$S/live/$f" && echo "   identical $f" || echo "   DIFFERENT $f"; done
echo "=== what else can be opened on the live site"; for p in api/lookup api/hosting-check api js/lookup.js .env .git/config .git/HEAD package.json README.md CLAUDE.md docs/requirements.md ai-chats/ tests/ scripts/dev-server.js src/register.js vercel.json .vercel/project.json; do printf "   %s /%s\n" "$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "https://cin-checker-inky.vercel.app/$p")" "$p"; done
echo "=== opening the page as a stranger"; curl -sI --max-time 20 https://cin-checker-inky.vercel.app/ | tr -d '\r' | grep -iE "^HTTP|strict|content-type|cache-control|set-cookie|location|x-robots" ; curl -s -o /dev/null -w "   http address: %{http_code}, goes to %{redirect_url}\n" --max-time 20 http://cin-checker-inky.vercel.app/; echo "=== the repository page as a stranger"; curl -s -o /dev/null -w "   %{http_code} https://github.com/pratham26-sr/cin-checker\n" --max-time 25 https://github.com/pratham26-sr/cin-checker
echo "=== does Production code contain anything of the lookup?"; git grep -nEi "fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|/api/|process\.env|DATA_GOV|data\.gov|import\(" main -- public scripts package.json | cut -c1-200; echo "(end of list)"; git ls-tree -r --name-only main | grep -E "^(api|src)/|vercel\.json|\.env" ; echo "dependencies: $(git show main:package.json | grep -cE '"(dev|peer|optional)?[dD]ependencies"')"
```

**description:** `Check the two hits, compare the live site with main and look for lookup code or exposed files`

**timeout:** `240000`

</details>

<details>
<summary>Output of tool call 1071 · 00:14:40</summary>

```text
=== the SECRET in the test file on main
18:const SECRET = "MADE-UP SECRET";
32:  for (const name of ["secret.js", ".env", "outside/secret.js"]) await writeFile(join(folder, name), SECRET);
=== the 40-character text in the architecture document (hosting-test only)
342:14 | [Chromium source: `ShouldResendRequest()`](https://github.com/chromium/chromium/blob/fd974def10e5a1f9e535294afbd949de2be03316/net/http/http_network_transaction.cc#L2
=== the live site: every file compared with main
   identical index.html
   identical styles.css
   identical js/app.js
   identical js/codes.js
   identical js/identifiers.js
   identical js/list.js
   identical js/results.js
=== what else can be opened on the live site
   404 /api/lookup
   404 /api/hosting-check
   404 /api
   404 /js/lookup.js
   404 /.env
   404 /.git/config
   404 /.git/HEAD
   404 /package.json
   404 /README.md
   404 /CLAUDE.md
   404 /docs/requirements.md
   404 /ai-chats/
   404 /tests/
   404 /scripts/dev-server.js
   404 /src/register.js
   404 /vercel.json
   404 /.vercel/project.json
=== opening the page as a stranger
HTTP/1.1 200 OK
Cache-Control: public, max-age=0, must-revalidate
Content-Type: text/html; charset=utf-8
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
   http address: 308, goes to https://cin-checker-inky.vercel.app/
=== the repository page as a stranger
   200 https://github.com/pratham26-sr/cin-checker
=== does Production code contain anything of the lookup?
main:public/js/identifiers.js:2:// Use only plain JavaScript here: no document, no process.env, no secrets.
main:scripts/dev-server.js:10:const PORT = Number(process.env.PORT ?? 3000); // the tests use 0, which means any free port
(end of list)
src/.gitkeep
dependencies: 0
```

</details>

<details>
<summary>Tool call 1072 · Bash: Compare the live validation rules with an independent version written from the documents · 00:14:59</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cat > "$S/independent.mjs" <<'EOF'
// An independent check of the LIVE rules. The expected answers are written here from docs/requirements.md (sections 2 to 5), not from the code.
import fs from "node:fs"; import { checkList } from "./live/js/list.js"; import { getDetails, getStatus } from "./live/js/results.js"; import { STATES, COMPANY_TYPES } from "./live/js/codes.js"; import { currentYearInIndia } from "./live/js/identifiers.js";
const doc = fs.readFileSync(new URL("./main/docs/requirements.md", import.meta.url), "utf8").replace(/\r/g, ""), part = (a, b) => doc.slice(doc.indexOf(a), doc.indexOf(b)), YEAR = 2026;
let bad = 0; const fail = (what, x) => { if (++bad <= 25) console.log("   WRONG:", what, JSON.stringify(x)?.slice(0, 400)); };
// 1. The code tables in the documents and on the live page
const rows = (text) => text.split("\n").filter((l) => /^\| /.test(l) && !/Codes|---|Meaning/.test(l)).map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
const states = {}; for (const r of rows(part("### 4.3 Known", "Source: [R 2.3, 11.12]"))) for (let i = 0; i < r.length; i += 2) if (r[i]) for (const code of r[i].split(", ")) states[code] = r[i + 1];
const types = {}; for (const r of rows(part("### 4.4 Known", "Source: [R 2.4]"))) for (let i = 0; i < r.length; i += 2) if (r[i]) types[r[i]] = r[i + 1];
const sameTable = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
console.log(`1. codes: ${Object.keys(states).length} state codes ${sameTable(states, STATES) ? "match" : "DO NOT MATCH"} the document, ${Object.keys(types).length} company types ${sameTable(types, COMPANY_TYPES) ? "match" : "DO NOT MATCH"} it`);
// 2. My own version of the rules
const strip = (s) => { const c = [...s], blank = (x) => /^[\s\p{Cc}\p{Cf}]$/u.test(x); while (c.length && blank(c[0])) c.shift(); while (c.length && blank(c.at(-1))) c.pop(); return c.map((x) => (x >= "a" && x <= "z" ? x.toUpperCase() : x)).join(""); };
const dig = (s) => [...s].every((c) => c >= "0" && c <= "9"), let_ = (s) => [...s].every((c) => c >= "A" && c <= "Z"), dash = (c) => /^[\p{Pd}\u2212]$/u.test(c);
const isLlpin = (s) => { const c = [...s]; return c.length === 8 && let_(c.slice(0, 3).join("")) && c[3] === "-" && dig(c.slice(4).join("")); };
function cinCodes(s) { const c = [...s], out = []; if (c.length !== 21) out.push("CIN_LENGTH"); if (c.some((x) => !dig(x) && !let_(x))) out.push("CIN_CHARACTERS"); if (c.length !== 21) return out; const at = (a, b) => c.slice(a - 1, b).join("");
  if (!["L", "U"].includes(at(1, 1))) out.push("CIN_LISTING"); if (!dig(at(2, 6))) out.push("CIN_INDUSTRY"); if (!let_(at(7, 8))) out.push("CIN_STATE"); if (!dig(at(9, 12))) out.push("CIN_YEAR"); if (!let_(at(13, 15))) out.push("CIN_TYPE"); if (!dig(at(16, 21))) out.push("CIN_NUMBER"); return out; }
function expected(line) { const s = strip(line), c = [...s], n = c.length, words = s.split(/\s+/).filter((w) => isLlpin(w) || cinCodes(w).length === 0).length;
  if (n > 100) return ["UNKNOWN", ["TOO_LONG"]]; if (s.includes(",") || s.includes(";") || words > 1) return ["UNKNOWN", ["MULTIPLE_ON_LINE"]]; if (isLlpin(s)) return ["LLPIN", []]; if (n === 21) return ["CIN", cinCodes(s)];
  const middle = c.slice(3, -4), wrongMiddle = n >= 7 && let_(c.slice(0, 3).join("")) && dig(c.slice(-4).join("")) && (middle.filter(dash).length <= 1) && middle.every((x) => dash(x) || /^\s$/u.test(x)); if (wrongMiddle) return ["LLPIN", ["LLPIN_HYPHEN"]]; if (n <= 10 && c.some(dash)) return ["LLPIN", ["LLPIN_FORMAT"]];
  if (((c[0] === "L" || c[0] === "U") && c[1] && dig(c[1])) || (n >= 18 && n <= 24 && c.some(let_) && c.some(dig))) return ["CIN", cinCodes(s)]; if (n === 6 && c[0] === "F" && dig(c.slice(1).join(""))) return ["FOREIGN", ["FOREIGN_NOT_SUPPORTED"]]; return ["UNKNOWN", ["NOT_RECOGNISED"]]; }
function compare(line) { const { error, entries } = checkList(line, YEAR); const s = strip(line); if (s === "") { if (error?.code !== "EMPTY_INPUT") fail("blank line", line); return null; } const e = entries[0], [kind, codes] = expected(line);
  if (e.kind !== kind || JSON.stringify(e.errors.map((x) => x.code)) !== JSON.stringify(codes) || e.valid !== (codes.length === 0)) { fail("answer", { line, got: [e.kind, e.errors.map((x) => x.code)], want: [kind, codes] }); return kind; }
  if (e.errors.some((x) => !x.message || /undefined|null|NaN|\[object/.test(x.message.replaceAll(s, "")))) fail("message", [line, e.errors]);
  const d = Object.fromEntries(getDetails(e).map((x) => [x.label, x])); if (getStatus(e).label !== (e.valid ? "Valid format" : kind === "FOREIGN" ? "Not supported" : "Invalid format")) fail("status", line);
  if (e.valid && kind === "CIN") { const st = s.slice(6, 8), ty = s.slice(12, 15), yr = s.slice(8, 12), want = ["Company", s[0] === "L" ? "Listed" : "Unlisted", states[st] ?? `Not known (code ${st})`, yr, types[ty] ?? `Not known (code ${ty})`], got = ["Company or LLP", "Listing", "State", "Year of incorporation", "Company type"].map((l) => d[l]?.value); if (JSON.stringify(got) !== JSON.stringify(want)) fail("decoded", { line, got, want });
    const w = [...(states[st] ? [] : ["UNKNOWN_STATE_CODE"]), ...(+yr > YEAR ? ["FUTURE_YEAR"] : []), ...(+yr < 1850 ? ["VERY_OLD_YEAR"] : []), ...(types[ty] ? [] : ["UNKNOWN_TYPE_CODE"])]; if (JSON.stringify(e.warnings.map((x) => x.code)) !== JSON.stringify(w)) fail("warnings", { line, got: e.warnings.map((x) => x.code), want: w }); }
  if (e.valid && kind === "LLPIN" && JSON.stringify(Object.values(d).map((x) => x.value)) !== JSON.stringify(["LLP", "Not applicable to LLPs", "Not available", "Not available", "LLP"])) fail("LLP details", d); return `${kind}${e.valid ? " valid" : ""}`; }
// 3. Every combination of listing, state and type, then random damage
const tally = {}; const count = (k) => { tally[k] = (tally[k] ?? 0) + 1; }; let n = 0; for (const l of ["L", "U"]) for (const s of [...Object.keys(states), "CG", "ZZ", "XX"]) for (const t of [...Object.keys(types), "ULL", "FLC", "PLN", "XYZ"]) for (const y of ["0000", "1849", "1850", "1973", "2026", "2027", "9999"]) { count(compare(`${l}17110${s}${y}${t}019786`)); n++; }
let seed = 20261231; const rnd = (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return Math.floor(seed / 4294967296 * k); }, pick = (a) => a[rnd(a.length)]; const odd = ["O", "I", "0", "1", "l", "a", "-", "–", "—", "−", " ", "\t", "\u00a0", "\u200b", "\ufeff", ",", ";", ".", "_", "/", "é", "ß", "Ａ", "٣", "😀", "<", "&", "\"", "'", "\u2800", "\u3164", "\u202e", "F", "Z", "9"];
const bases = ["L17110MH1973PLC019786", "U74999DL2020PTC123456", "AAA-1234", "ABC-0001", "AAA1234", "F06315", "hello", "L17110MH1973PLC019786 AAA-1234", ""]; const RANDOM = 400_000;
for (let i = 0; i < RANDOM; i++) { const c = [...pick(bases)]; for (let k = rnd(4); k > 0; k--) { const p = rnd(c.length + 1); const how = rnd(3); if (how === 0) c.splice(p, 0, pick(odd)); else if (how === 1) c.splice(p, 1); else if (c.length) c[Math.min(p, c.length - 1)] = pick(odd); } count(compare(c.join(""))); n++; }
console.log(`2. ${n.toLocaleString("en-US")} numbers compared with my own version of the rules: ${bad} different. Kinds seen: ${JSON.stringify(tally)}`);
// 4. Real, well-known companies: what their public CINs say
const real = [["L17110MH1973PLC019786", "Listed", "Maharashtra", "1973", "Public limited company"], ["L85110KA1981PLC013115", "Listed", "Karnataka", "1981", "Public limited company"], ["L22210MH1995PLC084781", "Listed", "Maharashtra", "1995", "Public limited company"], ["L40101DL1975GOI007966", "Listed", "Delhi", "1975", "Union government company"], ["L16005WB1910PLC001985", "Listed", "West Bengal", "1910", "Public limited company"], ["L85195TG1984PLC004507", "Listed", "Telangana", "1984", "Public limited company"], ["L15140MH1933PLC002030", "Listed", "Maharashtra", "1933", "Public limited company"], ["L23201MH1959GOI011388", "Listed", "Maharashtra", "1959", "Union government company"]];
for (const [cin, ...want] of real) { const got = getDetails(checkList(cin, YEAR).entries[0]).slice(1).map((x) => x.value); if (JSON.stringify(got) !== JSON.stringify(want)) fail("real company", { cin, got, want }); } console.log(`3. ${real.length} well-known listed companies decoded as expected`);
// 5. Limits, duplicates, line endings, speed
const L = (t) => checkList(t, YEAR), list = (k) => Array.from({ length: k }, (_, i) => `U74999DL2020PTC${String(i).padStart(6, "0")}`);
const t = []; t.push(["empty", L("").error?.code === "EMPTY_INPUT"], ["only blank lines", L(" \n\t\r\n\u200b\n").error?.code === "EMPTY_INPUT"], ["exactly 50,000", L("A".repeat(50_000)).error === null], ["50,001", L("A".repeat(50_001)).error?.code === "INPUT_TOO_LONG"], ["100 characters is not too long", L("A".repeat(100)).entries[0].errors[0].code === "NOT_RECOGNISED"], ["101 characters is too long", L("A".repeat(101)).entries[0].errors[0].code === "TOO_LONG"],
  ["line numbers count blank lines", JSON.stringify(L("\r\nAAA-1234\r\n\r\naaa-1234\rL1\n").entries.map((e) => [e.line, e.sameAsLine])) === "[[2,null],[4,2],[5,null]]"], ["one bad entry stops nothing", L("hello\nL17110MH1973PLC019786").entries.map((e) => e.valid).join() === "false,true"], ["the original text is kept", L("  aaa-1234 ").entries[0].original === "  aaa-1234 "]);
const big = list(2272).join("\n"), began = performance.now(), many = L(big); const ms = performance.now() - began; t.push([`2,272 numbers (${big.length} characters)`, many.entries.length === 2272 && many.entries.every((e) => e.valid)]);
t.push(["New Year in India: 31 Dec 2026, 18:29 UTC is 2026 and 18:30 UTC is 2027", currentYearInIndia(new Date("2026-12-31T18:29:59Z")) === 2026 && currentYearInIndia(new Date("2026-12-31T18:30:00Z")) === 2027]);
for (const [name, good] of t) if (!good) fail("limit", name); console.log(`4. ${t.length} limits and edge cases: ${t.filter(([, g]) => g).length} right. 2,272 numbers checked in ${ms.toFixed(0)} ms`); console.log(bad ? `\n${bad} PROBLEMS` : "\nno problems");
EOF
node "$S/independent.mjs"
```

**description:** `Compare the live validation rules with an independent version written from the documents`

**timeout:** `240000`

</details>

<details>
<summary>Output of tool call 1072 · 00:15:10</summary>

```text
1. codes: 47 state codes match the document, 10 company types match it
2. 409,800 numbers compared with my own version of the rules: 0 different. Kinds seen: {"CIN valid":33417,"null":30646,"CIN":87312,"FOREIGN":12657,"UNKNOWN":140378,"LLPIN":80466,"LLPIN valid":24924}
3. 8 well-known listed companies decoded as expected
4. 11 limits and edge cases: 11 right. 2,272 numbers checked in 18 ms

no problems
```

</details>

**Progress note · 00:15:18**

The live files match `main`, and the live rules agree with my independent version on all 409,800 numbers. I'm now testing the live page in Chrome like a visitor, with tricky numbers, very long input, no connection, and screens from phones to large monitors.



<details>
<summary>Tool call 1073 · Bash: Test the live Production page in Chrome with tricky input, offline, by keyboard and at ten screen sizes · 00:16:13</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cat > "$S/live-page.mjs" <<'EOF'
// Uses the LIVE Production page in Chrome. Only the page's own files may load; every other request is blocked and recorded.
import { spawn } from "node:child_process"; import fs from "node:fs"; import { fileURLToPath } from "node:url";
const BASE = "https://cin-checker-inky.vercel.app", here = (n) => fileURLToPath(new URL(n, import.meta.url)), wait = (ms) => new Promise((r) => setTimeout(r, ms)), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let passed = 0, failed = 0; const ok = (name, good, seen = "") => { good ? passed++ : failed++; console.log(`   ${good ? "ok  " : "FAIL"} ${name}${good ? "" : `  -> ${JSON.stringify(seen)?.slice(0, 900)}`}`); };
const profile = here(`./chrome-${process.pid}`), chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-component-update", "--disable-sync", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const address = await new Promise((res, rej) => { let t = ""; chrome.stderr.on("data", (p) => { t += p; const f = t.match(/ws:\/\/\S+/); if (f) res(f[0]); }); setTimeout(() => rej(new Error("Chrome did not start")), 20_000); });
const socket = new WebSocket((await (await fetch(`http://127.0.0.1:${new URL(address).port}/json`)).json()).find((t) => t.type === "page").webSocketDebuggerUrl); await new Promise((r) => { socket.onopen = r; });
let lastId = 0; const waiting = new Map(), on = {}; const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++lastId; waiting.set(id, { resolve, reject, method }); socket.send(JSON.stringify({ id, method, params })); });
socket.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { const c = waiting.get(m.id); waiting.delete(m.id); m.error ? c.reject(new Error(`${c.method}: ${m.error.message}`)) : c.resolve(m.result); } else on[m.method]?.(m.params); };
const files = [], others = [], problems = []; let loaded;
on["Fetch.requestPaused"] = async ({ requestId, request }) => { const u = new URL(request.url), own = u.origin === BASE && request.method === "GET" && /^\/$|^\/styles\.css$|^\/js\/\w+\.js$/.test(u.pathname); (own ? files : others).push(`${request.method} ${u.host}${u.pathname}`); await send(own ? "Fetch.continueRequest" : "Fetch.failRequest", own ? { requestId } : { requestId, errorReason: "BlockedByClient" }); };
on["Runtime.consoleAPICalled"] = ({ type, args }) => problems.push(`console.${type}: ${args.map((a) => a.value ?? a.description).join(" ")}`); on["Runtime.exceptionThrown"] = ({ exceptionDetails: e }) => problems.push(`exception: ${e.exception?.description ?? e.text}`); on["Log.entryAdded"] = ({ entry }) => problems.push(`${entry.level}: ${entry.text}`); on["Page.loadEventFired"] = () => loaded?.();
let dialogs = 0; on["Page.javascriptDialogOpening"] = async () => { dialogs++; await send("Page.handleJavaScriptDialog", { accept: true }); };
for (const d of ["Page", "Runtime", "Network", "Log"]) await send(`${d}.enable`); await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
const js = async (expression) => { const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text); return result.value; };
const size = (width, height, mobile = false) => send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile });
const open = async () => { const done = new Promise((r) => { loaded = r; }); await send("Page.navigate", { url: `${BASE}/` }); await done; await wait(250); };
const put = async (text) => { await js(`(() => { const b = document.getElementById("identifiers"); b.focus(); b.select(); })()`); if (text === "") await key("Delete", 46); else await send("Input.insertText", { text }); await wait(40); };
const key = async (k, code, text, modifiers = 0) => { await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code: k, windowsVirtualKeyCode: code, modifiers, ...(text ? { text } : {}) }); await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code: k, windowsVirtualKeyCode: code, modifiers }); };
const click = async (id) => { const [x, y] = await js(`(() => { const e = document.getElementById("${id}"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`); for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await wait(120); };
const see = () => js(`(() => { const g = (id) => document.getElementById(id), t = (e) => e ? e.textContent : null, seen = (e) => !!e && !e.hidden && e.getClientRects().length > 0; return { shown: seen(g("results")), heading: t(g("results-heading")), summary: t(g("summary")), error: seen(g("input-error")) ? t(g("input-error")) : null, text: g("identifiers").value, outdated: seen(g("outdated-notice")), progress: t(g("progress")), more: seen(g("more-button")) ? t(g("more-button")) : null, nothing: seen(g("nothing-to-show")), focus: document.activeElement.id,
  entries: [...g("result-list").children].map((li) => ({ line: t(li.querySelector(".result-line")), typed: t(li.querySelector(".result-text")), repeat: t(li.querySelector(".result-repeat")), status: li.querySelector(".result-status").lastChild.textContent, errors: [...li.querySelectorAll(".result-errors li")].map(t), warnings: [...li.querySelectorAll(".result-warnings li")].map(t), details: Object.fromEntries([...li.querySelectorAll(".result-details > div")].map((r) => [t(r.querySelector("dt")), r.querySelector("dd").firstChild.textContent])), notes: [...li.querySelectorAll("small")].map(t) })) }; })()`);
const shot = async (name, clip) => { const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, ...(clip ? { clip } : {}) }); fs.writeFileSync(here(`./out/${name}.png`), Buffer.from(data, "base64")); };
const check = async (text) => { await put(text); await click("check-button"); return see(); };
const FIELDS = ["Company or LLP", "Listing", "State", "Year of incorporation", "Company type"];
async function end(code) { try { await send("Browser.close"); } catch { /* closed */ } socket.close(); chrome.kill(); await wait(800); fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); process.exit(code); }

try {
  console.log("1. First visit"); await size(1366, 768); await open(); let now = await see();
  const first = await js(`(() => { const b = document.getElementById("identifiers"), top = (id) => document.getElementById(id).getBoundingClientRect().bottom; return { title: document.title, lang: document.documentElement.lang, label: b.labels[0]?.textContent, h1: [...document.querySelectorAll("h1")].map((h) => h.textContent), checkVisible: top("check-button") <= innerHeight, resources: performance.getEntriesByType("resource").length, bytes: Math.round((performance.getEntriesByType("resource").reduce((s, r) => s + r.transferSize, 0) + performance.getEntriesByType("navigation")[0].transferSize) / 1024) }; })()`);
  ok("the page opens with a title, a language, one main heading and a labelled text box; no results yet", first.title && first.lang === "en-IN" && first.h1.length === 1 && first.label === "CINs and LLPINs, one per line" && !now.shown && !now.error, first); ok("the Check button is on the first laptop screen, without scrolling", first.checkVisible, first); console.log(`        page weight: ${first.bytes} KB in ${first.resources + 1} files`); await shot("first-laptop");
  await click("example-button"); await click("check-button"); now = await see(); ok("Try an example, then Check: two valid, one invalid, one warning", now.entries.length === 4 && now.summary === "4 entries: 3 with a valid format, 1 with an invalid format. 1 with a warning.", now.summary);

  console.log("2. The brief's own examples, and the README's table"); now = await check("L17110MH1973PLC019786\nAAA-1234\nAAA-0565\nL17110MH1973PLC01978\nAAA0565");
  ok("the CIN: Company, Listed, Maharashtra, 1973, Public limited company", now.entries[0].status === "Valid format" && same(FIELDS.map((f) => now.entries[0].details[f]), ["Company", "Listed", "Maharashtra", "1973", "Public limited company"]), now.entries[0]);
  ok("the LLPIN: LLP, listing not applicable, state and year not available with the reason", now.entries[1].status === "Valid format" && same(FIELDS.map((f) => now.entries[1].details[f]), ["LLP", "Not applicable to LLPs", "Not available", "Not available", "LLP"]) && same(now.entries[1].notes, ["An LLPIN does not contain this.", "An LLPIN does not contain this."]), now.entries[1]);
  ok("README row 3 and 4 give exactly the messages in the README", same(now.entries.slice(3).map((e) => [e.status, e.errors]), [["Invalid format", ["A CIN has 21 characters. This one has 20."]], ["Invalid format", ["The hyphen is missing. Did you mean AAA-0565?"]]]), now.entries.slice(3));
  now = await check(["U74999DL2020PTC123456", "U74999KA2021OPC123456", "L74899DL1993GOI054155", "U40101KL1980SGC003000", "U85300TN2019NPL123456", "U72900HR2018FTC073000"].join("\n")); console.log("        types: " + now.entries.map((e) => `${e.typed.slice(12, 15)} = ${e.details["Company type"]} (${e.details.Listing}, ${e.details.State}, ${e.details["Year of incorporation"]})`).join("; "));

  console.log("3. Tricky entries: what the page says"); const tricky = ["L17110MH1973PLC01978", "L17110MH1973PLC0197866", "l17110mh1973plc019786", "   L17110MH1973PLC019786\t", "L1711OMH1973PLC019786", "LI7110MH1973PLC019786", "X17110MH1973PLC019786", "017110MH1973PLC019786", "L17110M11973PLC019786", "L17110MH19A3PLC019786", "L17110MH1973P1C019786", "L17110MH1973PLC01978A", "X1711OM119A3P1C01978A", "L17110ZZ1973PLC019786", "L17110MH1973XYZ019786", "U74999DL2099PTC123456", "U74999DL0000PTC123456", "L17110 MH1973PLC019786", "L17110 MH 1973 PLC 019786", "L17110-MH-1973-PLC-019786", "L17110MH1973PLC019786.", "\"L17110MH1973PLC019786\"", "CIN: L17110MH1973PLC019786", "L17110MH1973PLC019786,", "L17110MH1973PLC019786, AAA-1234", "L17110MH1973PLC019786 AAA-1234", "L17110MH1973PLC019786L17110MH1973PLC019786", "L17110MH1973PLC019786 Reliance Industries Limited", "L17110\u200bMH1973PLC019786", "\u200bL17110MH1973PLC019786\u00a0", "Ｌ17110MH1973PLC019786", "aaa-1234", "AAA1234", "AAA 1234", "AAA – 1234", "AAA–1234", "AAA-123", "AAA-12345", "AA-1234", "AAAA-1234", "AAA-12O4", "A1A-1234", "AAA--1234", "AAA_1234", "1234-AAA", "-", "F06315", "Reliance Industries Limited", "27AAACR5055K1Z5", "AAACR5055K", "12345", "😀", "<img src=x onerror=alert(1)>", "=1+1", "A".repeat(150)];
  now = await check(tricky.join("\n")); for (const [i, e] of now.entries.entries()) console.log(`   ${String(i + 1).padStart(2)} ${e.typed.slice(0, 44).padEnd(45)} ${e.status.padEnd(15)} ${[...e.errors, ...e.warnings].join(" / ") || FIELDS.map((f) => e.details[f]).join(", ")}${e.repeat ? ` [${e.repeat}]` : ""}`);
  ok("every entry has an answer, and every invalid one has a reason", now.entries.length === tricky.length && now.entries.every((e) => e.status === "Valid format" || e.errors.length > 0), now.entries.length); ok("pasted code did not run and made no element", dialogs === 0 && !(await js(`!!document.querySelector("#result-list img, #result-list script")`)), dialogs);

  console.log("4. Empty, wrong and very long input"); for (const [name, text, message] of [["an empty box", "", "Enter at least one CIN or LLPIN, one per line."], ["only spaces and blank lines", "  \n\n \t \n", "Enter at least one CIN or LLPIN, one per line."], ["50,001 characters", "A".repeat(50_001), "This text is too long to check. The limit is 50,000 characters."]]) { now = await check(text); ok(`${name}: a clear message, no results, the text stays and the cursor is back in the box`, now.error === message && !now.shown && now.text === text && now.focus === "identifiers", { ...now, text: now.text.length }); }
  now = await check(`${"X".repeat(5_000)}\nL17110MH1973PLC019786`); ok("a line of 5,000 characters: shortened on screen, and the next line still works", now.entries[0].typed.length === 101 && now.entries[0].errors[0] === "This line has 5,000 characters, which is too long for a CIN or LLPIN." && now.entries[1].status === "Valid format", now.entries);
  const many = [...Array.from({ length: 2_250 }, (_, i) => `U74999DL2020PTC${String(i).padStart(6, "0")}`), "hello"].join("\n"); await put(many); const t0 = Date.now(); await click("check-button"); now = await see(); const ms = Date.now() - t0; ok(`2,251 lines at once: first 100 shown in ${ms} ms, including the click`, now.entries.length === 100 && now.progress === "Showing 100 of 2,251" && now.more === "Show 100 more", [now.progress, now.more]); await click("more-button"); now = await see(); ok("Show 100 more adds the next 100", now.entries.length === 200 && now.entries[199].line === "Line 200", now.progress); await click("filter-attention"); now = await see(); ok("Needs attention finds the one bad line, number 2,251", now.entries.length === 1 && now.entries[0].line === "Line 2251", now.entries.length); await click("filter-all");
  await put("AAA-1234"); now = await see(); ok("after editing, the old results are clearly marked", now.outdated && now.heading === "Previous results", now.heading);

  console.log("5. Without any internet connection"); await send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 }); const requests = files.length + others.length; now = await check("L17110MH1973PLC019786\nAAA-1234\nbad"); ok("checking still works, and the page sends nothing", now.entries.length === 3 && now.entries[0].details.State === "Maharashtra" && files.length + others.length === requests, now.entries.length); await send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

  console.log("6. Keyboard only"); await open(); const path = []; for (let i = 0; i < 3; i++) { await key("Tab", 9); path.push(await js("document.activeElement.id")); } ok("Tab goes to the text box, the example button and the Check button", same(path, ["identifiers", "example-button", "check-button"]), path); const ring = await js(`getComputedStyle(document.activeElement).outlineStyle + " " + getComputedStyle(document.activeElement).outlineWidth`); ok(`the selected button has a visible outline (${ring})`, /solid|auto/.test(ring) && !/ 0px/.test(ring), ring);
  await js(`document.getElementById("identifiers").focus()`); await send("Input.insertText", { text: "L17110MH1973PLC019786" }); await key("Tab", 9); await key("Tab", 9); await key("Enter", 13, "\r"); await wait(200); now = await see(); ok("Enter on Check shows the result and moves the keyboard to the results", now.entries.length === 1 && now.focus === "results-heading", now.focus);

  console.log("7. Screen sizes, with short, long and awkward results"); const mixed = ["L17110MH1973PLC019786", "AAA-1234", "X1711OM119A3P1C01978A", "U74999ZZ2099XYZ123456", "AAA – 12O4", "W".repeat(100), "U85300TN2019NPL123456", "\u202eabc\u2800"].join("\n");
  for (const [w, h, mobile] of [[320, 568, true], [344, 882, true], [360, 740, true], [390, 844, true], [430, 932, true], [768, 1024, true], [844, 390, true], [1024, 768, false], [1366, 768, false], [1920, 1080, false]]) { await size(w, h, mobile); await open(); await check(mixed); const m = await js(`(() => { const d = document.documentElement, shown = (e) => e.getClientRects().length > 0, cut = [...document.querySelectorAll("main *, header *, footer *")].filter((e) => shown(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== "visible" && e.clientWidth > 0 && e.id !== "identifiers").map((e) => e.className || e.tagName), out = [...document.querySelectorAll("main *, header *, footer *")].filter((e) => shown(e) && e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.className || e.tagName); return { sideways: d.scrollWidth > d.clientWidth, cut, out, button: Math.min(...[...document.querySelectorAll("button")].filter(shown).map((b) => Math.round(b.getBoundingClientRect().height))), radio: Math.min(...[...document.querySelectorAll(".filter label")].map((b) => Math.round(b.getBoundingClientRect().height))), text: parseFloat(getComputedStyle(document.getElementById("identifiers")).fontSize), smallest: Math.min(...[...document.querySelectorAll("main *, footer *")].filter((e) => shown(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((e) => parseFloat(getComputedStyle(e).fontSize))) }; })()`);
    ok(`${w} x ${h}: no sideways scrolling, nothing cut off, buttons ${m.button} px high, text box ${m.text} px, smallest text ${m.smallest} px`, !m.sideways && !m.cut.length && !m.out.length && m.button >= 44 && m.text >= 16, m); if (w === 360 || w === 768 || w === 1366) await shot(`results-${w}`); }
  await size(1366, 768); await open(); await check(mixed); await send("Emulation.setPageScaleFactor", { pageScaleFactor: 1 }); await js(`document.documentElement.style.fontSize = "200%"`); await wait(100); ok("with text twice as large: no sideways scrolling", await js("document.documentElement.scrollWidth <= document.documentElement.clientWidth")); 

  console.log("8. Colours: is all text easy to read?"); await size(1366, 768); await open(); await check(mixed); await put(mixed + "\n"); const contrast = await js(`(() => { const parse = (c) => { const m = c.match(/[\\d.]+/g).map(Number); return c.startsWith("color(srgb") ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : [m[0], m[1], m[2], m[3] ?? 1]; }, lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }; const low = []; let n = 0, least = 99; for (const e of document.querySelectorAll("body *")) { if (!e.getClientRects().length || ![...e.childNodes].some((x) => x.nodeType === 3 && x.textContent.trim())) continue; let b = e, bg = [255, 255, 255, 1]; while (b) { const c = parse(getComputedStyle(b).backgroundColor); if (c[3] === 1) { bg = c; break; } b = b.parentElement; } const a = lum(parse(getComputedStyle(e).color)), z = lum(bg), r = (Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05); n++; if (r < least) least = r; if (r < 4.5) low.push([e.className || e.tagName, e.textContent.slice(0, 30), r.toFixed(2)]); } return { n, least: least.toFixed(2), low }; })()`); ok(`all ${contrast.n} pieces of text have a contrast of at least 4.5 to 1 (lowest ${contrast.least})`, contrast.low.length === 0, contrast.low);

  console.log("9. Everything together"); ok("the page only ever asked for its own files, and never for an API or another site", others.length === 0, others); ok("no errors in the browser's console", problems.length === 0, problems); console.log(`        files it asked for: ${[...new Set(files)].join(", ").replaceAll("GET cin-checker-inky.vercel.app", "")}`);
} catch (error) { failed++; console.log(`   the script stopped: ${error.stack}`); }
console.log(`\n${passed} of ${passed + failed} passed`); await end(failed ? 1 : 0);
EOF
node "$S/live-page.mjs"
```

**description:** `Test the live Production page in Chrome with tricky input, offline, by keyboard and at ten screen sizes`

**timeout:** `300000`

</details>

<details>
<summary>Output of tool call 1073 · 00:16:45</summary>

```text
1. First visit
   ok   the page opens with a title, a language, one main heading and a labelled text box; no results yet
   ok   the Check button is on the first laptop screen, without scrolling
        page weight: 20 KB in 7 files
   ok   Try an example, then Check: two valid, one invalid, one warning
2. The brief's own examples, and the README's table
   ok   the CIN: Company, Listed, Maharashtra, 1973, Public limited company
   ok   the LLPIN: LLP, listing not applicable, state and year not available with the reason
   ok   README row 3 and 4 give exactly the messages in the README
        types: PTC = Private limited company (Unlisted, Delhi, 2020); OPC = One Person Company (Unlisted, Karnataka, 2021); GOI = Union government company (Listed, Delhi, 1993); SGC = State government company (Unlisted, Kerala, 1980); NPL = Not-for-profit (Section 8) company (Unlisted, Tamil Nadu, 2019); FTC = Private subsidiary of a foreign company (Unlisted, Haryana, 2018)
3. Tricky entries: what the page says
    1 L17110MH1973PLC01978                          Invalid format  A CIN has 21 characters. This one has 20.
    2 L17110MH1973PLC0197866                        Invalid format  A CIN has 21 characters. This one has 22.
    3 l17110mh1973plc019786                         Valid format    Company, Listed, Maharashtra, 1973, Public limited company
    4 L17110MH1973PLC019786                         Valid format    Company, Listed, Maharashtra, 1973, Public limited company [Same as line 3]
    5 L1711OMH1973PLC019786                         Invalid format  Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O?
    6 LI7110MH1973PLC019786                         Invalid format  Positions 2–6 (industry code) must be 5 digits. Found "I7110". Did you mean the number 1 instead of the letter I?
    7 X17110MH1973PLC019786                         Invalid format  Position 1 must be L (listed) or U (unlisted). Found "X".
    8 017110MH1973PLC019786                         Invalid format  Position 1 must be L (listed) or U (unlisted). Found "0".
    9 L17110M11973PLC019786                         Invalid format  Positions 7–8 (state code) must be 2 letters. Found "M1".
   10 L17110MH19A3PLC019786                         Invalid format  Positions 9–12 (year) must be 4 digits. Found "19A3".
   11 L17110MH1973P1C019786                         Invalid format  Positions 13–15 (company type) must be 3 letters. Found "P1C".
   12 L17110MH1973PLC01978A                         Invalid format  Positions 16–21 (registration number) must be 6 digits. Found "01978A".
   13 X1711OM119A3P1C01978A                         Invalid format  Position 1 must be L (listed) or U (unlisted). Found "X". / Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O? / Positions 7–8 (state code) must be 2 letters. Found "M1". / Positions 9–12 (year) must be 4 digits. Found "19A3". / Positions 13–15 (company type) must be 3 letters. Found "P1C". / Positions 16–21 (registration number) must be 6 digits. Found "01978A".
   14 L17110ZZ1973PLC019786                         Valid format    Warning: State code "ZZ" is not in our list. It may be new, so this does not make the CIN invalid.
   15 L17110MH1973XYZ019786                         Valid format    Warning: We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid.
   16 U74999DL2099PTC123456                         Valid format    Warning: The year 2099 is in the future. Check for a typing mistake.
   17 U74999DL0000PTC123456                         Valid format    Warning: The year 0000 is unusually early. Check for a typing mistake.
   18 L17110 MH1973PLC019786                        Invalid format  A CIN has 21 characters. This one has 22. / A CIN has only letters and digits. Found a space at position 7.
   19 L17110 MH 1973 PLC 019786                     Invalid format  A CIN has 21 characters. This one has 25. / A CIN has only letters and digits. Found a space at position 7, a space at position 10, a space at position 15, and 1 more.
   20 L17110-MH-1973-PLC-019786                     Invalid format  A CIN has 21 characters. This one has 25. / A CIN has only letters and digits. Found "-" at position 7, "-" at position 10, "-" at position 15, and 1 more.
   21 L17110MH1973PLC019786.                        Invalid format  A CIN has 21 characters. This one has 22. / A CIN has only letters and digits. Found "." at position 22.
   22 "L17110MH1973PLC019786"                       Invalid format  A CIN has 21 characters. This one has 23. / A CIN has only letters and digits. Found """ at position 1, """ at position 23.
   23 CIN: L17110MH1973PLC019786                    Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   24 L17110MH1973PLC019786,                        Invalid format  Enter one identifier per line, without commas or semicolons.
   25 L17110MH1973PLC019786, AAA-1234               Invalid format  Enter one identifier per line, without commas or semicolons.
   26 L17110MH1973PLC019786 AAA-1234                Invalid format  Enter one identifier per line, without commas or semicolons.
   27 L17110MH1973PLC019786L17110MH1973PLC019786    Invalid format  A CIN has 21 characters. This one has 42.
   28 L17110MH1973PLC019786 Reliance Industries Li  Invalid format  A CIN has 21 characters. This one has 49. / A CIN has only letters and digits. Found a space at position 22, a space at position 31, a space at position 42.
   29 L17110U+200BMH1973PLC019786                   Invalid format  A CIN has 21 characters. This one has 22. / A CIN has only letters and digits. Found an invisible character at position 7.
   30 L17110MH1973PLC019786                         Valid format    Company, Listed, Maharashtra, 1973, Public limited company [Same as line 3]
   31 Ｌ17110MH1973PLC019786                         Invalid format  A CIN has only letters and digits. Found "Ｌ" at position 1. / Position 1 must be L (listed) or U (unlisted). Found "Ｌ".
   32 aaa-1234                                      Valid format    LLP, Not applicable to LLPs, Not available, Not available, LLP
   33 AAA1234                                       Invalid format  The hyphen is missing. Did you mean AAA-1234?
   34 AAA 1234                                      Invalid format  An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 1234". Did you mean AAA-1234?
   35 AAA – 1234                                    Invalid format  An LLPIN has a plain hyphen (-) and no spaces. Found "AAA – 1234". Did you mean AAA-1234?
   36 AAA–1234                                      Invalid format  An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-1234?
   37 AAA-123                                       Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The last part must be 4 digits. Found "123".
   38 AAA-12345                                     Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The last part must be 4 digits. Found "12345".
   39 AA-1234                                       Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA".
   40 AAAA-1234                                     Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AAAA".
   41 AAA-12O4                                      Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The last part must be 4 digits. Found "12O4". Did you mean the number 0 instead of the letter O?
   42 A1A-1234                                      Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "A1A".
   43 AAA--1234                                     Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The middle must be one plain hyphen (-). Found "--".
   44 AAA_1234                                      Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   45 1234-AAA                                      Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "1234". The last part must be 4 digits. Found "AAA".
   46 -                                             Invalid format  An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found nothing. The last part must be 4 digits. Found nothing.
   47 F06315                                        Not supported   This looks like a foreign company number, which this tool does not support.
   48 Reliance Industries Limited                   Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   49 27AAACR5055K1Z5                               Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   50 AAACR5055K                                    Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   51 12345                                         Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   52 😀                                            Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   53 <img src=x onerror=alert(1)>                  Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   54 =1+1                                          Invalid format  This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).
   55 AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA  Invalid format  This line has 150 characters, which is too long for a CIN or LLPIN.
   ok   every entry has an answer, and every invalid one has a reason
   ok   pasted code did not run and made no element
4. Empty, wrong and very long input
   ok   an empty box: a clear message, no results, the text stays and the cursor is back in the box
   ok   only spaces and blank lines: a clear message, no results, the text stays and the cursor is back in the box
   ok   50,001 characters: a clear message, no results, the text stays and the cursor is back in the box
   ok   a line of 5,000 characters: shortened on screen, and the next line still works
   ok   2,251 lines at once: first 100 shown in 206 ms, including the click
   ok   Show 100 more adds the next 100
   ok   Needs attention finds the one bad line, number 2,251
   ok   after editing, the old results are clearly marked
5. Without any internet connection
   ok   checking still works, and the page sends nothing
6. Keyboard only
   ok   Tab goes to the text box, the example button and the Check button
   ok   the selected button has a visible outline (solid 3px)
   ok   Enter on Check shows the result and moves the keyboard to the results
7. Screen sizes, with short, long and awkward results
   ok   320 x 568: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   344 x 882: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   360 x 740: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   390 x 844: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   430 x 932: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   768 x 1024: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   844 x 390: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   1024 x 768: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   1366 x 768: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   1920 x 1080: no sideways scrolling, nothing cut off, buttons 46 px high, text box 16 px, smallest text 13 px
   ok   with text twice as large: no sideways scrolling
8. Colours: is all text easy to read?
   ok   all 136 pieces of text have a contrast of at least 4.5 to 1 (lowest 5.76)
9. Everything together
   ok   the page only ever asked for its own files, and never for an API or another site
   ok   no errors in the browser's console
        files it asked for: /, /styles.css, /js/app.js, /js/identifiers.js, /js/list.js, /js/results.js, /js/codes.js

34 of 34 passed
```

</details>

### Claude · 31 December 2026, 00:16:51 IST

All 34 live checks passed. I'll look at the screenshots myself, because a script can't judge whether a page looks right.

<details>
<summary>Tool call 1074 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\out\first-laptop.png · 00:16:52</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\out\first-laptop.png`

</details>

<details>
<summary>Output of tool call 1074 · 00:16:52</summary>

*[Image: image/png, 216 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Tool call 1075 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\out\results-1366.png · 00:16:53</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\out\results-1366.png`

</details>

<details>
<summary>Output of tool call 1075 · 00:16:53</summary>

*[Image: image/jpeg, 364 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Automatic message from Claude Code · 00:16:53</summary>

```text
[Image: original 1351x2730, displayed at 1275x2576. Multiply coordinates by 1.06 to map to original image.]
```

</details>

<details>
<summary>Tool call 1076 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\out\results-360.png · 00:16:53</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\audit\out\results-360.png`

</details>

<details>
<summary>Output of tool call 1076 · 00:16:53</summary>

*[Image: image/png, 312 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Automatic message from Claude Code · 00:16:53</summary>

```text
[Image: original 720x9630, displayed at 193x2576. Multiply coordinates by 3.73 to map to original image.]
```

</details>

<details>
<summary>Tool call 1077 · Bash: Look for newer browser features in the live code and for other installed browsers · 00:16:58</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/live"; echo "=== newer JavaScript and CSS features on the live page, because Safari and Firefox are untested"; grep -noE "\(\?<[=!][^)]*\)|/[a-z]*v[a-z]*\b(?=[;,)])|\\\\p\{[A-Za-z_]+\}|\.at\(|replaceAll|structuredClone|toSorted|groupBy|ariaHidden|replaceChildren|\?\?|\?\.|import\(|await " js/*.js | sort | uniq -c | sort -rn | awk '{$1=$1};1' | cut -c1-110 | awk -F: '{print $1": "$3}' | sort | uniq -c; echo "--- CSS"; grep -noE "@layer|@container|:has\(|color-mix\([^;]*|oklch|@media[^{]*|&[ :.]|dvh|text-wrap[^;]*|field-sizing[^;]*|:is\(|:where\(|gap:|clamp\([^;]*|@supports[^{]*|scrollbar-gutter|accent-color|overflow-wrap: anywhere" styles.css | cut -d: -f2- | sort | uniq -c | sort -rn | head -30
echo "=== other browsers on this computer"; ls -d "/c/Program Files/Mozilla Firefox" "/c/Program Files (x86)/Microsoft/Edge/Application" 2>/dev/null; echo "(end)"
```

**description:** `Look for newer browser features in the live code and for other installed browsers`

</details>

<details>
<summary>Output of tool call 1077 · 00:17:01</summary>

```text
=== newer JavaScript and CSS features on the live page, because Safari and Firefox are untested
      1 1 js/app.js: ?.
      1 1 js/app.js: ariaHidden
      2 1 js/app.js: await
      2 1 js/app.js: replaceChildren
      1 1 js/identifiers.js: ?.
      3 1 js/identifiers.js: ??
      2 1 js/identifiers.js: \p{Cc}
      2 1 js/identifiers.js: \p{Cf}
      3 1 js/identifiers.js: \p{Pd}
      2 1 js/results.js: ??
      1 1 js/results.js: \p{Cc}
      1 1 js/results.js: \p{Cf}
      1 1 js/results.js: \p{Default_Ignorable_Code_Point}
      1 1 js/results.js: \p{Z}
      1 2 js/identifiers.js: \p{Pd}
--- CSS
      9 gap:
      5 overflow-wrap: anywhere
      1 text-wrap: balance
      1 clamp(1.9rem, 1.3rem + 2.8vw, 3.1rem)
      1 accent-color
      1 @media block at the end adapts them. */
      1 @media (min-width: 44rem) 
=== other browsers on this computer
/c/Program Files (x86)/Microsoft/Edge/Application
(end)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 00:17:39**

Screenshots check out on laptop and phone. I still need to confirm how Production is configured on Vercel, whether your chat history contains the API key, and that this audit made no changes.



<details>
<summary>Tool call 1078 · PowerShell: Read which commit Production runs and how the project is set up, without changing anything · 00:17:42</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
$raw = vercel api "/v13/deployments/cin-checker-inky.vercel.app" --scope first-byte3 --non-interactive 2>$null | Out-String
$d = $raw.Substring($raw.IndexOf('{')) | ConvertFrom-Json
"live site: commit " + $d.meta.githubCommitSha.Substring(0,7) + ", branch " + $d.meta.githubCommitRef + ", " + $d.readyState + ", target " + $d.target
$raw = vercel api "/v9/projects/cin-checker" --scope first-byte3 --non-interactive 2>$null | Out-String
$p = $raw.Substring($raw.IndexOf('{')) | ConvertFrom-Json
"connected to: " + $p.link.type + " " + $p.link.org + "/" + $p.link.repo + ", production branch: " + $p.link.productionBranch
"framework: [" + $p.framework + "], build command: [" + $p.buildCommand + "], output folder: [" + $p.outputDirectory + "], install command: [" + $p.installCommand + "]"
"login needed for: " + $p.ssoProtection.deploymentType + " (this never includes the main production address)"
"variables: " + (($p.env | ForEach-Object { $_.key + ' for ' + ($_.target -join '+') }) -join '; ')
"headless Chrome left: " + @(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -match '--headless' }).Count
exit 0
```

**description:** `Read which commit Production runs and how the project is set up, without changing anything`

</details>

<details>
<summary>Output of tool call 1078 · 00:17:54</summary>

```text
live site: commit be87d0a, branch main, READY, target production
connected to: github pratham26-sr/cin-checker, production branch: main
framework: [], build command: [], output folder: [], install command: []
login needed for: all_except_custom_domains (this never includes the main production address)
variables: DATA_GOV_IN_API_KEY for preview
headless Chrome left: 0
```

</details>

<details>
<summary>Tool call 1079 · Bash: Check the chat records for the key, confirm nothing changed and show the final Git state · 00:17:54</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cat > "$S/chat-key.mjs" <<'EOF'
// Read only. Counts the API key in the chat records. Prints numbers only, never the key.
import fs from "node:fs"; import path from "node:path";
const key = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim(); const forms = [key, key.slice(0, 16), key.slice(-16), encodeURIComponent(key), Buffer.from(key).toString("base64").replace(/=+$/, "").slice(0, 24)];
const root = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker"; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const groups = { "chat record of this project": walk(root), "trial export": walk("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/ai-chats") };
for (const [name, files] of Object.entries(groups)) { let hits = 0, tokens = 0; for (const f of files) { const t = fs.readFileSync(f, "latin1"); if (forms.some((x) => t.includes(x))) hits++; if (/eyJ[\w-]{15,}\.[\w-]{30,}\.[\w-]{20,}/.test(t)) tokens++; } console.log(`${name}: ${files.length} files, ${(files.reduce((s, f) => s + fs.statSync(f).size, 0) / 1e6).toFixed(1)} MB; files with the API key: ${hits}; with a login token: ${tokens}`); }
console.log("conversations (one .jsonl each):", fs.readdirSync(root).filter((f) => f.endsWith(".jsonl")).length);
let mine = 0; for (const line of fs.readFileSync(path.join(root, fs.readdirSync(root).find((f) => f.endsWith(".jsonl"))), "utf8").split("\n")) { let r; try { r = JSON.parse(line); } catch { continue; } if (r.type !== "user" || r.isMeta || r.isSidechain || r.isCompactSummary) continue; const c = r.message?.content; if (Array.isArray(c) && c.some((b) => b.type === "tool_result")) continue; const t = (typeof c === "string" ? c : (c ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n")).replace(/<(ide_[a-z_]+|system-reminder)>[\s\S]*?<\/\1>/g, "").trim(); if (t && !/^(This session is being continued|\[SYSTEM NOTIFICATION|<task-notification)/.test(t)) mine++; } console.log("messages from the developer so far:", mine);
EOF
node "$S/chat-key.mjs"
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo "=== did the audit change anything?"; sha256sum -c "$S/before.sha" 2>/dev/null | grep -vc ': OK$' | sed 's/^/   project files changed: /'; sha256sum -c "$S/private-before.sha" 2>/dev/null | grep -vc ': OK$' | sed 's/^/   .env, Git index, branches changed: /'
echo "=== final state"; date "+%d %b %Y %H:%M"; git status --short --branch; echo "staged: $(git diff --cached --name-only | wc -l), stashes: $(git stash list | wc -l)"; for r in HEAD main origin/main hosting-test origin/hosting-test; do printf "   %-20s %s  %s\n" "$r" "$(git rev-parse --short $r)" "$(git log -1 --format=%s $r)"; done; echo "GitHub now:"; git ls-remote --heads origin | cut -c1-7,41-; echo "is any of hosting-test in main? $(git log --oneline main..hosting-test | wc -l) commits only on hosting-test; $(git log --oneline hosting-test..main | wc -l) only on main"
echo "=== exact lines on main that do not describe Production"; git show main:README.md | sed -n '93p'; git show main:docs/architecture.md | sed -n '5p;10,13p;62p;65p;67p;72p;92p;111p;174p' | cut -c1-230; git show main:docs/requirements.md | sed -n '79p;567p' | cut -c1-200
```

**description:** `Check the chat records for the key, confirm nothing changed and show the final Git state`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1079 · 00:18:07</summary>

```text
chat record of this project: 54 files, 89.7 MB; files with the API key: 2; with a login token: 0
trial export: 2 files, 0.2 MB; files with the API key: 0; with a login token: 0
conversations (one .jsonl each): 1
messages from the developer so far: 82
=== did the audit change anything?
   project files changed: 0
   .env, Git index, branches changed: 0
=== final state
31 Dec 2026 00:18
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
staged: 0, stashes: 0
   HEAD                 a3d0a1a  feat: space out register requests
   main                 be87d0a  docs: add README
   origin/main          be87d0a  docs: add README
   hosting-test         a3d0a1a  feat: space out register requests
   origin/hosting-test  a3d0a1a  feat: space out register requests
GitHub now:
a3d0a1a	refs/heads/hosting-test
be87d0a	refs/heads/main
is any of hosting-test in main? 3 commits only on hosting-test; 0 only on main
=== exact lines on main that do not describe Production
The documents in `docs/` also describe a planned register lookup, which is not part of the app yet.
| Status | **Approved.** 29 December 2026. Hosting in Mumbai depends on the early hosting test |
The application has two parts:

1. **A web page** that validates and decodes identifiers inside the visitor's browser.
2. **One small backend function** that looks up valid identifiers in the government register.
│       ├── results.js      Combines decoded and register details
│   └── lookup.js           The backend function: checks the request, returns results
│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
└── vercel.json             Hosting region and time limit
- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
- Lookup of correctly formed identifiers in the register
**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
```

</details>

**Progress note · 00:18:13**

An earlier check found no API key in the chat record, but the key now shows up in 2 files. I'm locating those files next, without printing the key.



<details>
<summary>Tool call 1080 · Bash: Find where the API key appears in the chat record, with the key itself hidden · 00:18:22</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cat > "$S/chat-key-where.mjs" <<'EOF'
// Read only. Says where the API key is in the chat records. Every form of the key is replaced before anything is printed.
import fs from "node:fs"; import path from "node:path";
const key = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const forms = { "the whole key": key, "its first 16 characters": key.slice(0, 16), "its last 16 characters": key.slice(-16), "the key as base64": Buffer.from(key).toString("base64").replace(/=+$/, "").slice(0, 24) };
const hide = (t) => { let s = t; for (const f of [key, ...Object.values(forms)]) s = s.split(f).join("[KEY]"); for (let n = key.length; n >= 8; n--) for (let i = 0; i + n <= key.length; i++) if (n >= 8) s = s.split(key.slice(i, i + n)).join("[PART OF KEY]"); return s; };
const root = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker"; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const ist = (t) => t ? new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Kolkata", hour12: false }) : "no time";
console.log(`the key has ${key.length} characters`);
for (const f of walk(root)) { const text = fs.readFileSync(f, "utf8"); const found = Object.entries(forms).filter(([, v]) => text.includes(v)).map(([n]) => n); if (!found.length) continue; const st = fs.statSync(f);
  console.log(`\n=== ${path.relative(root, f)} (${(st.size / 1e6).toFixed(2)} MB, last changed ${ist(st.mtimeMs)}): contains ${found.join(", ")}`);
  text.split("\n").forEach((line, i) => { const here = Object.entries(forms).filter(([, v]) => line.includes(v)).map(([n]) => n); if (!here.length) return; let r = null; try { r = JSON.parse(line); } catch { /* plain text */ }
    const at = line.indexOf(forms[here[0].startsWith("the whole") ? "the whole key" : here[0]]); const kinds = r ? (Array.isArray(r.message?.content) ? r.message.content.map((b) => `${b.type}${b.name ? `:${b.name}` : ""}`).join("+") : typeof r.message?.content) : "text"; const times = line.split(key).length - 1;
    console.log(`  line ${i + 1}: ${r ? `type ${r.type}${r.subtype ? `/${r.subtype}` : ""}${r.isMeta ? " (meta)" : ""}${r.attachment?.type ? ` attachment ${r.attachment.type}` : ""}, ${ist(r.timestamp)}, content ${kinds}, ${r.isSidechain ? "helper agent" : "main conversation"}` : "plain text"}; ${here.join(", ")}; whole key ${times} time(s)\n      around it: ${hide(line.slice(Math.max(0, at - 260), at + 200)).replace(/\s+/g, " ")}`); }); }
EOF
node "$S/chat-key-where.mjs" | cut -c1-1200
```

**description:** `Find where the API key appears in the chat record, with the key itself hidden`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1080 · 00:18:28</summary>

```text
the key has 56 characters

=== 3c759f69-3eb9-4efb-8191-9ae5bbc523eb\subagents\agent-a5aaf9fe24806308b.jsonl (0.21 MB, last changed 29/12/2026, 11:33:49): contains its first 16 characters
  line 29: type user, 29/12/2026, 11:33:14, content tool_result, helper agent; its first 16 characters; whole key 0 time(s)
      around it: ](https://data.gov.in/help/how-use-datasets-apis). Once you get your API key, you can validate it as follows (only need to do this once per session, this is a sample key from the website for demonstration) :\n\n ##Using a sample key\n register_api_key(\"[KEY][PART OF KEY]dd3946e44ce4aad7209ff7b23ac571b\")\n #> Connected to the internet\n #> The server is online\n #> The API key is valid and you won't have to set it again\n\nOnce you h

=== 3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl (83.90 MB, last changed 31/12/2026, 00:18:27): contains its first 16 characters
  line 3931: type assistant, 30/12/2026, 12:32:38, content tool_use:Bash, main conversation; its first 16 characters; whole key 0 time(s)
      around it: tdout.split('\\n')\nfs=[f for f in fs if f and Path(f).is_file()]\nprint(len(fs),'files; containing the key:',[f for f in fs if key.encode() in Path(f).read_bytes()])\npat=re.compile(rb'(gh[pousr]_[A-Za-z0-9]{20,}|vcp_[A-Za-z0-9]{20,}|BEGIN [A-Z ]*PRIVATE KEY|[KEY]dd[0-9a-f]{20,})')\nprint('token-like text:',[f for f in fs if pat.search(Path(f).read_bytes())])\nprint('key in Git history:', bool(subprocess.run(['git','log','--all','--oneline','-S
  line 3939: type call-started, 30/12/2026, 12:32:49, content undefined, main conversation; its first 16 characters; whole key 0 time(s)
      around it: tdout.split('\\n')\nfs=[f for f in fs if f and Path(f).is_file()]\nprint(len(fs),'files; containing the key:',[f for f in fs if key.encode() in Path(f).read_bytes()])\npat=re.compile(rb'(gh[pousr]_[A-Za-z0-9]{20,}|vcp_[A-Za-z0-9]{20,}|BEGIN [A-Z ]*PRIVATE KEY|[KEY]dd[0-9a-f]{20,})')\nprint('token-like text:',[f for f in fs if pat.search(Path(f).read_bytes())])\nprint('key in Git history:', bool(subprocess.run(['git','log','--all','--oneline','-S
  line 4228: type assistant, 30/12/2026, 13:32:40, content tool_use:Bash, main conversation; its first 16 characters; whole key 0 time(s)
      around it: out.split('\\n') if f and Path(f).is_file()]\nprint(len(fs),'files; with the key:',[f for f in fs if key.encode() in Path(f).read_bytes()],'; token-like:',[f for f in fs if re.search(rb'(gh[pousr]_[A-Za-z0-9]{20,}|vcp_[A-Za-z0-9]{20,}|BEGIN [A-Z ]*PRIVATE KEY|[KEY]dd[0-9a-f]{20,})',Path(f).read_bytes())])\nE\necho \"== files changed in this task\"; git ls-files -co --exclude-standard | sort | xargs -d '\\n' sha256sum > \"$S/fix.after\"; sha256su
  line 4230: type call-started, 30/12/2026, 13:33:04, content undefined, main conversation; its first 16 characters; whole key 0 time(s)
      around it: out.split('\\n') if f and Path(f).is_file()]\nprint(len(fs),'files; with the key:',[f for f in fs if key.encode() in Path(f).read_bytes()],'; token-like:',[f for f in fs if re.search(rb'(gh[pousr]_[A-Za-z0-9]{20,}|vcp_[A-Za-z0-9]{20,}|BEGIN [A-Z ]*PRIVATE KEY|[KEY]dd[0-9a-f]{20,})',Path(f).read_bytes())])\nE\necho \"== files changed in this task\"; git ls-files -co --exclude-standard | sort | xargs -d '\\n' sha256sum > \"$S/fix.after\"; sha256su
```

</details>

**Progress note · 00:18:37**

The 16-character match was a false alarm, since the full key appears zero times and the prefix matches data.gov.in's public sample key. I'm now checking the chat record and Git for any piece unique to your key.



<details>
<summary>Tool call 1081 · Bash: Confirm that no unique piece of the API key is in the chat record or in Git · 00:18:44</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit"; cat > "$S/chat-key-unique.mjs" <<'EOF'
// Read only. Looks for ANY 10 characters in a row from the part of the key that is not shared with the public sample key. Prints numbers only.
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker", key = fs.readFileSync(`${P}/.env`, "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const root = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker"; const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const helper = fs.readFileSync(walk(root).find((f) => f.endsWith("agent-a5aaf9fe24806308b.jsonl")), "utf8"), at = helper.indexOf(key.slice(0, 16)); const sample = /^[0-9a-z]+/i.exec(helper.slice(at))[0]; let shared = 0; while (shared < key.length && key[shared] === sample[shared]) shared++;
console.log(`public sample key: ${sample.length} characters. The first ${shared} are the same as in your key, so ${key.length - shared} characters are unique to you`);
const pieces = []; for (let i = shared; i + 10 <= key.length; i++) pieces.push(key.slice(i, i + 10)); const has = (t) => pieces.some((p) => t.includes(p));
let files = 0, hits = 0; for (const f of [...walk(root), ...walk(`${P}/ai-chats`)]) { files++; if (has(fs.readFileSync(f, "latin1"))) hits++; } console.log(`chat records and trial export: ${files} files, containing any unique piece: ${hits}`);
const git = (a) => execFileSync("git", ["-C", P, ...a], { maxBuffer: 1 << 30, env: { ...process.env, GIT_OPTIONAL_LOCKS: "0" } }); let n = 0, bad = 0; for (const l of git(["cat-file", "--batch-all-objects", "--batch-check=%(objectname) %(objecttype)"]).toString().trim().split("\n")) { const [id, type] = l.split(" "); if (type === "tree") continue; n++; if (has(git(["cat-file", type, id]).toString("latin1"))) bad++; } console.log(`Git, all branches and commits: ${n} files and commits, containing any unique piece: ${bad}`);
EOF
node "$S/chat-key-unique.mjs"; ls -d "$S"/chrome-* 2>/dev/null | wc -l | sed 's/^/temporary Chrome profiles left: /'; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; GIT_OPTIONAL_LOCKS=0 git status --short --branch
```

**description:** `Confirm that no unique piece of the API key is in the chat record or in Git`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1081 · 00:18:52</summary>

```text
public sample key: 56 characters. The first 25 are the same as in your key, so 31 characters are unique to you
chat records and trial export: 56 files, containing any unique piece: 0
Git, all branches and commits: 81 files and commits, containing any unique piece: 0
temporary Chrome profiles left: 0
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

</details>

### Claude · 31 December 2026, 00:19:26 IST

**Verdict: NOT READY FOR SUBMISSION. The app itself is ready, and I found no defects in it.** What's missing is outside the app: the AI chats aren't on GitHub, and I haven't seen a video. The brief says: "Without the AI chats and the video, the project is not reviewed."

I used the copy of the brief you pasted here. I haven't seen FileSure's own page or its "Send your work" tab.

## 1. Mandatory requirements

| Requirement | Met? | Evidence |
|---|---|---|
| Paste a list, one per line | Yes | 2,251 lines worked at once |
| Valid or not, and exactly what is wrong | Yes | I tried 55 tricky entries on the live page, and every invalid one gives a reason |
| Company or LLP | Yes | Correct for both |
| Listing, state, year and type of a CIN | Yes | The live rules matched my own separate version on 409,800 entries |
| The same details for an LLPIN | As far as possible | State and year say "Not available", with the reason. The brief doesn't say what to show |
| Own research into the CIN format | Yes | `docs/research.md`, with sources |
| Empty, wrong or very long input | Yes | Clear messages, and pasted code never runs |
| Phone and laptop | Yes, in Chrome | Ten screen sizes. Real phones, Safari and Firefox are untested |
| Clear and pleasant on first use | Looks good to me | FileSure will judge this |
| Free host, no sign-in | Yes | The live files are identical to `main` |
| Public repository with all code | Yes | A fresh clone starts, and its tests pass: 223 passed, 1 skipped |
| **AI chats in `ai-chats`** | **No** | GitHub has only an empty placeholder |
| **Video** | **Not seen** | About 5 minutes, 10 at most |
| **Sent to FileSure** | **Not yet** | Due tonight, 11:59 PM |

**Lookup and secrets**
- **No lookup in Production:** the page loads only its own seven files, and once loaded it works offline. It needs no API key. `list.js` still prepares a list of numbers to look up, but nothing uses it.
- **No secrets in Git:** I searched every file and commit on both branches.
- **The key match I mentioned was a false alarm.** Your key starts with the same 25 characters as data.gov.in's public sample key. No piece of the part unique to your key is in the chat record or Git.

## 2. Defects and blockers
**Defects in the app:** none found.

**Blockers:**
1. **AI chats:** the trial export has about 14 of your 82 messages. Export last, so nothing is missing. If you used another AI tool, such as ChatGPT to write prompts, those chats are required too.
2. **Video:** still needed, unless you've already recorded it.

**Be ready to explain:** a CIN with an unknown state code (`ZZ`) or a future year (2099) shows "Valid format" with a warning. You approved this because there is no official code list, but a reviewer may expect "invalid".

## 3. Documentation inaccuracies on `main`

| File | Problem |
|---|---|
| [architecture.md](https://github.com/pratham26-sr/cin-checker/blob/main/docs/architecture.md?plain=1#L10) | **Most important.** It describes a backend, `api/lookup.js` and `src/register.js`, which Production doesn't have |
| [requirements.md](https://github.com/pratham26-sr/cin-checker/blob/main/docs/requirements.md?plain=1#L567) | It makes the lookup mandatory for our first version |
| [CLAUDE.md](https://github.com/pratham26-sr/cin-checker/blob/main/CLAUDE.md?plain=1#L50) | Lines 50 and 57 say the page runs only on your computer and hosting hasn't started. Lines 22 and 43 still plan the lookup |
| [README.md](https://github.com/pratham26-sr/cin-checker/blob/main/README.md?plain=1#L93) | Only line 93 is out of date: it calls the lookup "planned". The rest is correct |

These aren't blockers, but I recommend fixing them. Architecture is worth 20 points, and FileSure uses AI to assess submissions.

## 4. Git
- **`main`:** `be87d0a`, the same on GitHub and Production.
- **`hosting-test`:** `a3d0a1a`, the same on GitHub, with 3 commits that aren't in `main`.
- **Working folder:** nothing staged or changed, and this audit changed nothing.

```
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

## 5. What's left, in order
1. Correct the four documents.
2. Record the video, and open the live link on your own phone.
3. Export the chats, check that your messages appear in full, and push them to `main`.
4. Send everything through the "Send your work" tab.

**Shall I prepare the documentation corrections for your review?** They would be short notes in four Markdown files, with no code changes.
