# CIN Checker project setup, part 12

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 15:54:28 IST to 30 December 2026, 16:45:01 IST |
| Contains | 1 user messages, 20 replies, 63 tool calls |

[All conversations](../README.md) · [Part 11](cin-checker-project-setup-part-11.md) · [Part 13](cin-checker-project-setup-part-13.md)

This part continues Claude's work on the last user message of the previous part.

---

### Claude · 30 December 2026, 15:54:28 IST

Now I'll check the exact hint wording in the code, then update `requirements.md`.

<details>
<summary>Tool call 558 · Bash: Read the hint wording in the code and the edit helper · 15:54:31</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -n "Did you mean" public/js/*.js; grep -n -B3 -A14 "function .*[hH]int" public/js/identifiers.js | head -50; echo; node -e '
import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/identifiers.js").then(({checkIdentifier:c})=>{for(const t of ["L1711OMH1973PLC019786","L1711IMH1973PLC019786","L17OIOMH1973PLC019786","L17110MH1973PLC01978O","AAA-O565","AAA-05I5"])console.log(t.padEnd(24),c(t,2026).errors.map(e=>e.message).join(" // "))})'
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; sed '/^edit("public\/js\/app.js"/,$d' "$S/edit1.py"
```

**description:** `Read the hint wording in the code and the edit helper`

</details>

<details>
<summary>Output of tool call 558 · 15:55:14</summary>

```text
public/js/identifiers.js:128:    if (found.includes("O")) message += " Did you mean the number 0 instead of the letter O?";
public/js/identifiers.js:129:    if (found.includes("I")) message += " Did you mean the number 1 instead of the letter I?";
public/js/identifiers.js:266:  return { code: "LLPIN_HYPHEN", message: `${problem} Did you mean ${letters}-${digits}?` };
public/js/identifiers.js:279:    if (last.includes("O")) problems.push("Did you mean the number 0 instead of the letter O?");
public/js/identifiers.js:280:    if (last.includes("I")) problems.push("Did you mean the number 1 instead of the letter I?");

L1711OMH1973PLC019786    Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O?
L1711IMH1973PLC019786    Positions 2–6 (industry code) must be 5 digits. Found "1711I". Did you mean the number 1 instead of the letter I?
L17OIOMH1973PLC019786    Positions 2–6 (industry code) must be 5 digits. Found "17OIO". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?
L17110MH1973PLC01978O    Positions 16–21 (registration number) must be 6 digits. Found "01978O". Did you mean the number 0 instead of the letter O?
AAA-O565                 An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The last part must be 4 digits. Found "O565". Did you mean the number 0 instead of the letter O?
AAA-05I5                 An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The last part must be 4 digits. Found "05I5". Did you mean the number 1 instead of the letter I?
# Replaces exact text, once each, and keeps the file's own line endings.
import io, sys
P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"
def edit(name, pairs):
    raw = io.open(P + name, "rb").read().decode("utf-8"); crlf = "\r\n" in raw; text = raw.replace("\r\n", "\n")
    for old, new in pairs:
        assert text.count(old) == 1, (name, text.count(old), old[:70])
        text = text.replace(old, new)
    io.open(P + name, "wb").write((text.replace("\n", "\r\n") if crlf else text).encode("utf-8")); print("edited", name, "CRLF" if crlf else "LF")
```

</details>

**Progress note · 15:55:39**

Exact wording is confirmed; next I'll update requirements.md, adding Section 10 rows for the new rules and rewriting Section 16.4 as a record only.



<details>
<summary>Tool call 559 · Bash: Update the requirements document and compare section 10 with the code again · 15:56:05</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed '/^edit("public\/js\/app.js"/,$d' edit1.py > edit14.py; cat >> edit14.py <<'E'
D = "docs/requirements.md"
edit(D, [
 ("| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026. Section 16.4 compares the finished register lookup with this document |",
  "| Status | **Approved.** 29 December 2026. Updated on 30 December 2026 with the developer's later decisions. Section 16.4 records what changed. One question about exporting chats is open in section 16.1 |"),
 # Section 3
 ("LIST-11 covers a whole input that is not text | [D] |\n",
  "LIST-11 covers a whole input that is not text | [D] |\n"
  "| IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes** or more than **50 entries**, without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |\n"),
 # Section 6
 ("| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |\n",
  "| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |\n"
  "| API-9 | MUST | Never follow a redirect (a reply that says \"ask this other address instead\"), because that could send the key to another site. Treat it as a connection failure | [D] |\n"),
 ("| Timeout or connection failure | Yes | Register unavailable if the retry fails |\n",
  "| Timeout or connection failure | Yes | Register unavailable if the retry fails |\n"
  "| Redirect to another address | Yes, but only to data.gov.in itself | Register unavailable if the retry fails. The other address is never asked |\n"),
 # Section 8 and 9
 ("and explain: \"The register's date is not usable, so this year comes from the CIN\" | [R 11.14], [D] |",
  "and explain: \"The register's date is not usable, so this year comes from the CIN\". An LLPIN contains no year, so for an LLP show \"Not available\" and explain: \"The register's date is not usable\" | [R 11.14], [D] |"),
 ("stop showing the date in DATA-5, because a newer copy has been published | [D] |",
  "stop showing the date in DATA-5, because a newer copy has been published. **Not built,** which the developer accepted on 30 December 2026 (section 16.4) | [D] |"),
 # Section 10
 ("must be 5 digits. Found \"1711O\". |", "must be 5 digits. Found \"1711O\". Did you mean the number 0 instead of the letter O? |"),
 ("add: \"Did you mean the number 0?\" or \"…1?\"", "add: \"Did you mean the number 0 instead of the letter O?\" or \"Did you mean the number 1 instead of the letter I?\""),
 ("The copy is not live, and some records are missing. |\n| Register unavailable |", "It is a dated copy, and some records are missing. |\n| Register unavailable |"),
 ("| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |",
  "| Register unavailable | The format is valid, but registration information could not be retrieved right now. Try again in a few minutes. |"),
 ("| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |",
  "| Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |"),
 ("| Missing details | We found this record, but some details are missing from the register. |\n",
  "| Missing details | We found this record, but some details are missing from the register. |\n"
  "| Register's date not usable: company | The register's date is not usable, so this year comes from the CIN. |\n"
  "| Register's date not usable: LLP | The register's date is not usable. |\n"),
 ("- **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.\n",
  "- **UX-4 (MUST) [D]** Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.\n"),
 ("This is only for display: validation always uses the original text.\n",
  "This is only for display: validation always uses the original text.\n"
  "- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the \"Register unavailable\" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.\n"),
 # Section 11
 ("| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |\n",
  "| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |\n"
  "| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains mistakes is limited, and an entry that is not valid is repeated only up to 100 characters. Every entry still gets its own result, with its position in the request | [D], numbers proposed (section 16.4) |\n"),
 # Section 14
 ("| T38 | 10 lookups | Never more than 3 at once |\n",
  "| T38 | 10 lookups | Never more than 3 at once |\n"
  "| T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. \"Register unavailable\" |\n"
  "\n**Checking again (UX-4) and waiting too long (UX-10), also simulated:**\n\n"
  "| # | Situation | Expected result |\n|---|---|---|\n"
  "| T89 | Different text is checked while a lookup is running | Only the results for the new text are shown, and the late answer does not change them |\n"
  "| T90 | The same text is checked again after some lookups failed | Only the failed ones are looked up again |\n"
  "| T91 | No answer after 35 seconds, and the user tries again | \"Register unavailable\", and the page can be used again. Trying again does not repeat the lookup. The late answer is shown |\n"),
 ("| T44 | Read every message on the page | Nothing says \"live\" or claims that a company or LLP does not exist |\n",
  "| T44 | Read every message on the page | Nothing says \"live\" or claims that a company or LLP does not exist |\n"
  "| T93 | Send 2,000 and 2,001 bytes, and 50 and 51 entries, straight to the backend (IN-18) | 2,000 bytes and 50 entries are accepted. 2,001 and 51 are refused, with no lookups |\n"
  "| T94 | Send the backend the request that gives the largest reply (SEC-9) | At most 30,000 bytes. Every entry still has its position and what is wrong |\n"),
])
RECORD = '''### 16.4 What changed for the register lookup

Written on 30 December 2026. **This section is only a record.** The current requirements are in the sections above, which already include every change listed here.

**Decided by the developer**

| ID | First approved version, 29 December | Now |
|---|---|---|
| UX-4 | The same submission is not sent twice while it is running. It did not say whether changed text can be checked during a lookup | It can. A number that is being looked up, or already has an answer, is not sent again. Sharing answers between visitors is still deferred (REL-6) |
| UX-10 | Nothing about how long the page waits | 35 seconds. The backend may still be working after that, so a number is not sent again while its request is open |
| OUT-5 | The explanation "so this year comes from the CIN" was for every entry, but an LLPIN contains no year | An LLP shows "Not available", with a shorter explanation |
| DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
| API-9 | Nothing about redirects | Never followed |
| IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
| SEC-9 | No limit for the size of a reply | There must be one. We chose the numbers, see below |

**Messages in section 10**

| Message | First wording | Now |
|---|---|---|
| Not found | "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page says "live" |
| Register unavailable | "…but we could not check the register right now." | "…but registration information could not be retrieved right now." |
| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
| A letter instead of a digit (UX-2) | "Did you mean the number 0?" or "…1?" | "Did you mean the number 0 instead of the letter O?" and the same for 1 and I. Only the wording changed, as UX-1 allows |

**Why one request to the backend has these limits**

| Limit | Why | If a request goes over it |
|---|---|---|
| 2,000 bytes (IN-18) | 50 CINs need about 1,200 | Refused, with no lookups |
| 50 entries (IN-18) | Room for 25 valid numbers and as many mistakes or repeats. T56 has 35. Without it, a very small request could cause a very large reply | Refused, with no lookups |
| 25 different valid numbers (IN-11) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
| 100 characters in one entry (IN-12) | The same rule as on the page | Only that entry is invalid. The others continue (IN-14) |

**Numbers that we chose. The developer has not confirmed them yet**

| Number | What it limits | Why this number |
|---|---|---|
| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so nothing should still be running by then |
| 30,000 bytes | One reply (SEC-9) | The sum of the limits below. The calculation is in [architecture.md](architecture.md), section 5 |
| 5,000 bytes | All explanations of mistakes in one reply | Enough to explain 25 ordinary mistakes in full. After that, a mistake has only its code, such as `CIN_STATE` |
| 100 characters | How much of an entry that is not valid is repeated | The longest entry that we accept (IN-12) |
| 600 bytes | The details of one company or LLP | Those of Reliance take 153. Larger ones must be damaged, and count as a failed lookup |

**Where the requirements leave something open**

| ID | The question | What the application does |
|---|---|---|
| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |
'''
text = io.open(P + D, "rb").read().decode("utf-8"); assert "\r" not in text
start, end = text.index("### 16.4 "), text.index("\n## 17. "); assert text.count("### 16.4 ") == 1
io.open(P + D, "wb").write((text[:start] + RECORD + text[end:]).encode("utf-8")); print("section 16.4 rewritten")
E
python -X utf8 edit14.py && node section10.mjs
```

**description:** `Update the requirements document and compare section 10 with the code again`

</details>

<details>
<summary>Output of tool call 559 · 15:56:15</summary>

```text
edited docs/requirements.md LF
section 16.4 rewritten
31 messages compared, 0 different. Shown by the page but not in section 10: none
UX-2 hint matches: Did you mean the number 0 instead of the letter O?
UX-2 hint matches: Did you mean the number 1 instead of the letter I?
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 15:56:18 IST

Section 10 now matches the page: 31 messages compared, 0 different. Next, check that no old wording is left anywhere outside the record, and that nothing approved was removed by accident.

<details>
<summary>Tool call 560 · Bash: Look for leftover old wording and list every approved line that changed · 15:56:22</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "== old wording, everywhere except research.md and ai-chats"; grep -nE "could not check the register|copy is not live|receiving too many requests right now|number 0\?\"|…1\?" docs/requirements.md docs/architecture.md README.md CLAUDE.md public -r | cut -c1-170
echo; echo "== lines removed or changed since the approved commit, outside 16.4"
git diff -U0 HEAD -- docs/requirements.md | grep -E "^-[^-]" | cut -c1-230
echo; echo "== quoted page texts in sections 3 to 10 that the page does not contain"
node - <<'E'
const fs=require("fs"),P="C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/";const d=fs.readFileSync(P+"docs/requirements.md","utf8");const part=d.slice(d.indexOf("\n## 10. "),d.indexOf("\n## 11. "));
const page=["public/index.html","public/js/app.js","public/js/results.js","public/js/identifiers.js","public/js/list.js"].map(f=>fs.readFileSync(P+f,"utf8")).join("\n");
const quotes=[...part.matchAll(/"([^"\n]{4,120})"/g)].map(m=>m[1]).filter((q)=>!page.includes(q));console.log(quotes.join("\n")||"none");
E
```

**description:** `Look for leftover old wording and list every approved line that changed`

</details>

<details>
<summary>Output of tool call 560 · 15:56:48</summary>

```text
== old wording, everywhere except research.md and ai-chats
docs/requirements.md:862:| Not found | "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke
docs/requirements.md:863:| Register unavailable | "…but we could not check the register right now." | "…but registration information could not be retrieved right now.
docs/requirements.md:864:| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could n
docs/requirements.md:865:| A letter instead of a digit (UX-2) | "Did you mean the number 0?" or "…1?" | "Did you mean the number 0 instead of the letter O?" and the sam

== lines removed or changed since the approved commit, outside 16.4
warning: in the working copy of 'docs/requirements.md', LF will be replaced by CRLF the next time Git touches it
-| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026 |
-| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so 
-| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the 
-| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". |
-**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
-| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
-| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |
-| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |
-1. Does the API work from a free host with servers in India? (REL-5)

== quoted page texts in sections 3 to 10 that the page does not contain
1711O
19A3
01978A
. The last part must be 4 digits. Found 
AAA 0565
Showing 100 of 2,272
Register unavailable
Responsive
```

</details>

**Progress note · 15:57:24**

Only the intended lines changed, UX-4 included, since my search skips lines starting with a dash. Next I'm pulling the exact Vercel wording for architecture.md.



<details>
<summary>Tool call 561 · Bash: Find the exact Vercel statements about time limits and cancellation · 15:57:25</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/web"; grep -nE -i "terminat|504|reaches its limit|exceed" functions_configuring-functions_duration.md | cut -c1-330 | head -12; echo; grep -nE -i "opt-in|disconnect" functions_functions-api-reference.md | cut -c1-260 | head; echo; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cat vercel.json; echo; grep -n "REQUEST_LIMIT\|WAIT_LIMIT\|inOpenRequests" public/js/*.js
```

**description:** `Find the exact Vercel statements about time limits and cancellation`

</details>

<details>
<summary>Output of tool call 561 · 15:57:30</summary>

```text
25:The default duration for Node.js, Bun, and Python functions with [Fluid compute](/docs/fluid-compute) is 300 seconds on every plan. Vercel enables Fluid compute by default. If a function reaches its limit before it responds, Vercel returns [504 FUNCTION\_INVOCATION\_TIMEOUT](/docs/errors/function_invocation_timeout).

110:Request cancellation is opt-in and available only in the Node.js runtime. Enable it to stop long-running work when a client disconnects, for example when a user stops an AI chat response.
114:When the client disconnects, Vercel triggers the [`AbortSignal`](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal) on `request.signal` and can terminate the invocation. This applies to every function matching the configured path, even if your c
120:In `vercel.json`, set `supportsCancellation` to `true` for the [source files](/docs/project-configuration/vercel-json#key-definition) that can stop on disconnect. This example matches the standalone TypeScript handlers below. For Next.js App Router handler
134:In `api/proxy.ts`, pass `request.signal` to `fetch` to cancel the upstream request when the client disconnects. Before running these examples, replace the backend URLs and set the `AUTH_TOKEN` [environment variable](/docs/environment-variables) for your se
176:In `api/cancel-with-cleanup.ts`, register a deferred promise with `waitUntil` before starting the upstream request. On disconnect, `abortPendingTask` calls your backend's cancellation endpoint. Otherwise, settle the promise when the stream finishes, the re

{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["bom1"],
  "functions": {
    "api/hosting-check.js": { "maxDuration": 15 },
    "api/lookup.js": { "maxDuration": 40 }
  }
}

public/js/app.js:8:import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
public/js/app.js:50:const inOpenRequests = new Set();
public/js/app.js:189:  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
public/js/app.js:191:  for (const identifier of needed) inOpenRequests.add(identifier);
public/js/app.js:194:  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
public/js/app.js:197:  for (const identifier of needed) inOpenRequests.delete(identifier);
public/js/lookup.js:8:export const WAIT_LIMIT_MS = 35_000;
public/js/lookup.js:12:export const REQUEST_LIMIT_MS = 60_000;
public/js/lookup.js:19:  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
```

</details>

### Claude · 30 December 2026, 15:57:35 IST

The duration page only says that Vercel answers with an error. My text says that Vercel *stops* the function, so I'll look for a source for that before writing it down.

<details>
<summary>Tool call 562 · Bash: Read Vercel's public documentation on what happens at the time limit · 15:57:37</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/web"; sed -n 14,40p functions_configuring-functions_duration.md | cut -c1-600; echo; for p in errors/function_invocation_timeout functions/limitations; do o="$(echo $p | tr '/' '_').md"; curl -sL --max-time 25 -o "$o" -w "$p: %{http_code} %{content_type} %{size_download} bytes\n" "https://vercel.com/docs/$p.md"; done; echo; head -12 errors_function_invocation_timeout.md; echo ...; grep -nE -i "terminat|stop|longer than|maximum duration|max duration" errors_function_invocation_timeout.md functions_limitations.md | cut -c1-420 | head -20
```

**description:** `Read Vercel's public documentation on what happens at the time limit`

**timeout:** `70000`

</details>

<details>
<summary>Output of tool call 562 · 15:59:47</summary>

```text
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Set `maxDuration` in [your function code or `vercel.json`](#maximum-duration-for-different-runtimes) to limit how many seconds a Vercel Function can run. To [change the project default](#dashboard), open **Settings** > **Functions** in the dashboard.

## Duration limits

The default duration for Node.js, Bun, and Python functions with [Fluid compute](/docs/fluid-compute) is 300 seconds on every plan. Vercel enables Fluid compute by default. If a function reaches its limit before it responds, Vercel returns [504 FUNCTION\_INVOCATION\_TIMEOUT](/docs/errors/function_invocation_timeout).

| Plan       | Default     | Maximum     | Extended maximum (beta)    |
| ---------- | ----------- | ----------- | -------------------------- |
| Hobby      | 300 seconds | 300 seconds | Not available              |
| Pro        | 300 seconds | 800 seconds | 1,800 seconds (30 minutes) |
| Enterprise | 300 seconds | 800 seconds | 1,800 seconds (30 minutes) |

Pro and Enterprise teams can set a project default of up to 800 seconds. To run a function for up to 1,800 seconds (30 minutes), set `maxDuration` on that function and use a [runtime version that supports the beta](#extended-max-duration-beta). The beta excludes [BYOC](/docs/networking/bring-your-own-cloud).

The [Edge runtime has separate streaming limits](/docs/functions/limitations#edge-runtime). For work that spans multiple invocations, [Vercel Workflows](/docs/workflows) can pause and resume tasks across steps.

## Maximum duration for different runtimes

Your framework and runtime determine where to set `maxDuration`.


errors/function_invocation_timeout: 200 text/markdown; charset=utf-8 4101 bytes
functions/limitations: 200 text/markdown; charset=utf-8 20743 bytes

---
title: FUNCTION_INVOCATION_TIMEOUT
description: Fix HTTP 504 FUNCTION_INVOCATION_TIMEOUT errors in Vercel Functions. Check slow requests in Runtime Logs and set maxDuration for long-running tasks.
url: "https://vercel.com/docs/errors/function_invocation_timeout"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "FUNCTION_INVOCATION_TIMEOUT"
related:
  - /docs/functions/limitations
  - /docs/logs/runtime
  - /docs/functions/logs
  - /docs/functions/debug-slow-functions
...
errors_function_invocation_timeout.md:21:Vercel returns `504 FUNCTION_INVOCATION_TIMEOUT` when a Vercel Function reaches its [maximum duration](/docs/functions/limitations#max-duration) before it responds. Check for slow API calls and code paths that never return a response before you raise the limit.
errors_function_invocation_timeout.md:41:Streaming and background work still count toward the function's maximum duration. For work that takes longer than one invocation allows, split the task into steps with [Vercel Workflows](/docs/workflows).
functions_limitations.md:3:description: Check Vercel Functions limits by plan and runtime, including maximum duration, memory, bundle size, and request and response body sizes.
functions_limitations.md:26:| [Maximum duration](/docs/functions/limitations#max-duration)          | Hobby: 300s default and maximum. Pro and Enterprise: 300s default, 800s maximum, and 1800s extended maximum Beta. See [max duration](/docs/functions/limitations#max-duration) for requirements and configuration.                                       |
functions_limitations.md:126:Chromium uses more memory than most functions need. The `@sparticuz/chromium` documentation recommends 1,600 MB or more. If the function runs out of memory or times out, raise its [memory](/docs/functions/configuring-functions/memory) or [maximum duration](/docs/functions/configuring-functions/duration).
functions_limitations.md:159:## Max duration
functions_limitations.md:161:This refers to the longest time a function invocation can run before Vercel terminates it. For request handlers, this includes time spent processing the request and sending the response, including streamed responses.
functions_limitations.md:287:Set a [maximum duration](/docs/functions/configuring-functions/duration) to limit how long each invocation can run.
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 15:59:50 IST

That page settles it: "the longest time a function invocation can run before Vercel terminates it". Now the update to `architecture.md`.

<details>
<summary>Tool call 563 · Bash: Update the architecture document with time limits, reply limits and sources · 16:00:14</summary>

**command:**

````bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; grep -m1 lastUpdated web/functions_limitations.md; sed '/^edit("public\/js\/app.js"/,$d' edit1.py > edit15.py; cat >> edit15.py <<'E'
A = "docs/architecture.md"
edit(A, [
 # Section 4
 ("| Failed earlier | Its record is removed when Check is pressed, so it gets another try |\n",
  "| Failed earlier | Its record is removed when Check is pressed, so it gets another try. If its request is still open, the page waits for that one instead (see below) |\n"),
 ("**What this does not cover:**\n\n"
  "- Another tab, a reloaded page and another visitor each have their own memory.\n"
  "- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.\n",
  "### When the reply takes too long (UX-10)\n\n"
  "There are four time limits, each longer than the one before:\n\n"
  "| After | What ends | Set in |\n|---|---|---|\n"
  "| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are \"unavailable\" | `src/register.js` |\n"
  "| 35 seconds | The page stops waiting, shows \"unavailable\" and turns the Check button back on | `public/js/lookup.js` |\n"
  "| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |\n"
  "| 60 seconds | The page closes the request | `public/js/lookup.js` |\n\n"
  "**Why the page waits longer than the backend works:** the request and the reply need time to travel. When we made every lookup hang, the backend replied after 30.05 seconds, so its own reply normally comes first. The page's limit is reached only if the connection takes about 5 seconds or more, or if the backend is stuck.\n\n"
  "**When the page stops waiting, the backend does not stop.** Vercel can tell a function that the visitor has gone, but only if we turn that on [H13], and we do not. So the page keeps the request open, and remembers which numbers are in it:\n\n"
  "- **Trying again** does not send those numbers a second time. The page waits for the open request.\n"
  "- **A late answer is still used.** It is shown if its number is on the page, and remembered if not. It changes no other result.\n"
  "- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has stopped the backend by then, so the same lookup does not run twice at once.\n\n"
  "### What this does not cover\n\n"
  "- Another tab, a reloaded page and another visitor each have their own memory.\n"
  "- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.\n"
  "- A request that needs more than 20 seconds just to reach the backend could still be running after 60.\n"),
 # Section 5
 ("**One bad entry does not stop the others.** The last two outcomes also have `errors`, which say exactly what is wrong. Our page never causes them, because it sends only valid identifiers.\n",
  "**One bad entry does not stop the others.** The last two outcomes have two more details: `position`, the entry's place in the request, counting from 1, and `errors`, which say exactly what is wrong:\n\n"
  "```json\n"
  "{\n"
  "  \"identifier\": \"AAA0565\",\n"
  "  \"position\": 2,\n"
  "  \"outcome\": \"invalid\",\n"
  "  \"reason\": null,\n"
  "  \"record\": null,\n"
  "  \"errors\": [{ \"code\": \"LLPIN_HYPHEN\", \"message\": \"The hyphen is missing. Did you mean AAA-0565?\" }]\n"
  "}\n"
  "```\n\n"
  "Our page never causes these two, because it sends only valid identifiers.\n"),
 ("**Why there is a limit of 50 entries:** explaining a mistake takes much more text than the mistake itself. Before this limit, a request of 1,817 characters with 900 tiny entries got a reply of 141,313. Now it gets a short refusal. 50 leaves room for 25 valid numbers and as many mistakes or repeats. The largest reply we could cause within the limits was 61,779 bytes, about as much as loading the page once.\n\n", ""),
 ("That is acceptable because validation results are already on screen.\n",
  "That is acceptable because validation results are already on screen.\n\n"
  "### How large a reply can be (SEC-9)\n\n"
  "Explaining a mistake takes far more text than the mistake itself. A CIN of 21 characters can have 7 mistakes, and explaining all of them takes about 880 bytes. So limits for the request alone do not keep the reply small:\n\n"
  "| Sent to the backend | Reply without the limits | Reply now |\n|---|---|---|\n"
  "| 900 tiny entries | 141,313 bytes | Refused, because there are more than 50 |\n"
  "| 50 entries with 7 mistakes each | 61,779 bytes | 18,186 bytes |\n"
  "| 25 valid CINs, when a pretend register answers with texts of 10,000 characters | 1,004,513 bytes | 2,363 bytes |\n\n"
  "The reply has three limits of its own:\n\n"
  "- **5,000 bytes for all explanations together.** That explains 25 ordinary mistakes in full. After that, a mistake has only its `code`, such as `CIN_STATE`, and no `message`.\n"
  "- **100 characters of an entry that is not valid.** The rest becomes \"…\". Its `position` still says which entry it was.\n"
  "- **600 bytes for one record.** Reliance's takes 153. A larger one must be damaged, so it counts as a failed lookup.\n\n"
  "**With these, a reply never has more than 30,000 bytes.** The largest one needs 25 valid CINs and 25 entries with 7 mistakes:\n\n"
  "| Part of the reply | Bytes |\n|---|---|\n"
  "| 25 results with a record: 600 for the record and 81 around it | 17,025 |\n"
  "| 25 results that are not valid: 247 each, with all 7 codes | 6,175 |\n"
  "| The text of those 25 entries. The request has no room for more | 1,308 |\n"
  "| All explanations | 5,000 |\n"
  "| The beginning and the end | 14 |\n"
  "| **Total** | **29,522** |\n\n"
  "We also tried 2 million different entries. The largest reply they gave was 28,667 bytes.\n"),
 # Section 6
 ("| A different company's record is returned | Discarded | `register.js` |\n",
  "| A record belongs to a different company, or is damaged and very large | Not used. The number is \"unavailable\" | `register.js` |\n"),
 ("| data.gov.in redirects the request | Refused, because following it could send the key to another site | `register.js` |\n",
  "| data.gov.in redirects the request to another address | Never followed, because that could send the key to another site. It counts as a failed connection: data.gov.in itself is asked once more, and then the number is \"unavailable\" | `register.js` |\n"),
 ("| Our backend is down or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows \"unavailable\" | `public/js/lookup.js` |\n",
  "| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows \"unavailable\". A late answer is still shown | `app.js`, `public/js/lookup.js` |\n"),
 ("| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request | `api/lookup.js` |\n",
  "| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |\n"),
 # Section 9
 ("| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |\n",
  "| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |\n"
  "| Redirects | Automated, with two small real servers on the same computer: one redirects, and the other must never be asked |\n"
  "| Time limits | Automated, with a pretend clock. Also by hand in Chrome, waiting for real |\n"),
 # Section 10
 ("| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |\n",
  "| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |\n"
  "| H12 | [Vercel: function limits](https://vercel.com/docs/functions/limitations), \"the longest time a function invocation can run before Vercel terminates it\" | LIMITS_DATE |\n"
  "| H13 | [Vercel: functions API](https://vercel.com/docs/functions/functions-api-reference), \"Request cancellation is opt-in\" | 16 Dec 2026 |\n"),
])
import datetime, re
d = re.search(r"lastUpdated: (\d+)-(\d+)-(\d+)", io.open("web/functions_limitations.md", encoding="utf-8").read()); date = datetime.date(*map(int, d.groups()))
edit(A, [("LIMITS_DATE", f"{date.day} {date:%b %Y}")])
E
python -X utf8 edit15.py; grep -n "H12\|H13" "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/architecture.md"
````

**description:** `Update the architecture document with time limits, reply limits and sources`

</details>

<details>
<summary>Output of tool call 563 · 16:00:23</summary>

```text
lastUpdated: 2026-12-11
edited docs/architecture.md LF
edited docs/architecture.md LF
145:| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |
150:**When the page stops waiting, the backend does not stop.** Vercel can tell a function that the visitor has gone, but only if we turn that on [H13], and we do not. So the page keeps the request open, and remembers which numbers are in it:
335:| H12 | [Vercel: function limits](https://vercel.com/docs/functions/limitations), "the longest time a function invocation can run before Vercel terminates it" | 11 Dec 2026 |
336:| H13 | [Vercel: functions API](https://vercel.com/docs/functions/functions-api-reference), "Request cancellation is opt-in" | 16 Dec 2026 |
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 16:00:30 IST

Every number in that text should be reproducible, so I'll recompute all of them, using the previous version of the code for the "without the limits" column.

<details>
<summary>Tool call 564 · Bash: Recompute every number that the documents state about reply sizes · 16:00:43</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; ls fix3-backup | head; rm -rf old-lookup; mkdir -p old-lookup; cp -r fix3-backup/api fix3-backup/src fix3-backup/public old-lookup/ 2>/dev/null; echo '{"type":"module"}' > old-lookup/package.json; ls old-lookup old-lookup/api
cat > doc-numbers.mjs <<'E'
import { readFileSync, writeFileSync } from "node:fs"; const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", O = new URL("./old-lookup/", import.meta.url).href; process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY"; console.error = () => {};
const oldFile = new URL("./old-lookup/api/lookup.js", import.meta.url), src = readFileSync(oldFile, "utf8"), noLimits = src.replace(/const MAX_ENTRIES = [^;]+;/, "const MAX_ENTRIES = 1e9;"); if (noLimits === src) throw Error("limit not found"); writeFileSync(new URL("./old-lookup/api/lookup-nolimit.js", import.meta.url), noLimits);
const now = (await import(P + "api/lookup.js")).POST, before = (await import(O + "api/lookup.js")).POST, older = (await import(O + "api/lookup-nolimit.js")).POST, { checkIdentifier } = await import(P + "public/js/identifiers.js");
let size = 10; globalThis.fetch = async (address) => { const id = new URL(address).searchParams.get("filters[CIN]"), t = "N".repeat(size); return Response.json({ status: "ok", records: [{ CIN: id, CompanyName: t, CompanyStatus: t, Listingstatus: "Unlisted", CompanyStateCode: t, CompanyRegistrationdate_date: "2020-01-01", CompanyClass: t }] }); };
const ask = async (f, body) => { const r = await f(new Request("http://localhost/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body })), t = await r.text(); return [r.status, Buffer.byteLength(body), Buffer.byteLength(t), t]; }, wrap = (l) => `{"identifiers":[${l.join(",")}]}`, show = (n, [s, a, b]) => console.log(n.padEnd(52), `status ${s}, request ${a}, reply ${b}`);
const tiny = wrap(Array(900).fill("0")); show("900 tiny entries, no limit on entries", await ask(older, tiny)); show("900 tiny entries, now", await ask(now, tiny));
const cins = Array.from({ length: 25 }, (_, i) => `"U74999DL2020PTC${String(i).padStart(6, "0")}"`);
for (const worst of ['"X1711OM11973P1C01978-"', '"-OIOIO-O-IIII-I-IIIII"', '"₹IOIO₹₹₹IOI₹₹₹₹OIOIO₹"', '"₹OIOOO₹₹OIOO₹₹₹OIOOOO"']) { const e = checkIdentifier(JSON.parse(worst), 2026).errors, x = wrap(Array(50).fill(worst)); console.log(worst, `${e.length} mistakes, explained in ${e.reduce((n, y) => n + Buffer.byteLength(JSON.stringify(y)), 0)} bytes`); if (Buffer.byteLength(x) <= 2000) { show("  50 of these, before", await ask(before, x)); show("  50 of these, now", await ask(now, x)); show("  25 CINs and 25 of these, now", await ask(now, wrap([...cins, ...Array(25).fill(worst)]))); } }
size = 10_000; show("25 CINs, texts of 10,000 characters, before", await ask(before, wrap(cins))); show("25 CINs, texts of 10,000 characters, now", await ask(now, wrap(cins)));
const one = JSON.parse((await ask(now, wrap(['"X1711OM11973P1C01978-"'])))[3]).results[0], codesOnly = { ...one, identifier: "", position: 50, errors: one.errors.map(({ code }) => ({ code })) }; console.log("a result that is not valid, 7 codes, no text, with its comma:", Buffer.byteLength(JSON.stringify(codesOnly)) + 1);
console.log("around a record, with its comma:", Buffer.byteLength(JSON.stringify({ identifier: "U74999DL2020PTC000001", outcome: "found", reason: null, record: null })) - 4 + 1, "| start and end:", '{"results":[]}'.length); console.log("room for the text of 25 other entries:", 2000 - Buffer.byteLength(wrap([...cins, ...Array(25).fill('""')])), "| total:", 25 * 681 + 25 * 247 + 1308 + 5000 + 14);
E
node doc-numbers.mjs
```

**description:** `Recompute every number that the documents state about reply sizes`

</details>

<details>
<summary>Output of tool call 564 · 16:00:47</summary>

```text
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
old-lookup:
api
package.json
public
src

old-lookup/api:
hosting-check.js
lookup.js
900 tiny entries, no limit on entries                status 200, request 1817, reply 141313
900 tiny entries, now                                status 400, request 1817, reply 46
"X1711OM11973P1C01978-" 6 mistakes, explained in 648 bytes
  50 of these, before                                status 200, request 1217, reply 37613
  50 of these, now                                   status 200, request 1217, reply 16381
  25 CINs and 25 of these, now                       status 200, request 1217, reply 15840
"-OIOIO-O-IIII-I-IIIII" 7 mistakes, explained in 943 bytes
  50 of these, before                                status 200, request 1217, reply 52413
  50 of these, now                                   status 200, request 1217, reply 17574
  25 CINs and 25 of these, now                       status 200, request 1217, reply 16533
"₹IOIO₹₹₹IOI₹₹₹₹OIOIO₹" 7 mistakes, explained in 1069 bytes
"₹OIOOO₹₹OIOO₹₹₹OIOOOO" 7 mistakes, explained in 1063 bytes
  50 of these, before                                status 200, request 1817, reply 59013
  50 of these, now                                   status 200, request 1817, reply 18299
  25 CINs and 25 of these, now                       status 200, request 1517, reply 16958
25 CINs, texts of 10,000 characters, before          status 200, request 617, reply 1004663
25 CINs, texts of 10,000 characters, now             status 200, request 617, reply 2363
a result that is not valid, 7 codes, no text, with its comma: 227
around a record, with its comma: 81 | start and end: 14
room for the text of 25 other entries: 1308 | total: 29522
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:00:52**

Two figures still need a closer look: the 61,779-byte entry is not in my samples, and the "247" uses position 50 with all 7 codes. I'll take the exact worst-case entry from the tests next.



<details>
<summary>Tool call 565 · Bash: Read the reply-size tests · 16:00:52</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 262,338p tests/lookup-api.test.js
```

**description:** `Read the reply-size tests`

</details>

<details>
<summary>Output of tool call 565 · 16:00:52</summary>

```text
    }
  });
});

// Explaining a mistake can take 30 times as much text as the mistake. So the limits on a request do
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
```

</details>

<details>
<summary>Tool call 566 · Bash: Read the earlier search for the largest reply · 16:00:53</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; ls -la biggest2.mjs exp-parts.mjs biggest*.mjs 2>/dev/null; sed -n 1,60p biggest2.mjs | cut -c1-900
```

**description:** `Read the earlier search for the largest reply`

</details>

<details>
<summary>Output of tool call 566 · 16:01:05</summary>

```text
-rw-r--r-- 1 PRATHAM 197121 3701 Dec 30 14:36 biggest.mjs
-rw-r--r-- 1 PRATHAM 197121 5080 Dec 30 15:14 biggest2.mjs
-rw-r--r-- 1 PRATHAM 197121 5080 Dec 30 15:14 biggest2.mjs
-rw-r--r-- 1 PRATHAM 197121  971 Dec 30 15:06 exp-parts.mjs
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
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 16:01:09 IST

The search did cover numbers like `1e20`. Let me reproduce the 61,779-byte case with that exact entry, so the table states one consistent example.

<details>
<summary>Tool call 567 · Bash: Reproduce the largest replies before and after the change · 16:01:12</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
python -X utf8 - <<'E'
s=open("doc-numbers.mjs",encoding="utf-8").read(); a="for (const worst of ["; assert s.count(a)==1
b='const euro = (n) => JSON.stringify("€".repeat(n) + "1OIOI111OIOIOI".slice(n - 7));\nfor (const worst of [euro(7), euro(15), '
s=s.replace(a,b); open("doc-numbers.mjs","w",encoding="utf-8").write(s)
E
node doc-numbers.mjs | sed -n 1,14p; echo; sed -n 1,20p exp-parts.mjs | cut -c1-900; node exp-parts.mjs; echo; timeout 170 node biggest2.mjs | tail -14 | cut -c1-260
```

**description:** `Reproduce the largest replies before and after the change`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 567 · 16:01:46</summary>

```text
900 tiny entries, no limit on entries                status 200, request 1817, reply 141313
900 tiny entries, now                                status 400, request 1817, reply 46
"€€€€€€€1OIOI111OIOIOI" 7 mistakes, explained in 963 bytes
  50 of these, before                                status 200, request 1917, reply 54113
  50 of these, now                                   status 200, request 1917, reply 18308
  25 CINs and 25 of these, now                       status 200, request 1567, reply 16917
"€€€€€€€€€€€€€€€OIOIOI" 7 mistakes, explained in 878 bytes
"X1711OM11973P1C01978-" 6 mistakes, explained in 648 bytes
  50 of these, before                                status 200, request 1217, reply 37613
  50 of these, now                                   status 200, request 1217, reply 16381
  25 CINs and 25 of these, now                       status 200, request 1217, reply 15840
"-OIOIO-O-IIII-I-IIIII" 7 mistakes, explained in 943 bytes
  50 of these, before                                status 200, request 1217, reply 52413
  50 of these, now                                   status 200, request 1217, reply 17574

import { checkIdentifier } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/identifiers.js";
const size = (v) => Buffer.byteLength(JSON.stringify(v));
for (const entry of ["OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO", "\u200BI--\u200BOI", "L17110MH1973PLC01978", "hello", 1]) {
  const { errors, kind } = checkIdentifier(entry, 2026); const whole = { identifier: entry, outcome: "invalid", reason: null, record: null, errors };
  console.log(JSON.stringify(entry), `| ${size(entry)} bytes sent, ${size(whole)} returned | entry repeated ${size(entry)}, explanations ${errors.reduce((n, e) => n + size(e.message), 0)}, codes ${errors.reduce((n, e) => n + size(e.code), 0)}, the rest ${size(whole) - size(entry) - errors.reduce((n, e) => n + size(e.message) + size(e.code), 0)}`);
}
for (const { code, message } of checkIdentifier("OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO", 2026).errors) console.log("   ", code, size(message), message.slice(0, 150));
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

 0 valid CINs   + 50 mistakes: 2000 bytes sent, 18352 returned (cannot be more than 19197)
 1 valid CINs   + 49 mistakes: 2000 bytes sent, 18766 returned (cannot be more than 19625)
 5 valid CINs   + 45 mistakes: 2000 bytes sent, 20422 returned (cannot be more than 21337)
10 valid CINs   + 40 mistakes: 2000 bytes sent, 22497 returned (cannot be more than 23477)
15 valid CINs   + 35 mistakes: 2000 bytes sent, 24556 returned (cannot be more than 25617)
20 valid CINs   + 30 mistakes: 2000 bytes sent, 26637 returned (cannot be more than 27757)
24 valid CINs   + 26 mistakes: 2000 bytes sent, 28314 returned (cannot be more than 29469)
25 valid CINs   + 25 mistakes: 2000 bytes sent, 28686 returned (cannot be more than 29897)
10 valid LLPINs + 40 mistakes: 2000 bytes sent, 22491 returned (cannot be more than 23607)
20 valid LLPINs + 30 mistakes: 2000 bytes sent, 26661 returned (cannot be more than 28017)
25 valid LLPINs + 25 mistakes: 2000 bytes sent, 28716 returned (cannot be more than 30222)
2,000,020 entries searched | largest reply found: 28716 bytes | highest calculated limit: 30222 | mistakes only: 18352
example of an entry in the worst request: "€OOOO€O€OOOOO€O€€O€€O" {"identifier":"€OOOO€O€OOOOO€O€€O€€O","position":50,"outcome":"invalid","reason":null,"record":null,"errors":[{"code":"CIN_CHARACTERS"},{"code":"CIN_LISTING"},{"c
a register record of 601 bytes: {"identifier":"AAA-0565","outcome":"unavailable","reason":"error","record":null}
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:02:01**

The script's printed limit (30,222) doesn't match the 29,522 in my text, because it assumes 21 characters per number, even for an 8-character LLPIN. I'm making the calculation exact and redoing the "before" figure too.



<details>
<summary>Tool call 568 · Bash: Calculate the exact ceiling for every mix of entries and compare with the largest replies found · 16:02:15</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > exact.mjs <<'E'
// The exact ceiling of a reply for every number of valid entries, and the largest replies found with the previous and the present code.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", O = new URL("./old-lookup/", import.meta.url).href; process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; console.error = () => {}; const { checkIdentifier } = await import(P + "public/js/identifiers.js"), now = (await import(P + "api/lookup.js")).POST, before = (await import(O + "api/lookup.js")).POST;
const bytes = (v) => Buffer.byteLength(JSON.stringify(v)), pick = (a) => a[Math.floor(Math.random() * a.length)];
globalThis.fetch = async (a) => { const CIN = new URL(a).searchParams.get("filters[CIN]"), base = { status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null }; return Response.json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(600 - bytes({ name: "", ...base })) }] }); };
const post = async (f, identifiers) => { const body = JSON.stringify({ identifiers }), r = await f(new Request("http://x", { method: "POST", headers: { "Content-Type": "application/json" }, body })), t = await r.text(); return { status: r.status, sent: Buffer.byteLength(body), size: Buffer.byteLength(t), t }; };
const shorten = (e) => { const t = typeof e === "string" ? e : JSON.stringify(e), c = [...t]; return c.length <= 100 ? e : c.slice(0, 100).join("") + "…"; };
const codes = new Map(), full = new Map(); let tried = 0; const keep = (m, cost, gain, entry) => { if (cost < 1990 && gain > (m.get(cost)?.gain ?? 0)) m.set(cost, { cost, gain, entry }); };
const consider = (entry) => { tried++; const r = checkIdentifier(entry, 2026); if (r.valid) return; const cost = bytes(entry) + 1, outcome = r.kind === "FOREIGN" ? "not_supported" : "invalid"; keep(codes, cost, bytes({ identifier: shorten(entry), position: 50, outcome, reason: null, record: null, errors: r.errors.map(({ code }) => ({ code })) }) + 1, entry); keep(full, cost, bytes({ identifier: entry, outcome, reason: null, record: null, errors: r.errors }) + 1, entry); };
const sets = ["OI", "OI1-", 'OI"', "O€", "OI€1", "O\\", "O\u0001", "O\u{1F600}1", "O\ud800", "\u2028O1", "\u0085OI", "– −OI1", "OI1\u200B", "OI\u200B", "O1\u2060", "ABC-0565OI ", "ab€1\"\\"].map((s) => [...s]);
for (let i = 0; i < 2_000_000; i++) { const set = pick(sets), n = Math.random() < 0.7 ? 21 : 1 + Math.floor(Math.random() * 130); let t = ""; for (let k = 0; k < n; k++) t += pick(set); consider(t); }
for (const e of [1, 0, 1e20, -1e20, 1e-6, 1.7976931348623157e308, null, true, [], {}, Array(4).fill(1e20), Array(5).fill(1e20), Array(40).fill(""), Array(60).fill('"'), Array(80).fill([]), Array(30).fill(1e20), { a: "\\".repeat(90) }, "F06315", "", "x".repeat(101), "\u{1F600}".repeat(101), "\u0001".repeat(101), '"'.repeat(150)]) consider(e);
// The best way to fill "room" bytes with at most "most" entries.
const fill = (options, room, most) => { let row = new Array(room + 1).fill(0); const from = []; for (let n = 1; n <= most; n++) { const next = row.slice(), how = new Array(room + 1).fill(null); for (const o of options) for (let b = o.cost; b <= room; b++) if (row[b - o.cost] + o.gain > next[b]) { next[b] = row[b - o.cost] + o.gain; how[b] = o; } row = next; from.push(how); } let b = room; const list = []; for (let n = most - 1; n >= 0; n--) { const o = from[n][b]; if (o) { list.push(o.entry); b -= o.cost; } } return { total: row[room], list }; };
let ceiling = 0, largest = { size: 0 }, onlyMistakes = 0; const lines = [];
for (const [name, make, length] of [["CINs", (i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`, 21], ["LLPINs", (i) => `AAA-${1000 + i}`, 8]]) for (let v = 0; v <= 25; v++) {
  const best = fill([...codes.values()], 2000 - 18 + 1 - v * (length + 3), 50 - v), limit = 14 + v * (60 + length + 600) + best.total - 1 + 5000; ceiling = Math.max(ceiling, limit);
  const valid = Array.from({ length: v }, (_, i) => make(i)); let size = 0; for (const order of [best.list, [...best.list].reverse()]) { const r = await post(now, [...valid, ...order]); if (r.status === 200) size = Math.max(size, r.size); }
  if (size > limit) throw Error("above the limit"); if (v === 0) onlyMistakes = Math.max(onlyMistakes, size); if (size > largest.size) largest = { size, v, name }; if (v % 5 === 0) lines.push(`${v} ${name}: found ${size}, never more than ${limit}`); }
console.log(lines.join("\n")); console.log(`${tried.toLocaleString()} entries | ceiling ${ceiling} | largest found ${largest.size} (${largest.v} ${largest.name}) | mistakes only ${onlyMistakes}`);
const old = fill([...full.values()], 1983, 50), r = await post(before, old.list), n = await post(now, old.list); console.log(`previous code, mistakes only: ${r.sent} bytes sent, ${r.size} returned (status ${r.status}). The same request now: ${n.size}`);
E
timeout 280 node exact.mjs
```

**description:** `Calculate the exact ceiling for every mix of entries and compare with the largest replies found`

**timeout:** `290000`

</details>

<details>
<summary>Output of tool call 568 · 16:03:21</summary>

```text
0 CINs: found 18395, never more than 19196
5 CINs: found 20465, never more than 21261
10 CINs: found 22534, never more than 23326
15 CINs: found 24599, never more than 25391
20 CINs: found 26664, never more than 27456
25 CINs: found 28729, never more than 29521
0 LLPINs: found 18395, never more than 19196
5 LLPINs: found 20465, never more than 21261
10 LLPINs: found 22534, never more than 23326
15 LLPINs: found 24599, never more than 25391
20 LLPINs: found 26664, never more than 27456
25 LLPINs: found 28729, never more than 29521
2,000,023 entries | ceiling 29521 | largest found 28729 (25 CINs) | mistakes only 18395
previous code, mistakes only: 2000 bytes sent, 61778 returned (status 200). The same request now: 18468
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:03:44**

The exact ceiling is 29,521 bytes; my table's 29,522 was off by one comma, so I'll round the largest-reply figures in the docs, then update CLAUDE.md and one README paragraph.



<details>
<summary>Tool call 569 · Bash: Correct the figures, then update CLAUDE.md and the README · 16:03:51</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed '/^edit("public\/js\/app.js"/,$d' edit1.py > edit16.py; cat >> edit16.py <<'E'
edit("docs/architecture.md", [
 ("A CIN of 21 characters can have 7 mistakes, and explaining all of them takes about 880 bytes.", "A CIN of 21 characters can have 7 mistakes, and explaining all of them takes about 900 bytes."),
 ("| 50 entries with 7 mistakes each | 61,779 bytes | 18,186 bytes |\n", "| 50 entries with as many mistakes as possible | About 62,000 bytes | About 18,500 bytes |\n"),
 ("| **Total** | **29,522** |\n\nWe also tried 2 million different entries. The largest reply they gave was 28,667 bytes.\n",
  "| **Total, at most** | **29,522** |\n\nWe also searched 2 million random entries for the largest reply they could cause. It had about 28,700 bytes.\n"),
 ("| Time limits | Automated, with a pretend clock. Also by hand in Chrome, waiting for real |\n", "| Time limits | Automated, with a pretend clock. Also tried in Chrome, waiting for real |\n"),
])
edit("CLAUDE.md", [
 ("  - Approved behaviour is in `docs/requirements.md`. Section 16.4 there records the differences. The developer's decisions in it replace the older text.\n",
  "  - Approved behaviour is in `docs/requirements.md`. Its section 16.4 is only a record of what changed, and lists the numbers that the developer has not confirmed yet.\n"),
 ("A failed one loses its record at the next check. See `docs/architecture.md`, section 4.\n",
  "A failed one loses its record at the next check. See `docs/architecture.md`, section 4.\n"
  "  - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).\n"),
 ("A request may have at most 2,000 bytes and 50 entries. `src/register.js`", "A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js`"),
 ("30 seconds in total, and it stops when rate limited.\n", "30 seconds in total. It stops when rate limited, and never follows a redirect (API-9).\n"),
 ("On 30 December 2026 there were 387 tests: 386 passed and 1 was skipped,", "On 30 December 2026 there were 407 tests: 406 passed and 1 was skipped,"),
])
edit("README.md", [
 ("Those already being looked up are not asked about twice.\n", "Those already being looked up are not asked about twice. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.\n"),
])
E
python -X utf8 edit16.py; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; file README.md docs/architecture.md docs/requirements.md CLAUDE.md; grep -c $'\r' README.md; wc -l README.md; sed -n 122,165p docs/architecture.md
```

**description:** `Correct the figures, then update CLAUDE.md and the README`

</details>

<details>
<summary>Tool call 570 · Bash: Read the changed sections 5 and 6 of the architecture document · 16:03:52</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 165,290p docs/architecture.md
```

**description:** `Read the changed sections 5 and 6 of the architecture document`

</details>

<details>
<summary>Tool call 571 · Bash: Read the changed sections 10, 11 and 16.4 of the requirements as a reader would · 16:03:53</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n '/^## 10\. /,/^## 12\. /p' docs/requirements.md; echo ----------; sed -n '/^### 16\.4/,/^## 17\. /p' docs/requirements.md
```

**description:** `Read the changed sections 10, 11 and 16.4 of the requirements as a reader would`

</details>

<details>
<summary>Output of tool call 569 · 16:03:58</summary>

```text
edited docs/architecture.md LF
edited CLAUDE.md LF
edited README.md CRLF
README.md:            Unicode text, UTF-8 text, with very long lines (365), with CRLF line terminators
docs/architecture.md: Unicode text, UTF-8 text, with very long lines (493)
docs/requirements.md: Unicode text, UTF-8 text, with very long lines (417)
CLAUDE.md:            ASCII text, with very long lines (423)
0
178 README.md
### When the text changes during a lookup (UX-4)

`app.js` keeps one record for each number it has asked about since the page was opened: "waiting", or its answer. The record does not depend on what is in the text box now. Pressing Check sends only the numbers that have no record yet:

| The number | What happens |
|---|---|
| Has no record | It is sent, and its record becomes "waiting" |
| Is waiting | It is not sent again. This check shares the lookup that is already running |
| Has an answer | It is not sent again. The answer is shown at once |
| Failed earlier | Its record is removed when Check is pressed, so it gets another try. If its request is still open, the page waits for that one instead (see below) |

- **Earlier lookups are never cancelled,** because the backend would finish them anyway.
- **A late answer cannot replace newer results.** It goes into the record of its own number, and only entries with that number are drawn again.
- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It comes back when the last of those answers arrives or fails, after 35 seconds at most. Changed text can be checked straight away.

### When the reply takes too long (UX-10)

There are four time limits, each longer than the one before:

| After | What ends | Set in |
|---|---|---|
| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are "unavailable" | `src/register.js` |
| 35 seconds | The page stops waiting, shows "unavailable" and turns the Check button back on | `public/js/lookup.js` |
| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |
| 60 seconds | The page closes the request | `public/js/lookup.js` |

**Why the page waits longer than the backend works:** the request and the reply need time to travel. When we made every lookup hang, the backend replied after 30.05 seconds, so its own reply normally comes first. The page's limit is reached only if the connection takes about 5 seconds or more, or if the backend is stuck.

**When the page stops waiting, the backend does not stop.** Vercel can tell a function that the visitor has gone, but only if we turn that on [H13], and we do not. So the page keeps the request open, and remembers which numbers are in it:

- **Trying again** does not send those numbers a second time. The page waits for the open request.
- **A late answer is still used.** It is shown if its number is on the page, and remembered if not. It changes no other result.
- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has stopped the backend by then, so the same lookup does not run twice at once.

### What this does not cover

- Another tab, a reloaded page and another visitor each have their own memory.
- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
- A request that needs more than 20 seconds just to reach the backend could still be running after 60.
- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.

## 5. The backend request

`POST /api/lookup`
```

</details>

<details>
<summary>Output of tool call 570 · 16:03:58</summary>

````text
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

**One bad entry does not stop the others.** The last two outcomes have two more details: `position`, the entry's place in the request, counting from 1, and `errors`, which say exactly what is wrong:

```json
{
  "identifier": "AAA0565",
  "position": 2,
  "outcome": "invalid",
  "reason": null,
  "record": null,
  "errors": [{ "code": "LLPIN_HYPHEN", "message": "The hyphen is missing. Did you mean AAA-0565?" }]
}
```

Our page never causes these two, because it sends only valid identifiers.

The page needs to know only whether the rate limit was the reason. The exact reason, such as `timeout` or `http_403`, goes to the log as a count, without the identifier or the key.

**Requests that are refused.** Our page never sends these, so they come from someone skipping it. No lookup happens:

| Request | Reply |
|---|---|
| Not a POST request | 405 |
| Not sent as JSON | 415 |
| Larger than 2,000 bytes. One that states its size is refused without being read | 413 |
| More than 50 entries | 400 |
| Empty, unreadable, or more than 25 different valid identifiers | 400 |

**An entry longer than 100 characters** is invalid, as on the page (IN-12). It gets its own answer and does not stop the others.

Entries that `list.js` marks `limit_reached` are never sent. The page shows them as "Not checked".

**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.

### How large a reply can be (SEC-9)

Explaining a mistake takes far more text than the mistake itself. A CIN of 21 characters can have 7 mistakes, and explaining all of them takes about 900 bytes. So limits for the request alone do not keep the reply small:

| Sent to the backend | Reply without the limits | Reply now |
|---|---|---|
| 900 tiny entries | 141,313 bytes | Refused, because there are more than 50 |
| 50 entries with as many mistakes as possible | About 62,000 bytes | About 18,500 bytes |
| 25 valid CINs, when a pretend register answers with texts of 10,000 characters | 1,004,513 bytes | 2,363 bytes |

The reply has three limits of its own:

- **5,000 bytes for all explanations together.** That explains 25 ordinary mistakes in full. After that, a mistake has only its `code`, such as `CIN_STATE`, and no `message`.
- **100 characters of an entry that is not valid.** The rest becomes "…". Its `position` still says which entry it was.
- **600 bytes for one record.** Reliance's takes 153. A larger one must be damaged, so it counts as a failed lookup.

**With these, a reply never has more than 30,000 bytes.** The largest one needs 25 valid CINs and 25 entries with 7 mistakes:

| Part of the reply | Bytes |
|---|---|
| 25 results with a record: 600 for the record and 81 around it | 17,025 |
| 25 results that are not valid: 247 each, with all 7 codes | 6,175 |
| The text of those 25 entries. The request has no room for more | 1,308 |
| All explanations | 5,000 |
| The beginning and the end | 14 |
| **Total, at most** | **29,522** |

We also searched 2 million random entries for the largest reply they could cause. It had about 28,700 bytes.

## 6. What can go wrong

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
| The API key is missing or wrong | "Unavailable" for visitors, and `key_missing` or `http_403` in the log, without the key | `register.js`, `api/lookup.js` |
| A record belongs to a different company, or is damaged and very large | Not used. The number is "unavailable" | `register.js` |
| data.gov.in redirects the request to another address | Never followed, because that could send the key to another site. It counts as a failed connection: data.gov.in itself is asked once more, and then the number is "unavailable" | `register.js` |
| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable". A late answer is still shown | `app.js`, `public/js/lookup.js` |
| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |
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
````

</details>

<details>
<summary>Output of tool call 571 · 16:04:05</summary>

```text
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
| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
| Missing details | We found this record, but some details are missing from the register. |
| Register's date not usable: company | The register's date is not usable, so this year comes from the CIN. |
| Register's date not usable: LLP | The register's date is not usable. |

### Page behaviour

- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
- **UX-4 (MUST) [D]** Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
- **UX-8 (MUST) [D]** Always make clear whether the results belong to the current text or an earlier one. When the text differs from the text last checked successfully, keep the results, but change their heading from "Results" to "Previous results" and show: "Your text has changed. Press Check to update these results." If the text is changed back exactly, undo both.
- **UX-9 (MUST) [D]** Show a character that cannot be seen, such as U+2800, as a marked code. This is only for display: validation always uses the original text.
- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.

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
| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains mistakes is limited, and an entry that is not valid is repeated only up to 100 characters. Every entry still gets its own result, with its position in the request | [D], numbers proposed (section 16.4) |

## 12. Performance and reliability
----------
### 16.4 What changed for the register lookup

Written on 30 December 2026. **This section is only a record.** The current requirements are in the sections above, which already include every change listed here.

**Decided by the developer**

| ID | First approved version, 29 December | Now |
|---|---|---|
| UX-4 | The same submission is not sent twice while it is running. It did not say whether changed text can be checked during a lookup | It can. A number that is being looked up, or already has an answer, is not sent again. Sharing answers between visitors is still deferred (REL-6) |
| UX-10 | Nothing about how long the page waits | 35 seconds. The backend may still be working after that, so a number is not sent again while its request is open |
| OUT-5 | The explanation "so this year comes from the CIN" was for every entry, but an LLPIN contains no year | An LLP shows "Not available", with a shorter explanation |
| DATA-6 (SHOULD) | Show the dataset's publication date, and stop showing the date in DATA-5 once a newer copy is published | Not built. The page only says how far the registrations went when we checked (DATA-5). That is not a publication date, and not a promise that the data is fresh |
| API-9 | Nothing about redirects | Never followed |
| IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
| SEC-9 | No limit for the size of a reply | There must be one. We chose the numbers, see below |

**Messages in section 10**

| Message | First wording | Now |
|---|---|---|
| Not found | "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." The first wording broke T44, which says that nothing on the page says "live" |
| Register unavailable | "…but we could not check the register right now." | "…but registration information could not be retrieved right now." |
| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
| A letter instead of a digit (UX-2) | "Did you mean the number 0?" or "…1?" | "Did you mean the number 0 instead of the letter O?" and the same for 1 and I. Only the wording changed, as UX-1 allows |

**Why one request to the backend has these limits**

| Limit | Why | If a request goes over it |
|---|---|---|
| 2,000 bytes (IN-18) | 50 CINs need about 1,200 | Refused, with no lookups |
| 50 entries (IN-18) | Room for 25 valid numbers and as many mistakes or repeats. T56 has 35. Without it, a very small request could cause a very large reply | Refused, with no lookups |
| 25 different valid numbers (IN-11) | The limit for lookups. Our page sends the first 25 and marks the rest "Not checked" | Refused, with no lookups |
| 100 characters in one entry (IN-12) | The same rule as on the page | Only that entry is invalid. The others continue (IN-14) |

**Numbers that we chose. The developer has not confirmed them yet**

| Number | What it limits | Why this number |
|---|---|---|
| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so nothing should still be running by then |
| 30,000 bytes | One reply (SEC-9) | The sum of the limits below. The calculation is in [architecture.md](architecture.md), section 5 |
| 5,000 bytes | All explanations of mistakes in one reply | Enough to explain 25 ordinary mistakes in full. After that, a mistake has only its code, such as `CIN_STATE` |
| 100 characters | How much of an entry that is not valid is repeated | The longest entry that we accept (IN-12) |
| 600 bytes | The details of one company or LLP | Those of Reliance take 153. Larger ones must be damaged, and count as a failed lookup |

**Where the requirements leave something open**

| ID | The question | What the application does |
|---|---|---|
| OUT-5 | Whether a register date that is not text, such as the number 1973, is wrong or blank | Wrong, because it is not a real date. It is not shown, and the page says that the register's date is not usable. Only an empty date counts as blank |
| OUT-3 | What to show as the CIN's value when its state code is not in our list | "The CIN indicates the state as code XX." |
| ST-4 | The example puts format and register counts in one line | Two lines, because they answer two different questions (section 1.1) |

## 17. Where the assignment and research conflict
```

</details>

### Claude · 30 December 2026, 16:04:18 IST

The text reads correctly. One number depends on the made-up record, so I'll round it. Then I'll check every link and section reference in the documents.

<details>
<summary>Tool call 572 · Bash: Round one figure and check all links, section numbers and rule numbers in the documents · 16:04:31</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed '/^edit("public\/js\/app.js"/,$d' edit1.py > edit17.py; cat >> edit17.py <<'E'
edit("docs/architecture.md", [("| 1,004,513 bytes | 2,363 bytes |\n", "| About 1,000,000 bytes | 2,363 bytes |\n")])
E
python -X utf8 edit17.py
cat > doc-links.mjs <<'E'
// Every relative link, "section N" reference, requirement ID and test number in the documents and the code must exist.
import { readFileSync, existsSync, readdirSync } from "node:fs"; import { dirname, join } from "node:path"; const P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", read = (f) => readFileSync(P + f, "utf8").replaceAll("\r\n", "\n"); let bad = 0; const say = (m) => { bad++; console.log("PROBLEM", m); };
const docs = ["docs/requirements.md", "docs/architecture.md", "README.md", "CLAUDE.md"], code = ["api/lookup.js", "src/register.js", "vercel.json", "scripts/dev-server.js", ...readdirSync(P + "public/js").map((f) => "public/js/" + f), ...readdirSync(P + "tests").map((f) => "tests/" + f)];
const slug = (h) => h.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-"), headings = (f) => [...read(f).matchAll(/^#+ (.+)$/gm)].map((m) => m[1]);
for (const f of docs) for (const [, link] of read(f).matchAll(/\]\(([^)]+)\)/g)) { if (/^https?:/.test(link)) continue; const [path, anchor] = link.split("#"), target = path ? join(dirname(f), path).replaceAll("\\", "/") : f; if (!existsSync(P + target)) say(`${f}: ${link}`); else if (anchor && !headings(target).map(slug).includes(anchor)) say(`${f}: anchor ${link}`); }
const req = read("docs/requirements.md"), defined = new Set([...req.matchAll(/^\| ((?:IN|ID|CIN|LLP|API|ST|OUT|DATA|DES|MOB|SEC|REL|DEL|LIST|UX|VAL)-\d+)/gm), ...req.matchAll(/\*\*((?:UX|ST|ID|VAL)-\d+) \(/g)].map((m) => m[1])), tests = new Set([...req.matchAll(/^\| (T\d+) \|/gm)].map((m) => m[1]));
for (const f of [...docs, ...code]) { const t = read(f); for (const [, id] of t.matchAll(/(?<![A-Za-z0-9])((?:IN|ID|LLP|API|ST|OUT|DATA|DES|MOB|SEC|REL|DEL|LIST|UX|VAL|CIN)-\d{1,2})(?![\dA-Za-z])/g)) if (!defined.has(id)) say(`${f}: ${id} is not defined`); for (const [, id] of t.matchAll(/(?<![A-Za-z0-9$_-])(T\d{1,3})(?![\dA-Za-z:.])/g)) if (!tests.has(id)) say(`${f}: test ${id} is not defined`); }
for (const f of docs) { const t = read(f); for (const m of t.matchAll(/section (\d+(?:\.\d+)?)(?: of research\.md| of the requirements)?/gi)) { const near = t.slice(Math.max(0, m.index - 60), m.index + 40); const where = /research/i.test(near) ? "docs/research.md" : /architecture/i.test(near) ? "docs/architecture.md" : /requirements/i.test(near) || f === "CLAUDE.md" ? "docs/requirements.md" : f; if (!headings(where).some((h) => h.startsWith(m[1] + ".") || h.startsWith(m[1] + " "))) say(`${f}: section ${m[1]} not in ${where}: ${near.replaceAll("\n", " ")}`); } }
const dup = [...req.matchAll(/^\| (T\d+) \|/gm)].map((m) => m[1]).filter((x, i, a) => a.indexOf(x) !== i); if (dup.length) say(`defined twice: ${dup}`); const refs = [...read("docs/architecture.md").matchAll(/\[(H\d+)\]/g)].map((m) => m[1]), sources = new Set([...read("docs/architecture.md").matchAll(/^\| (H\d+) \|/gm)].map((m) => m[1])); for (const r of refs) if (!sources.has(r)) say(`source ${r}`); for (const s of sources) if (!refs.includes(s)) say(`source ${s} is never used`);
console.log(`${defined.size} requirement IDs and ${tests.size} tests are defined; problems: ${bad}`);
E
node doc-links.mjs; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -rn "16\.4" --include=*.md --include=*.js . --exclude-dir=ai-chats --exclude-dir=.git | grep -v "docs/research.md" | cut -c1-150
```

**description:** `Round one figure and check all links, section numbers and rule numbers in the documents`

</details>

<details>
<summary>Output of tool call 572 · 16:04:38</summary>

```text
edited docs/architecture.md LF
PROBLEM docs/requirements.md: LIST-10 is not defined
PROBLEM docs/requirements.md: LIST-11 is not defined
PROBLEM docs/requirements.md: LIST-12 is not defined
PROBLEM docs/requirements.md: LIST-11 is not defined
PROBLEM docs/requirements.md: LIST-10 is not defined
PROBLEM docs/requirements.md: LIST-13 is not defined
PROBLEM docs/requirements.md: CIN-9 is not defined
PROBLEM docs/requirements.md: CIN-10 is not defined
PROBLEM docs/requirements.md: CIN-11 is not defined
PROBLEM docs/requirements.md: CIN-16 is not defined
PROBLEM docs/requirements.md: CIN-17 is not defined
PROBLEM docs/requirements.md: CIN-18 is not defined
PROBLEM docs/requirements.md: LLP-5 is not defined
PROBLEM docs/requirements.md: CIN-18 is not defined
PROBLEM docs/requirements.md: CIN-10 is not defined
PROBLEM docs/requirements.md: CIN-11 is not defined
PROBLEM docs/requirements.md: CIN-17 is not defined
PROBLEM docs/requirements.md: CIN-9 is not defined
PROBLEM docs/requirements.md: CIN-18 is not defined
PROBLEM src/register.js: CIN-17 is not defined
PROBLEM public/js/identifiers.js: CIN-16 is not defined
PROBLEM public/js/identifiers.js: CIN-17 is not defined
PROBLEM public/js/identifiers.js: CIN-10 is not defined
PROBLEM public/js/list.js: LIST-13 is not defined
PROBLEM public/js/list.js: LIST-12 is not defined
PROBLEM tests/list.test.js: LIST-10 is not defined
PROBLEM tests/register.test.js: CIN-17 is not defined
PROBLEM tests/results.test.js: CIN-18 is not defined
130 requirement IDs and 94 tests are defined; problems: 28
./CLAUDE.md:57:  - Approved behaviour is in `docs/requirements.md`. Its section 16.4 is only a record of what changed, and lists the numbers that the 
./docs/requirements.md:5:| Status | **Approved.** 29 December 2026. Updated on 30 December 2026 with the developer's later decisions. Section 16.4 rec
./docs/requirements.md:428:| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset 
./docs/requirements.md:504:- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message an
./docs/requirements.md:542:| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains m
./docs/requirements.md:842:### 16.4 What changed for the register lookup
```

</details>

### Claude · 30 December 2026, 16:04:40 IST

Those 28 are rules defined in running text (`**CIN-9 (MUST)**`), which my pattern doesn't recognise. Let me fix the pattern and repeat.

<details>
<summary>Tool call 573 · Bash: Repeat the check with the corrected pattern · 16:04:43</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; python -X utf8 - <<'E'
s=open("doc-links.mjs",encoding="utf-8").read(); a="/\\*\\*((?:UX|ST|ID|VAL)-\\d+) \\(/g"; assert s.count(a)==1, s.count(a)
s=s.replace(a,"/\\*\\*((?:UX|ST|ID|VAL|CIN|LLP|LIST)-\\d+)\\b/g"); open("doc-links.mjs","w",encoding="utf-8").write(s)
E
node doc-links.mjs; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -nE "\*\*(CIN-9|LIST-10|LIST-13|CIN-18)" docs/requirements.md | cut -c1-110
```

**description:** `Repeat the check with the corrected pattern`

</details>

<details>
<summary>Output of tool call 573 · 16:05:31</summary>

```text
PROBLEM docs/requirements.md: LIST-10 is not defined
PROBLEM docs/requirements.md: LIST-11 is not defined
PROBLEM docs/requirements.md: LIST-12 is not defined
PROBLEM docs/requirements.md: LIST-11 is not defined
PROBLEM docs/requirements.md: LIST-10 is not defined
PROBLEM docs/requirements.md: LIST-13 is not defined
PROBLEM public/js/list.js: LIST-13 is not defined
PROBLEM public/js/list.js: LIST-12 is not defined
PROBLEM tests/list.test.js: LIST-10 is not defined
137 requirement IDs and 94 tests are defined; problems: 9
242:- **CIN-9 (MUST) [A]** Report **every** error, not only the first.
261:- **CIN-18 (MUST) [D]** Every CIN with a valid format keeps its decoded year as a number, including future
```

</details>

<details>
<summary>Tool call 574 · Bash: See how the last four list rules are written · 16:05:33</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -nE "LIST-1[0-3]" docs/requirements.md | cut -c1-160
```

**description:** `See how the last four list rules are written`

</details>

<details>
<summary>Output of tool call 574 · 16:05:33</summary>

```text
127:| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how chara
130:| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, 
190:| 1 | LIST-12 | `currentYear` is a whole number | Throws a `TypeError`, whatever the text is, even if it is empty. This is a mistake in our own code, not a 
191:| 2 | LIST-11 | The input is text | Error `NOT_TEXT`. Never convert it to text |
192:| 3 | LIST-10 | `text.length` is at most 50,000, checked **before** splitting. Line endings count, and CRLF counts as 2. Exactly 50,000 is accepted | Error 
197:**The result (LIST-13)** always has the same three parts:
```

</details>

**Progress note · 16:05:37**

All four references resolve; they just use a different table layout. Next I'm running the final verification: five test runs, plus one in a clean copy without `.env`.



<details>
<summary>Tool call 575 · Bash: Run all automated tests five times, in a clean copy, and per file · 16:05:41</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
for i in 1 2 3 4 5; do timeout 100 npm test > "$S/final-test$i.log" 2>&1; echo "run $i: exit $? $(grep -E '^# (tests|pass|fail|cancelled|skipped|todo) |^ℹ (tests|pass|fail|cancelled|skipped|todo) ' "$S/final-test$i.log" | sed 's/^[#ℹ] //' | tr '\n' ',')"; done
grep -iE "skip" "$S/final-test1.log" | head -3
echo "--- clean copy"; rm -rf "$S/clean"; mkdir -p "$S/clean"; cp -r api src public scripts tests docs package.json vercel.json CLAUDE.md README.md .gitignore "$S/clean/"; rm -f "$S/clean/scripts/export_claude_chats.py"; ls -a "$S/clean" | tr '\n' ' '; cd "$S/clean"; timeout 100 npm test > ../final-clean.log 2>&1; echo; echo "exit $? $(grep -E '^# (tests|pass|fail|skipped) |^ℹ (tests|pass|fail|skipped) ' ../final-clean.log | sed 's/^[#ℹ] //' | tr '\n' ',')"
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "--- per file"; for f in tests/*.test.js; do printf "%-28s %s\n" "$(basename $f)" "$(timeout 100 node --test $f 2>&1 | grep -E '^# (tests|pass|fail|skipped) |^ℹ (tests|pass|fail|skipped) ' | sed 's/^[#ℹ] //' | tr '\n' ',')"; done
```

**description:** `Run all automated tests five times, in a clean copy, and per file`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 575 · 16:07:01</summary>

```text
run 1: exit 0 ℹ tests 407,ℹ pass 406,ℹ fail 0,ℹ cancelled 0,ℹ skipped 1,ℹ todo 0,
run 2: exit 0 ℹ tests 407,ℹ pass 406,ℹ fail 0,ℹ cancelled 0,ℹ skipped 1,ℹ todo 0,
run 3: exit 0 ℹ tests 407,ℹ pass 406,ℹ fail 0,ℹ cancelled 0,ℹ skipped 1,ℹ todo 0,
run 4: exit 0 ℹ tests 407,ℹ pass 406,ℹ fail 0,ℹ cancelled 0,ℹ skipped 1,ℹ todo 0,
run 5: exit 0 ℹ tests 407,ℹ pass 406,ℹ fail 0,ℹ cancelled 0,ℹ skipped 1,ℹ todo 0,
  ✔ T2: a blank line is skipped, but still counted (0.8039ms)
  ✔ (a) spaces: skipped (0.6555ms)
  ✔ (a) tabs: skipped (0.3647ms)
--- clean copy
. .. .gitignore CLAUDE.md README.md api docs package.json public scripts src tests vercel.json 
exit 0 ℹ tests 407,ℹ pass 406,ℹ fail 0,ℹ skipped 1,
--- per file
app.test.js                  ℹ tests 34,ℹ pass 34,ℹ fail 0,ℹ skipped 0,
dev-server.test.js           ℹ tests 18,ℹ pass 17,ℹ fail 0,ℹ skipped 1,
identifiers.test.js          ℹ tests 97,ℹ pass 97,ℹ fail 0,ℹ skipped 0,
list.test.js                 ℹ tests 68,ℹ pass 68,ℹ fail 0,ℹ skipped 0,
lookup-api.test.js           ℹ tests 52,ℹ pass 52,ℹ fail 0,ℹ skipped 0,
lookup.test.js               ℹ tests 13,ℹ pass 13,ℹ fail 0,ℹ skipped 0,
register.test.js             ℹ tests 47,ℹ pass 47,ℹ fail 0,ℹ skipped 0,
results.test.js              ℹ tests 78,ℹ pass 78,ℹ fail 0,ℹ skipped 0,
```

</details>

### Claude · 30 December 2026, 16:07:04 IST

407 tests in every run: 406 passed, 0 failed, 1 skipped. Now the browser checks from earlier rounds, repeated on the final code.

<details>
<summary>Tool call 576 · Bash: See how the earlier browser check scripts are started · 16:07:06</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; for f in six.mjs fake-flight.mjs page-fix.mjs regress2.mjs behave.mjs http.mjs fake-fix.mjs; do echo "== $f ($(wc -l < $f) lines)"; head -4 $f | cut -c1-420; done; (netstat -ano 2>/dev/null | grep -E ":(3000|3001|3999) .*LISTEN") || echo "ports free"
```

**description:** `See how the earlier browser check scripts are started`

</details>

<details>
<summary>Output of tool call 576 · 16:07:53</summary>

```text
== six.mjs (52 lines)
import { launch } from "./cdp.mjs"; const c = await launch(), E = c.evaluate, w = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0, n = 0;
const ok = (name, cond, info = "") => { n++; if (!cond) bad++; console.log((cond ? "   ok   " : "   FAIL ") + name + (cond ? "" : "  -> " + JSON.stringify(info))); };
const api = async (plan) => JSON.parse(await (await fetch("http://127.0.0.1:3999/" + (plan ? "?plan=" + encodeURIComponent(JSON.stringify(plan)) : ""))).text());
const id = (k) => `U74999DL2020PTC0000${String(k).padStart(2, "0")}`, [A, B, C] = [id(1), id(2), id(3)], owner = (x) => "OWNER OF " + x;
== fake-flight.mjs (6 lines)
// Real local server and real backend code, with a made-up key. The pretend data.gov.in has a delay and an outcome for each number, and keeps a list of every lookup.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123"; let plan = {}, log = []; const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const j = (b, s = 200) => new Response(JSON.stringify(b), { status: s });
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"); const entry = { id, start: Date.now(), end: null, overlaps: log.filter((e) => e.id === id && !e.end).length }; log.push(entry); const { ms = 60, fail } = plan[id] ?? {};
  await sleep(ms); entry.end = Date.now(); signal.throwIfAborted(); if (fail) return j({}, 403); return j({ status: "ok", records: [{ CIN: id, CompanyName: "OWNER OF " + id, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
== page-fix.mjs (100 lines)
import { launch } from "./cdp.mjs";
const c = await launch(); let bad=0, n=0;
const ok=(name,cond,info="")=>{ n++; if(!cond) bad++; console.log((cond?"ok   ":"FAIL ")+name+(cond?"":"  -> "+JSON.stringify(info))); };
const E=c.evaluate, set=t=>E(`(()=>{const b=document.getElementById("identifiers");b.value=${JSON.stringify(t)};b.dispatchEvent(new Event("input",{bubbles:true}));return 0})()`);
== regress2.mjs (65 lines)
import { launch } from "./cdp.mjs"; const c=await launch(),E=c.evaluate; let bad=0; const wait=ms=>new Promise(r=>setTimeout(r,ms));
const ok=(n,x,i="")=>{if(!x)bad++;console.log((x?"ok   ":"FAIL ")+n+(x?"":" -> "+JSON.stringify(i)))};
const cin=n=>"U74999DL2020PTC"+String(n).padStart(6,"0"), cins=n=>Array.from({length:n},(_,i)=>cin(i));
const st=async()=>JSON.parse(await E(`(()=>{const g=i=>document.getElementById(i),v=e=>e.getClientRects().length>0;return JSON.stringify({results:v(g("results")),notice:v(g("outdated-notice")),noticeText:g("outdated-notice").textContent,heading:g("results-heading").textContent,summary:g("summary").textContent,items:g("result-list").children.length,error:v(g("input-error"))?g("input-error").textContent:null,invalid:g(
== behave.mjs (86 lines)
import { launch } from "./cdp.mjs";
const c = await launch(); let bad=0;
const ok=(name,cond,info="")=>{ if(!cond) bad++; console.log((cond?"ok   ":"FAIL ")+name+(cond?"":"  -> "+JSON.stringify(info))); };
const E=c.evaluate, set=t=>E(`document.getElementById("identifiers").value=${JSON.stringify(t)};0`);
== http.mjs (6 lines)
import { request } from "node:http"; import { once } from "node:events";
const send = async (body, { type = "application/json", chunked = false, method = "POST" } = {}) => { const headers = { "Content-Type": type }; if (!chunked) headers["Content-Length"] = Buffer.byteLength(body); const q = request({ host: "127.0.0.1", port: 3000, path: "/api/lookup", method, headers, agent: false }); if (chunked) for (let i = 0; i < body.length; i += 65536) q.write(body.slice(i, i + 65536)); q.end(chunk
const asked = async () => Number(await (await fetch("http://127.0.0.1:3999/")).text()); const j = (x) => JSON.stringify({ identifiers: x }), CIN = "L17110MH1973PLC019786", cin = (i) => `U74999DL2020PTC${String(i).padStart(6, "0")}`;
const cases = { "900 tiny entries (the case from the review)": [j(Array(900).fill(1))], "51 short entries, one valid": [j([CIN, ...Array(50).fill("x")])], "2,001 bytes": [j([CIN]).padEnd(2001)], "4 MB, size stated": [j([CIN]).padEnd(4e6)], "4 MB, size not stated (chunked)": [j([CIN]).padEnd(4e6), { chunked: true }], "100,000 CINs": [j(Array(1e5).fill(CIN))],
== fake-fix.mjs (14 lines)
// Real local server and real backend code, with a made-up key and a pretend data.gov.in.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123";
const names = { "U99999DL9999PLC905030": ["BAD DATE LIMITED","Active","Unlisted","delhi","9999-12-31"], "U74999DL2019PTC000777": ["REALLY PUBLIC LIMITED","Active","Unlisted","delhi","2019-01-01","Public"], "U74999DL2019PLN000778": ["NIDHI LIMITED","Active","Unlisted","delhi","2019-01-01","Public"], "U74999DL2019PTC000779": ["BLANK STATE PRIVATE LIMITED","Active","","","2019-01-01"], "U74999DL2019PTC000780": ["","","U
const j = (b, s = 200) => new Response(JSON.stringify(b), { status: s }); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
ports free
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 577 · Bash: Repeat the in-flight, page and regression checks in real Chrome · 16:07:59</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
echo "=== 1. The six sequences for numbers in flight (fake-flight)"; node fake-flight.mjs > flight-server.log 2>&1 & FP=$!; sleep 2; timeout 170 node six.mjs > six.out 2>&1; echo "exit $?"; grep -c "^   ok" six.out; grep -E "FAIL|passed" six.out; kill $FP; sleep 1
echo "=== 2. The page, end to end (fake-fix)"; node fake-fix.mjs > fix-server.log 2>&1 & FP=$!; sleep 2; timeout 170 node page-fix.mjs > page-fix.out 2>&1; echo "page-fix: exit $? | ok $(grep -c '^ok' page-fix.out) | FAIL $(grep -c '^FAIL' page-fix.out)"; grep '^FAIL' page-fix.out
curl -s "http://127.0.0.1:3999/?mode=normal" > /dev/null; timeout 170 node regress2.mjs > regress2.out 2>&1; echo "regress2: exit $? | ok $(grep -c '^ok' regress2.out) | FAIL $(grep -c '^FAIL' regress2.out)"; grep '^FAIL' regress2.out
kill $FP; sleep 1; rm -rf chrome-*; tail -3 page-fix.out | cut -c1-200; tail -2 regress2.out | cut -c1-200
```

**description:** `Repeat the in-flight, page and regression checks in real Chrome`

**timeout:** `590000`

</details>

<details>
<summary>Tool call 578 · Bash: Repeat the behaviour and hostile-request checks and search the logs for the made-up key · 16:08:02</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
node fake-fix.mjs > fix-server2.log 2>&1 & FP=$!; sleep 2; echo "=== 3. Behaviour"; timeout 170 node behave.mjs > behave.out 2>&1; echo "exit $? | ok $(grep -c '^ok' behave.out) | FAIL $(grep -c '^FAIL' behave.out)"; grep '^FAIL' behave.out | cut -c1-300
echo "=== 4. Hostile requests over real HTTP"; timeout 100 node http.mjs 2>&1 | cut -c1-230; kill $FP; sleep 1; rm -rf chrome-*; echo "=== server logs"; sort flight-server.log fix-server.log fix-server2.log | uniq -c | sort -rn | cut -c1-200 | head -20; echo "key in any log or output: $(grep -l 'MADE-UP-KEY' *.log six.out page-fix.out regress2.out behave.out late*.out 2>/dev/null | tr '\n' ' ')"
```

**description:** `Repeat the behaviour and hostile-request checks and search the logs for the made-up key`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 577 · 16:09:35</summary>

```text
=== 1. The six sequences for numbers in flight (fake-flight)
exit 0
27
27 of 27 passed
=== 2. The page, end to end (fake-fix)
page-fix: exit 0 | ok 47 | FAIL 0
regress2: exit 0 | ok 82 | FAIL 0
ok   T37: missing details are announced, CIN's state used
console: []
47 of 47 passed
ok   no unexpected page errors
failures: 0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 578 · 16:13:13</summary>

```text
=== 3. Behaviour
exit 0 | ok 53 | FAIL 1
FAIL only registration wording is the disclaimer  -> ["etails marked “From register” come from a date","f Corporate Affairs register, published on dat","cember 2026, it had registrations up to 5 Augu"]
=== 4. Hostile requests over real HTTP
900 tiny entries (the case from the review)        1817 bytes -> 400     46 bytes | lookups: 0 | {"error":"Send at most 50 entries at a time."}
51 short entries, one valid                         241 bytes -> 400     46 bytes | lookups: 0 | {"error":"Send at most 50 entries at a time."}
2,001 bytes                                        2001 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
4 MB, size stated                               4000000 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
4 MB, size not stated (chunked)                 4000000 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
100,000 CINs                                    2400017 bytes -> 413     64 bytes | lookups: 0 | {"error":"This request is too large. The limit is 2,000 bytes."}
900 levels of nesting                              1818 bytes -> 200    287 bytes | lookups: 0 
50 entries of every kind                            661 bytes -> 200   9709 bytes | lookups: 14 
26 valid                                            641 bytes -> 400     55 bytes | lookups: 0 | {"error":"Send between 1 and 25 valid CINs or LLPINs."}
not JSON at all                                      33 bytes -> 400     55 bytes | lookups: 0 | {"error":"Send between 1 and 25 valid CINs or LLPINs."}
a form                                               41 bytes -> 415     37 bytes | lookups: 0 | {"error":"Send the request as JSON."}
GET                                                   0 bytes -> 405     18 bytes | lookups: 0 | Method not allowed
=== server logs
      4 Register lookup: 1 of 7 unavailable (http_403: 1)
      3 Register lookup: 1 of 1 unavailable (http_403: 1)
      3 Press Ctrl+C to stop.
      3 CIN Checker is running at http://localhost:3000
      1 Register lookup: 20 of 20 unavailable (rate_limited: 20)
      1 Register lookup: 2 of 2 unavailable (connection_failed: 2)
      1 Register lookup: 1 of 5 unavailable (http_403: 1)
key in any log or output:
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:13:21**

All as before: the one failure in the third set is a known quirk, since that old script assumed the page never mentions the register, which stopped being true once the lookup existed. Next I'm gathering fresh evidence on redirects, malicious text, and bad register answers.



<details>
<summary>Tool call 579 · Bash: Repeat the redirect experiment and list malicious-text checks, requests and log statements · 16:13:24</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
echo "=== redirects: real fetch(), two real local servers"; timeout 100 node exp-redirect.mjs 2>&1 | cut -c1-260
echo; echo "=== malicious text, in the browser runs and automated tests"; grep -hiE "script|html|markup|plain text|alert|onerror|injection" page-fix.out regress2.out behave.out | cut -c1-150 | sort -u; grep -hiE "✔.*(<|script|html|markup|plain text|code)" final-test1.log | cut -c1-150 | head -14
echo; echo "=== who can follow a redirect or send the key"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -rnE "fetch\(|redirect" api src public/js scripts/dev-server.js | cut -c1-170; echo "--- writes to logs"; grep -rnE "console\.(log|error|warn|info)" api src public/js scripts/dev-server.js | cut -c1-190
```

**description:** `Repeat the redirect experiment and list malicious-text checks, requests and log statements`

**timeout:** `120000`

</details>

<details>
<summary>Tool call 580 · Bash: Check whether the deliberate-mistake run is newer than the last code change · 16:13:25</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; head -14 mut5.mjs | cut -c1-600; wc -l mut5.mjs; tail -5 mut5.out | cut -c1-300; ls -la --time-sort=yes mut5.out 2>/dev/null || ls -la mut5.out; ls -la "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"{api/lookup.js,src/register.js,public/js/lookup.js,public/js/app.js,tests/lookup-api.test.js,tests/app.test.js}
```

**description:** `Check whether the deliberate-mistake run is newer than the last code change`

</details>

<details>
<summary>Output of tool call 579 · 16:13:31</summary>

```text
=== redirects: real fetch(), two real local servers
301 | register asked 2 times | other site visited 0 times | unavailable connection_failed
302 | register asked 2 times | other site visited 0 times | unavailable connection_failed
303 | register asked 2 times | other site visited 0 times | unavailable connection_failed
307 | register asked 2 times | other site visited 0 times | unavailable connection_failed
308 | register asked 2 times | other site visited 0 times | unavailable connection_failed
hosting-check.js | register asked 1 | other site visited 0 | {"region":"unknown","cin":"L17110MH1973PLC019786","formatValid":true,"outcome":"unavailable","reason":"connection_failed","companyName":null,"companyStatus":nul
logs: ["Hosting check: unavailable (connection_failed)"] | key in logs or reply: false
IF redirects were followed: other site visited 1 time, and it would see the key: true | found

=== malicious text, in the browser runs and automated tests
ok   HTML from the register is shown as text and never runs
ok   pasted HTML never runs and creates no elements
ok   without JavaScript, a message appears
  ✔ encoded traversal (12.6614ms)
  ✔ double-encoded traversal (10.5617ms)
  ✔ decodes every part of a real CIN (6.9232ms)
  ✔ decodes an unlisted private company (7.5754ms)
  ✔ old and new codes give the same state (0.5898ms)
  ✔ rejects digits from other scripts (0.5131ms)
  ✔ T12: reports every error, in order, and decodes nothing (0.3994ms)
  ✔ codes with an unconfirmed meaning also warn (0.505ms)
  ✔ several warnings appear in the order of the CIN, and nothing decoded is lost (0.5162ms)
  ✔ decodes only LLP, and nothing about state, year or listing (0.5227ms)
  ✔ digits from another script (0.9891ms)
  ✔ T9: HTML is kept as plain text (1.2917ms)
  ✔ T71: an entry past the limit is still valid and decoded (7.211ms)
  ✔ HTML (2.2163ms)

=== who can follow a redirect or send the key
api/hosting-check.js:46:    const response = await fetch(address, {
api/hosting-check.js:48:      redirect: "error", // never follow a redirect, which could send the key to another site
src/register.js:80:    const response = await fetch(address, {
src/register.js:82:      redirect: "error", // following a redirect could send the key to another site
public/js/lookup.js:21:    const response = await fetch("/api/lookup", {
--- writes to logs
api/hosting-check.js:23:  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);
api/lookup.js:113:  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
public/js/app.js:66:      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
public/js/app.js:127:  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
scripts/dev-server.js:68:      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private
scripts/dev-server.js:93:  console.error(inUse ? `Port ${PORT} is already in use. Is the server already running?` : error.message);
scripts/dev-server.js:99:  console.log(`CIN Checker is running at http://localhost:${server.address().port}`);
scripts/dev-server.js:100:  console.log("Press Ctrl+C to stop.");
```

</details>

<details>
<summary>Output of tool call 580 · 16:13:44</summary>

```text
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"; import { spawnSync } from "node:child_process";
const P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", M = "mut5dir/";
const A = "public/js/app.js", R = "public/js/results.js", L = "api/lookup.js", G = "src/register.js", K = "public/js/lookup.js", V = "vercel.json";
const list = [
 [A, "sends an empty request", "  if (needed.length === 0) return;\n", ""],
 [A, "running numbers are not marked", "  for (const identifier of unanswered) registerResults.set(identifier, WAITING);\n", ""],
 [A, "asks about everything again", "identifiers.filter((identifier) => !registerResults.has(identifier))", "[...identifiers]"],
 [A, "failed lookups are never forgotten", 'if (outcome === "unavailable") registerResults.delete(identifier);', ""],
 [A, "a check forgets everything", 'if (outcome === "unavailable") registerResults.delete(identifier);', "registerResults.delete(identifier);"],
 [A, "a check forgets running lookups", 'if (outcome === "unavailable") registerResults', 'if (outcome === "unavailable" || outcome === "waiting") registerResults'],
 [A, "clearing keeps the old entries", "  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back\n", ""],
 [A, "clearing does not update the button", "  resultList.replaceChildren();\n  updateCheckButton();\n", "  resultList.replaceChildren();\n"],
 [A, "a reply does not update the button", "  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off\n", ""],
 [A, "the button is updated after drawing", "  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off\n  showAnswers(answers.map((answer) => answer.identifier));", "  showAnswers(answers.map((answer) => answer.identifier));\n  updateCheckButton();"],
96 mut5.mjs
caught  register.js 599 bytes                                 25 of the largest records and 25 entries with every possible mistake: at most 30
caught  register.js record size in characters                 SEC-9: a record of more than 600 bytes is not used, because real ones have about
caught  register.js the log or reply shows the address        API-9: a redirect is never followed, so the key never reaches another site

80 of 81 caught. Missed: no second check inside the click
-rw-r--r-- 1 PRATHAM 197121 9687 Dec 30 15:22 mut5.out
-rw-r--r-- 1 PRATHAM 197121  5909 Dec 30 15:14 C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/lookup.js
-rw-r--r-- 1 PRATHAM 197121 14198 Dec 30 15:08 C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/app.js
-rw-r--r-- 1 PRATHAM 197121  2076 Dec 30 15:13 C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/lookup.js
-rw-r--r-- 1 PRATHAM 197121  6750 Dec 30 15:14 C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js
-rw-r--r-- 1 PRATHAM 197121 21085 Dec 30 15:13 C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests/app.test.js
-rw-r--r-- 1 PRATHAM 197121 20788 Dec 30 15:16 C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests/lookup-api.test.js
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 16:13:47 IST

The deliberate-mistake run (80 of 81 caught) is newer than the last code or test change, so it still applies. Now the final checks on files, Git, the key and leftover processes.

<details>
<summary>Tool call 581 · Bash: Check changed files, Git state, the API key and leftover processes · 16:13:52</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "== changed in this round (compared with the hashes from before it)"; (sha256sum -c "$S/fix3.before" 2>/dev/null | grep -v ": OK$"); echo "unchanged: $(sha256sum -c "$S/fix3.before" 2>/dev/null | grep -c ': OK$') of $(wc -l < "$S/fix3.before")"
echo "== must be untouched"; sha256sum -c "$S/fix3.before" 2>/dev/null | grep -E "\.env|\.gitignore|research\.md|vercel\.json|package\.json|hosting-check|export_claude|ai-chats|index\.html|styles\.css"
echo "== git"; echo "branch $(git branch --show-current) | HEAD $(git rev-parse --short HEAD) | origin/hosting-test $(git rev-parse --short origin/hosting-test) | main $(git rev-parse --short main) | origin/main $(git rev-parse --short origin/main)"; echo "staged files: $(git diff --cached --name-only 2>/dev/null | wc -l) | stashes: $(git stash list | wc -l)"; git status --short 2>/dev/null
echo "== new files since the round began"; git ls-files --others --exclude-standard | grep -v "^ai-chats/"
echo "== key scan (file names only)"; python -X utf8 "$S/scan-now.py"
echo "== leftovers"; (netstat -ano | grep -E ":(3000|3001|3999) .*LISTEN") || echo "ports 3000, 3001 and 3999 are free"; ls -d "$S"/chrome-* 2>/dev/null || echo "no Chrome profiles left"
```

**description:** `Check changed files, Git state, the API key and leftover processes`

</details>

<details>
<summary>Tool call 582 · PowerShell: Look for test servers or test browsers that are still running · 16:13:54</summary>

**command:**

```powershell
Get-CimInstance Win32_Process -Filter "Name='node.exe' OR Name='chrome.exe'" | Where-Object { $_.CommandLine -match 'scratchpad|fake-|cdp|dev-server|chrome-\d' } | Select-Object ProcessId, Name, @{n='Started';e={$_.CreationDate}} | Format-Table -AutoSize; "checked"
```

**description:** `Look for test servers or test browsers that are still running`

</details>

<details>
<summary>Output of tool call 581 · 16:14:03</summary>

```text
== changed in this round (compared with the hashes from before it)
CLAUDE.md: FAILED
README.md: FAILED
api/lookup.js: FAILED
docs/architecture.md: FAILED
docs/requirements.md: FAILED
public/js/app.js: FAILED
public/js/lookup.js: FAILED
src/register.js: FAILED
tests/app.test.js: FAILED
tests/lookup-api.test.js: FAILED
tests/lookup.test.js: FAILED
tests/register.test.js: FAILED
unchanged: 24 of 36
== must be untouched
.env: OK
.gitignore: OK
ai-chats/.gitkeep: OK
ai-chats/claude-code/cin-checker-full-chat.md: OK
api/hosting-check.js: OK
docs/research.md: OK
package.json: OK
public/index.html: OK
public/styles.css: OK
scripts/export_claude_chats.py: OK
vercel.json: OK
== git
branch hosting-test | HEAD 451cfd7 | origin/hosting-test 451cfd7 | main be87d0a | origin/main be87d0a
staged files: 0 | stashes: 0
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
== new files since the round began
api/lookup.js
public/js/lookup.js
scripts/export_claude_chats.py
src/register.js
tests/app.test.js
tests/lookup-api.test.js
tests/lookup.test.js
tests/register.test.js
== key scan (file names only)
project files scanned 35 | files holding the key: none | files matching a token pattern: ['scripts/export_claude_chats.py']
scratchpad files holding the key: none
.env ignored by git: True | .env ever committed: False
== leftovers
ports 3000, 3001 and 3999 are free
no Chrome profiles left
```

</details>

<details>
<summary>Output of tool call 582 · 16:14:07</summary>

```text
checked
```

</details>

### Claude · 30 December 2026, 16:14:13 IST

Everything outside the 12 intended files is unchanged, nothing is staged, and `main` is where it was. Last, I'll regenerate the review files and read this round's code changes once more.

<details>
<summary>Tool call 583 · Bash: Create the review files and show this round's code changes · 16:14:17</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; mkdir -p review; rm -f review/*
for f in CLAUDE.md README.md docs/requirements.md docs/architecture.md api/lookup.js src/register.js public/js/lookup.js public/js/app.js tests/app.test.js tests/lookup.test.js tests/lookup-api.test.js tests/register.test.js; do diff -u --label "before/$f" --label "after/$f" "fix3-backup/$f" "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/$f"; done > review/this-round.diff
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; { git diff HEAD 2>/dev/null; for f in api/lookup.js public/js/lookup.js src/register.js tests/app.test.js tests/lookup-api.test.js tests/lookup.test.js tests/register.test.js; do git diff --no-index /dev/null "$f" 2>/dev/null; done; } > "$S/review/everything-uncommitted.diff"
cd "$S/review"; for f in *.diff; do echo "$f: $(grep -c '^+[^+]' $f) added, $(grep -c '^-[^-]' $f) removed, $(grep -cE '^(\+\+\+) ' $f) files | export or env files inside: $(grep -cE '^\+\+\+ .*(ai-chats|export_claude|\.env)' $f)"; done
echo; sed -n '/^--- before\/api\/lookup.js/,/^--- before\/tests\/app.test.js/p' this-round.diff
```

**description:** `Create the review files and show this round's code changes`

</details>

<details>
<summary>Output of tool call 583 · 16:14:27</summary>

```text
rm: cannot remove 'review/head': Is a directory
rm: cannot remove 'review/mut': Is a directory
rm: cannot remove 'review/run': Is a directory
everything-uncommitted.diff: 2200 added, 70 removed, 21 files | export or env files inside: 0
this-round.diff: 462 added, 94 removed, 12 files | export or env files inside: 0

--- before/api/lookup.js
+++ after/api/lookup.js
@@ -6,19 +6,27 @@
 //          outcome: "found", "not_found" or "unavailable"
 //          reason:  null, or for "unavailable": "rate_limited" or "error"
 //          record:  null, or for "found": the details from src/register.js
+// Match these results to entries by "identifier", not by their order.
 //
 // An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
-// has the outcome "invalid" or "not_supported", and "errors" that say exactly what is wrong.
-// Match results to entries by "identifier", not by position.
+// has the outcome "invalid" or "not_supported", and two more details:
+//          position: its place in the request, counting from 1
+//          errors:   exactly what is wrong, as [{ code, message }, ...]
 
 import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
 import { MAX_LOOKUPS } from "../public/js/list.js";
 import { lookUpAll } from "../src/register.js";
 
-// Limits for one request (IN-15). Our page needs far less: 25 CINs are about 600 bytes.
+// Limits for one request (IN-18). Our page needs far less: 25 CINs are about 600 bytes.
 const MAX_REQUEST_BYTES = 2_000;
 const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
 
+// Limits for the reply (SEC-9), because explaining a mistake can take 30 times as much text as the
+// mistake itself. With them, a reply never has more than 30,000 bytes. The calculation is in
+// docs/architecture.md, section 5.
+const MAX_ERROR_BYTES = 5_000; // for all entries together. Enough to explain 25 ordinary mistakes in full
+const MAX_REPEATED_CHARACTERS = 100; // of an entry that is not valid
+
 export async function POST(request) {
   // A form on another website cannot send JSON without permission, and we never give it.
   if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
@@ -29,8 +37,6 @@
     return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
   }
 
-  // Explaining what is wrong with an entry takes much more text than the entry itself. Without this
-  // limit, a small request with hundreds of bad entries would get a very large reply.
   const list = readList(text);
   if (list.length > MAX_ENTRIES) return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`);
 
@@ -45,8 +51,7 @@
 
   const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
   logProblems(lookups);
-  const rejected = entries.filter((entry) => !entry.valid).map(describeRejected);
-  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...rejected] });
+  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...describeRejected(entries)] });
 }
 
 // Returns the text of the request, or null if it is too large. Most requests say how large they
@@ -67,10 +72,36 @@
   }
 }
 
-// "identifier" is exactly what was sent, so that the sender can recognise it.
-function describeRejected({ kind, original, errors }) {
-  const outcome = kind === "FOREIGN" ? "not_supported" : "invalid"; // a foreign number is not "invalid" (ID-2)
-  return { identifier: original, outcome, reason: null, record: null, errors };
+// Gives a result for each entry that is not valid.
+function describeRejected(entries) {
+  let room = MAX_ERROR_BYTES;
+
+  // When there is no room left, an error has only its code, such as "CIN_STATE", and no message.
+  function describeError(error) {
+    room -= Buffer.byteLength(JSON.stringify(error));
+    return room >= 0 ? error : { code: error.code };
+  }
+
+  return entries
+    .map((entry, index) => ({ ...entry, position: index + 1 }))
+    .filter((entry) => !entry.valid)
+    .map(({ kind, original, position, errors }) => ({
+      identifier: shorten(original),
+      position,
+      outcome: kind === "FOREIGN" ? "not_supported" : "invalid", // a foreign number is not "invalid" (ID-2)
+      reason: null,
+      record: null,
+      errors: errors.map(describeError),
+    }));
+}
+
+// Repeats what was sent, so that the sender can recognise it, but never a very long text.
+// "position" says exactly which entry it was.
+function shorten(entry) {
+  const text = typeof entry === "string" ? entry : JSON.stringify(entry);
+  const characters = [...text]; // by character, so an emoji is never cut in half
+  if (characters.length <= MAX_REPEATED_CHARACTERS) return entry;
+  return `${characters.slice(0, MAX_REPEATED_CHARACTERS).join("")}…`;
 }
 
 // Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
--- before/src/register.js
+++ after/src/register.js
@@ -7,13 +7,17 @@
 
 const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
 
-const LIMITS = {
+export const LIMITS = {
   atOnce: 3, // API-3
   attemptMs: 8_000, // API-4
   retryDelayMs: 1_000, // API-5
   totalMs: 30_000, // API-7
 };
 
+// The record of Reliance takes about 150 bytes. One this large is damaged, and would make our own
+// reply very large (SEC-9).
+const MAX_RECORD_BYTES = 600;
+
 // Problems that may pass by themselves. Being rate limited is not one of them (API-5).
 const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
 
@@ -96,7 +100,10 @@
 
   const [found] = reply.records;
   if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
-  return { outcome: "found", reason: null, record: readRecord(found, today) };
+
+  const record = readRecord(found, today);
+  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("unexpected_reply");
+  return { outcome: "found", reason: null, record };
 }
 
 // Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
--- before/public/js/lookup.js
+++ after/public/js/lookup.js
@@ -1,14 +1,22 @@
 // Asks our backend to look up identifiers in the register. It never touches the page.
 // The backend adds the API key, so nothing secret is here.
 
-const WAIT_LIMIT_MS = 35_000; // a little longer than the backend's own limit of 30 seconds
+// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
+//
+// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
+// this leaves 5 seconds for a slow connection.
+export const WAIT_LIMIT_MS = 35_000;
+
+// The request itself stays open for longer, because a late answer is still useful. After 60 seconds
+// it is closed. Vercel stops the backend after 40 (vercel.json), so nothing should still be running.
+export const REQUEST_LIMIT_MS = 60_000;
 
 // Gives one result for each identifier: { identifier, outcome, reason, record }.
-// It never throws. If anything goes wrong, the results say "unavailable".
+// It never throws, and always ends. If anything goes wrong, the results say "unavailable".
 // "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
 // because the backend would finish it anyway and its answers are still useful (UX-4).
 export async function lookUpRegister(identifiers, request = new AbortController()) {
-  const timer = setTimeout(() => request.abort(), WAIT_LIMIT_MS);
+  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
   try {
     const response = await fetch("/api/lookup", {
       method: "POST",
@@ -29,6 +37,7 @@
   }
 }
 
-function unavailable(identifier) {
+// The result for an identifier when we have no answer.
+export function unavailable(identifier) {
   return { identifier, outcome: "unavailable", reason: "error", record: null };
 }
--- before/public/js/app.js
+++ after/public/js/app.js
@@ -5,7 +5,7 @@
 
 import { currentYearInIndia } from "./identifiers.js";
 import { checkList } from "./list.js";
-import { lookUpRegister } from "./lookup.js";
+import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
 import {
   filterEntries,
   getDetails,
@@ -45,6 +45,10 @@
 // page was opened, whatever is in the text box now. Nothing in here is asked about again (UX-4).
 const registerResults = new Map();
 
+// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
+// them, but our backend may still be working on them, so they are not sent again (UX-10).
+const inOpenRequests = new Set();
+
 textBox.addEventListener("input", safely(handleTextChange));
 checkButton.addEventListener("click", safely(checkOnce));
 exampleButton.addEventListener("click", safely(fillExample));
@@ -176,17 +180,28 @@
 // ---------- The register ----------
 
 // Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
-// an earlier check is waiting for one and this check will share it. So there is never more than one
-// request at a time for an identifier, and two replies can never disagree about it (UX-4).
+// are in a request that is still open, and this check will share its answer. So there is never more
+// than one request at a time for an identifier, and two replies can never disagree about it (UX-4).
 async function startLookup(identifiers) {
-  const needed = identifiers.filter((identifier) => !registerResults.has(identifier));
+  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
+  for (const identifier of unanswered) registerResults.set(identifier, WAITING);
+
+  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
   if (needed.length === 0) return;
+  for (const identifier of needed) inOpenRequests.add(identifier);
+
+  // After the time limit the page stops waiting, so the user can go on. The request stays open.
+  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
+  const answers = await lookUpRegister(needed); // never throws, and always ends
+  clearTimeout(timer);
+  for (const identifier of needed) inOpenRequests.delete(identifier);
+  saveAnswers(answers);
+}
 
-  for (const identifier of needed) registerResults.set(identifier, WAITING);
-  const answers = await lookUpRegister(needed); // never throws, and never waits for ever
+function saveAnswers(answers) {
   for (const answer of answers) registerResults.set(answer.identifier, answer);
   updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
-  showAnswers(needed);
+  showAnswers(answers.map((answer) => answer.identifier));
 }
 
 // Fills in the entries on the page that were waiting for these answers. There may be none, because
--- before/tests/app.test.js
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 16:14:35 IST

The code reads as intended. One last look at the small changes in `CLAUDE.md` and the README, and at my saved notes for this project, in case something there is out of date.

<details>
<summary>Tool call 584 · Bash: Show the CLAUDE.md and README changes and list the saved project notes · 16:14:36</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; sed -n '/^--- before\/CLAUDE.md/,/^--- before\/docs\/requirements.md/p' review/this-round.diff | grep -E "^[+-]" | tr -d '\r'; echo; M="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/memory"; ls "$M" 2>/dev/null; cat "$M/MEMORY.md" 2>/dev/null
```

**description:** `Show the CLAUDE.md and README changes and list the saved project notes`

</details>

<details>
<summary>Output of tool call 584 (error) · 16:15:02</summary>

```text
Exit code 1
--- before/CLAUDE.md
+++ after/CLAUDE.md
-  - Approved behaviour is in `docs/requirements.md`. Section 16.4 there records the differences. The developer's decisions in it replace the older text.
+  - Approved behaviour is in `docs/requirements.md`. Its section 16.4 is only a record of what changed, and lists the numbers that the developer has not confirmed yet.
-  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries. `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total, and it stops when rate limited.
+  - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers are not sent again, and a late answer is still used (UX-10).
+  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9).
-- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 387 tests: 386 passed and 1 was skipped, because Windows did not allow a link to a single file.
+- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 407 tests: 406 passed and 1 was skipped, because Windows did not allow a link to a single file.
--- before/README.md
+++ after/README.md
-**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, only new numbers are sent. Those already being looked up are not asked about twice.
+**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, only new numbers are sent. Those already being looked up are not asked about twice. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.
--- before/docs/requirements.md
```

</details>

### Claude · 30 December 2026, 16:15:30 IST

Both files are right. I have no saved notes for this project yet, so I'll keep one with your standing approval rules, because they aren't written in the repository.

<details>
<summary>Tool call 585 · Write: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md · 16:15:33</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md`

**content:**

```text
---
name: approval-gates
description: Actions and edits in CIN Checker that need the developer's explicit approval first (Git, Vercel, approved wording, chat export)
metadata:
  type: feedback
---

Stop and wait for the developer's explicit approval before each of these:

- Staging, committing, pushing or merging. Stage files by name, never `git add .`.
- Any deployment or Vercel change (settings, environment variables, firewall rules).
- Changing approved wording in `docs/requirements.md`. Edit only what they asked for, and list any edit outside that part separately in the report.
- Removing `api/hosting-check.js`.
- Touching `ai-chats/` or `scripts/export_claude_chats.py`. The chats are exported last, after the whole project has shipped.

**Why:** the developer reviews every round, and said that production on `main` must remain completely unchanged until they approve.

**How to apply:** finish the work uncommitted on `hosting-test`, verify it, report exactly what changed and what was not tested, then wait.

```

</details>

<details>
<summary>Output of tool call 585 · 16:15:34</summary>

```text
File created successfully at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\approval-gates.md
```

</details>

<details>
<summary>Tool call 586 · Write: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md · 16:15:34</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md`

**content:**

```text
- [Approval gates](approval-gates.md) — what needs the developer's approval first: Git, Vercel, approved wording, chat export

```

</details>

<details>
<summary>Output of tool call 586 · 16:15:35</summary>

```text
File created successfully at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\MEMORY.md (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 587 · Bash: Run the tests one last time and confirm the final Git state · 16:15:36</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; timeout 100 npm test 2>&1 | grep -E "^(#|ℹ) (tests|pass|fail|skipped)" | tr '\n' ' '; echo; echo "staged: $(git diff --cached --name-only 2>/dev/null | wc -l) | branch: $(git branch --show-current) | HEAD: $(git rev-parse --short HEAD) | main: $(git rev-parse --short main) | paths in status: $(git status --short 2>/dev/null | wc -l)"
```

**description:** `Run the tests one last time and confirm the final Git state`

</details>

<details>
<summary>Output of tool call 587 · 16:16:00</summary>

```text
ℹ tests 407 ℹ pass 406 ℹ fail 0 ℹ skipped 1 
staged: 0 | branch: hosting-test | HEAD: 451cfd7 | main: be87d0a | paths in status: 23
```

</details>

### Claude · 30 December 2026, 16:16:18 IST

All six corrections are done, and the full test suite passes. Nothing is staged, committed, pushed or deployed, and `main` is unchanged. I didn't contact data.gov.in, change any Vercel settings, or touch the chat export or its script.

I also fixed a bug: when the browser gave up at 35 seconds and you tried again, the backend ran the same lookup twice and the late answer was thrown away.

## 1. Files changed (12)

- **Code:** [api/lookup.js](api/lookup.js), [src/register.js](src/register.js), [public/js/lookup.js](public/js/lookup.js), [public/js/app.js](public/js/app.js)
- **Tests:** [app](tests/app.test.js), [lookup](tests/lookup.test.js), [lookup-api](tests/lookup-api.test.js), [register](tests/register.test.js)
- **Documents:** [requirements.md](docs/requirements.md), [architecture.md](docs/architecture.md), [CLAUDE.md](CLAUDE.md), [README.md](README.md)

## 2. Section 10 wording

A script compared all 31 messages in Section 10 with what the code shows: no differences.

| Message | Before | Now |
|---|---|---|
| Not found | "The copy is not live, and some records are missing." | "It is a dated copy, and some records are missing." |
| Unavailable | "The format is valid, but we could not check the register right now. Try again in a few minutes." | "The format is valid, but registration information could not be retrieved right now. Try again in a few minutes." |
| Rate limited | "The format is valid, but the register is receiving too many requests right now. Try again in a few minutes." | "The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes." |
| Unusable date, company | Not listed | "The register's date is not usable, so this year comes from the CIN." |
| Unusable date, LLP | Not listed | "The register's date is not usable." |
| UX-2 hint | "Did you mean the number 0?" or "…1?" | "Did you mean the number 0 instead of the letter O?" or "Did you mean the number 1 instead of the letter I?" |
| `CIN_INDUSTRY` example | Without the hint | Ends with the 0/O hint |

- **UX-4 before:** "Prevent the same submission from being sent twice while it is running."
- **UX-4 now:** "Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded."
- **UX-10 (new):** "If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results."

**Outside Section 10, please check these too:**
- New rules IN-18 (request limits), API-9 (redirects) and SEC-9 (reply size), and a redirect row in the API response table.
- One added sentence each in OUT-5 and DATA-6, and an updated status line.
- Tests T91–T94 are new, and T89 and T90 moved out of Section 16.4.
- Section 16.4 is now only a record of what changed.

## 3. Maximum response size

The 62 KB came mostly from explanations: one 31-byte entry with 7 mistakes got a 1,217-byte answer. I also found a worse case: damaged register records with very long text could turn a 617-byte request into about 1 MB.

| Request | Before | Now |
|---|---|---|
| 50 entries with as many mistakes as possible | about 62,000 bytes | about 18,500 bytes |
| 25 CINs with damaged register records | about 1,000,000 bytes | 2,363 bytes |
| Largest possible reply | no limit | **29,522 bytes** (calculated) |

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

| After | What ends |
|---|---|
| 30 s | The backend's lookups (measured: 30.05 s) |
| 35 s | The page's waiting: message shown, button back |
| 40 s | The backend itself, stopped by Vercel |
| 60 s | The browser's request |

The 5 seconds between the first two are for a slow connection. The backend does not stop when the page does, so trying again sends nothing new while the first request is open. A late answer is shown and changes no other result.

## 6. Tests

**407 tests: 406 passed, 0 failed, 1 skipped.** The skipped one needs a file link that Windows did not allow.

- **Request limits:** exactly 2,000 and 2,001 bytes, 50 and 51 entries, 25 valid with 25 invalid, and 2-, 3- and 4-byte characters.
- **Chrome:** 28 time-limit checks with real waiting all passed, as did 156 repeated page checks. One older script passed 53 of 54; it still expects the page never to mention the register.
- **Hostile requests:** all 12 were handled safely, with no key in the logs.
- **Existing tests I changed:**
  - The 35-second test moved to the page tests.
  - The approximate byte test and the old reply-size test became stricter.
  - One expected result gained `position`.

## 7. Remaining limitations

- `api/lookup.js` has not run on Vercel, and I did not repeat the real-data tests.
- Safari, Firefox, real phones and screen readers are untested.
- Repeated requests are not limited until a Vercel firewall rule exists.
- A lost connection, a reload or another tab can still repeat a lookup.
- If a connection dies silently, a retry may wait until the 60-second mark before a new request can be sent.

## Questions for you

1. Do you approve the numbers I chose? They are 60 seconds, 30,000 bytes per reply, 5,000 bytes of explanations, 100 repeated characters and 600 bytes per register record. Section 16.4 lists them as not yet confirmed.
2. Do you approve the additions outside Section 10?

The full diff of this round is in `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\review\this-round.diff`. I'm stopping here for your review.

## User message 65 · 30 December 2026, 16:17:22 IST



<pasted_content id="54b1">
The latest implementation report is received.

My decisions:
- Accept the 60-second browser request timeout.
- Accept the 5,000-byte explanation limit.
- Accept the 100-character entry limit.
- Accept the 600-byte register-record limit provisionally.
- Accept the 30,000-byte response limit provisionally, subject to verification of the claimed 29,522-byte maximum.
- Approve the technical protections for IN-18, API-9 and SEC-9 in principle.
- Accept the stronger UX-4 behavior.

Do not make any further changes yet.

Perform a read-only review of the current implementation.

1. **Response-size proof**
   - Show how the 29,522-byte maximum was calculated.
   - Identify every variable-length field in the response.
   - Explain how UTF-8 encoding, JSON escaping, error messages and arrays are accounted for.
   - Establish whether 29,522 is a genuine upper bound or an observed estimate.
   - If it is only an estimate, say so clearly.

2. **600-byte register record limit**
   - Identify exactly which fields are subject to this limit.
   - Explain what happens when a field or record exceeds the limit.
   - Verify that company name, status, listing status, state, year, class and date cannot be silently corrupted or misleadingly truncated.
   - Show the relevant tests.

3. **Timeout lifecycle**
   - Explain the relationship between the 30-second backend limit, 35-second page timeout, 40-second Vercel execution limit and 60-second browser request timeout.
   - Verify that a retry cannot duplicate a still-running lookup under normal operation.
   - Explain what happens after a network failure or reload.

4. **Requirements additions**
   - Show the exact new wording for IN-18, API-9, SEC-9 and UX-10.
   - Identify any other new requirements introduced in this round.
   - Confirm that Section 10 and Section 16.4 do not contradict each other.

5. **Final diff and test integrity**
   - Show the current git status.
   - Confirm no committed tests were removed or weakened.
   - Identify all changed test expectations.
   - Confirm the chat export and export script remain untouched.
   - Confirm main and Production remain unchanged.

Do not edit any files, stage, commit, push, merge or deploy. Do not contact data.gov.in or modify Vercel settings.

Stop after presenting the evidence.
</pasted_content id="54b1">


### Claude · 30 December 2026, 16:19:43 IST

I'll treat this as strictly read-only. First I'll record the state of every project file and Git reference, so I can show at the end that the review changed nothing.

<details>
<summary>Tool call 588 · Bash: Record the current state of all files and Git references without changing anything · 16:19:47</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; mkdir -p "$S/audit"
find . -path ./.git -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$S/audit/before.sha"; find .git -type f \( -name "index" -o -name "HEAD" -o -name "config" -o -name "packed-refs" -o -path "*/refs/*" -o -path "*/logs/*" \) -print0 | sort -z | xargs -0 sha256sum > "$S/audit/before-git.sha"; wc -l "$S/audit/"*.sha
echo "== git"; git branch --show-current; git log --oneline -3; git status --short 2>/dev/null; echo "staged: $(git diff --cached --name-only 2>/dev/null | wc -l)"
echo "== committed tests"; git ls-tree -r --name-only HEAD tests api src scripts public | tr '\n' ' '; echo; echo "== saved older hash lists and data"; ls "$S" | grep -iE "\.before$|sha|sample|record|real|json" | head -40
```

**description:** `Record the current state of all files and Git references without changing anything`

</details>

<details>
<summary>Tool call 589 · Bash: Read how errors are produced, to find every possible combination of codes · 16:19:48</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 60,330p public/js/identifiers.js
```

**description:** `Read how errors are produced, to find every possible combination of codes`

</details>

<details>
<summary>Output of tool call 588 · 16:20:30</summary>

```text
  14 C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/before-git.sha
  36 C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/audit/before.sha
  50 total
== git
hosting-test
451cfd7 test: add temporary Mumbai hosting check
be87d0a docs: add README
6af5bb1 feat: add core page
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
== committed tests
api/hosting-check.js public/.gitkeep public/index.html public/js/app.js public/js/codes.js public/js/identifiers.js public/js/list.js public/js/results.js public/styles.css scripts/dev-server.js src/.gitkeep tests/.gitkeep tests/dev-server.test.js tests/identifiers.test.js tests/list.test.js tests/results.test.js 
== saved older hash lists and data
before.sha
c.before
feature.before.sha
feature.untracked.before
fix.before
fix2.before
fix3.before
hosting-real.mjs
layout.mjs.final.json
layout.mjs.new.json
layout.mjs.old.json
rev2.before
review.before
untracked.before
```

</details>

<details>
<summary>Output of tool call 589 · 16:20:30</summary>

```text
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
```

</details>

**Progress note · 16:21:38**

The error rules check the cleaned entry, but the reply repeats the original, so an entry with extra spaces around a bad CIN can be truncated and still carry all 7 codes. My earlier calculation missed that case, so I'm reading the rest and testing it.



<details>
<summary>Tool call 590 · Bash: Read the top of the rules file and list every error code and reply field · 16:21:39</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 1,60p public/js/identifiers.js; echo; echo "== every error code in the code that can reach a reply"; grep -noE '(code: |reject\("[A-Z]+", )"[A-Z_]+"' public/js/identifiers.js; echo; echo "== every place that builds a part of a reply"; grep -nE "identifier|outcome|reason|record|errors|position|Response\.json" api/lookup.js src/register.js | grep -v "^\S*\s*//" | cut -c1-190
```

**description:** `Read the top of the rules file and list every error code and reply field`

</details>

<details>
<summary>Output of tool call 590 · 16:21:46</summary>

```text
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

== every error code in the code that can reach a reply
12:code: "CIN_LISTING"
13:code: "CIN_INDUSTRY"
14:code: "CIN_STATE"
15:code: "CIN_YEAR"
16:code: "CIN_TYPE"
17:code: "CIN_NUMBER"
34:code: "NOT_TEXT"
81:code: "CIN_LENGTH"
114:code: "CIN_CHARACTERS"
160:code: "UNKNOWN_STATE_CODE"
166:code: "FUTURE_YEAR"
172:code: "VERY_OLD_YEAR"
178:code: "UNKNOWN_TYPE_CODE"
233:reject("UNKNOWN", "TOO_LONG"
236:reject("UNKNOWN", "MULTIPLE_ON_LINE"
238:reject("FOREIGN", "FOREIGN_NOT_SUPPORTED"
241:reject("UNKNOWN", "NOT_RECOGNISED"
260:code: "LLPIN_FORMAT"
266:code: "LLPIN_HYPHEN"

== every place that builds a part of a reply
api/lookup.js:16:import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
api/lookup.js:47:  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
api/lookup.js:48:  if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
api/lookup.js:52:  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
api/lookup.js:68:    const list = JSON.parse(text)?.identifiers;
api/lookup.js:86:    .map((entry, index) => ({ ...entry, position: index + 1 }))
api/lookup.js:88:    .map(({ kind, original, position, errors }) => ({
api/lookup.js:89:      identifier: shorten(original),
api/lookup.js:90:      position,
api/lookup.js:91:      outcome: kind === "FOREIGN" ? "not_supported" : "invalid", // a foreign number is not "invalid" (ID-2)
api/lookup.js:92:      reason: null,
api/lookup.js:93:      record: null,
api/lookup.js:94:      errors: errors.map(describeError),
api/lookup.js:109:  const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);
api/lookup.js:110:  if (reasons.length === 0) return;
api/lookup.js:112:  const counts = [...new Set(reasons)].map((reason) => `${reason}: ${reasons.filter((other) => other === reason).length}`);
api/lookup.js:113:  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
api/lookup.js:118:  if (result.outcome !== "unavailable" || result.reason === "rate_limited") return result;
api/lookup.js:119:  return { ...result, reason: "error" };
api/lookup.js:127:  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
src/register.js:32:export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
src/register.js:41:    while (next < identifiers.length) {
src/register.js:42:      const position = next++;
src/register.js:43:      const identifier = identifiers[position];
src/register.js:44:      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
src/register.js:56:async function lookUpOne(identifier, run) {
src/register.js:57:  const result = await tryOnce(identifier, run);
src/register.js:59:  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
src/register.js:62:  return tryOnce(identifier, run);
src/register.js:65:async function tryOnce(identifier, run) {
src/register.js:75:    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
src/register.js:89:    return readReply(await response.json(), identifier, run.today);
src/register.js:97:function readReply(reply, identifier, today) {
src/register.js:98:  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
src/register.js:99:  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };
src/register.js:101:  const [found] = reply.records;
src/register.js:102:  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
src/register.js:104:  const record = readRecord(found, today);
src/register.js:105:  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("unexpected_reply");
src/register.js:106:  return { outcome: "found", reason: null, record };
src/register.js:153:function unavailable(reason) {
src/register.js:154:  return { outcome: "unavailable", reason, record: null };
```

</details>

<details>
<summary>Tool call 591 · Bash: Check each assumption behind the size calculation, including the case it did not mention · 16:21:54</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > premises.mjs <<'E'
// Checks every premise of the size calculation. No network: nothing here calls fetch.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; const { checkIdentifier } = await import(P + "public/js/identifiers.js"); const B = (t) => Buffer.byteLength(t), J = (v) => B(JSON.stringify(v));
// Premise 1. JSON escaping never makes a character longer than its shortest spelling in a request. Checked for every Unicode code point.
let worse = 0, checked = 0; const kinds = {}; for (let c = 0; c <= 0x10ffff; c++) { const s = String.fromCodePoint(c), out = J(s) - 2; const lone = c >= 0xd800 && c <= 0xdfff, mustEscape = c < 0x20 || s === '"' || s === "\\" || lone;
  const short = { '"': 2, "\\": 2, "\b": 2, "\f": 2, "\n": 2, "\r": 2, "\t": 2 }[s]; const inRequest = mustEscape ? short ?? 6 : B(s); if (out > inRequest) worse++; if (JSON.parse(JSON.stringify(s)) !== s) throw Error("not the same"); const k = `${inRequest} -> ${out}`; kinds[k] = (kinds[k] ?? 0) + 1; checked++; }
console.log(`1. ${checked.toLocaleString()} code points: ${worse} take more bytes in the reply than their shortest spelling in a request`, kinds);
// Can a raw control character or a raw lone half be in an accepted request? Both must be written as escapes, or the reading fails / replaces them.
const parses = (t) => { try { return JSON.parse(t); } catch { return "refused"; } }; const raw = [...Array(32).keys()].map((c) => parses(`["${String.fromCharCode(c)}"]`)); console.log("   raw control characters accepted by JSON.parse:", raw.filter((r) => r !== "refused").length, "of 32"); const decoded = await new Request("http://x", { method: "POST", body: Buffer.from([0x22, 0xed, 0xa0, 0x80, 0xff, 0x22]) }).text(); console.log("   bytes ED A0 80 FF (not valid UTF-8) are read as:", [...decoded].map((c) => "U+" + c.codePointAt(0).toString(16).toUpperCase()).join(" "), `= ${B(decoded) - 2} bytes after reading, and that is what is measured`);
// Premise 2. Which sets of error codes exist? Every combination of right and wrong parts of a CIN, and every other kind of entry.
const sets = new Map(); const add = (e) => { const r = checkIdentifier(e, 2026); if (r.valid) return; const codes = r.errors.map((x) => x.code), size = codes.reduce((n, code) => n + J({ code }), 0) + codes.length - 1; const key = codes.join(" + "); if (!sets.has(key)) sets.set(key, { size, kind: r.kind, example: e }); };
const parts = [["L", "-"], ["17110", "O7110"], ["MH", "M1"], ["1973", "19A3"], ["PLC", "P1C"], ["019786", "01978A"], ["", "x"]]; for (let m = 0; m < 128; m++) { let t = ""; parts.slice(0, 6).forEach(([a, b], i) => (t += m & (1 << i) ? b : a)); if (m & 64) t = t.slice(0, 20) + "€"; add(t); }
for (const e of ["", "hello", "F06315", "AAA0565", "AA-0565", "AAA–0565", "AAA 0565", "x".repeat(101), "a,b", 1, null, true, [], {}, "L17110MH1973PLC01978", "L17110MH1973PLC0197-", "AAA-0565 AAA-0566", "L1", "🙂".repeat(21)]) add(e);
const list = [...sets].sort((a, b) => b[1].size - a[1].size); console.log(`2. ${list.length} different sets of codes. The largest: ${list[0][0]} = ${list[0][1].size} bytes with commas. Most codes: ${Math.max(...list.map(([k]) => k.split(" + ").length))}`); console.log("   sets with one code:", list.filter(([k]) => !k.includes("+")).map(([k, v]) => `${k} ${v.size}`).join(", "));
// Premise 3. The fixed parts.
const invalid = { identifier: "", position: 50, outcome: "invalid", reason: null, record: null, errors: [] }, found = { identifier: "", outcome: "found", reason: null, record: null }; console.log(`3. around an entry that is not valid: ${J(invalid) - 2} + the text with its quotes ("not_supported": ${J({ ...invalid, outcome: "not_supported" }) - 2}) | around a record: ${J(found) - 2 - 4} + the number with its quotes | start and end: ${J({ results: [] })} | wrapper of the smallest request: ${B('{"identifiers":[]}')}`);
// Premise 4. The case that the earlier calculation did not mention: cut at 100 characters, but still 7 codes.
const padded = " ".repeat(80) + "€€€€€€€1OIOI111OIOIOI", r = checkIdentifier(padded, 2026), cut = [...padded].slice(0, 100).join("") + "…"; console.log(`4. ${[...padded].length} characters with spaces in front: ${r.errors.length} codes, repeated text ${J(padded)} bytes in the request, ${J(cut)} in the reply`);
E
node premises.mjs
```

**description:** `Check each assumption behind the size calculation, including the case it did not mention`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 591 · 16:22:01</summary>

```text
1. 1,114,112 code points: 0 take more bytes in the reply than their shortest spelling in a request {
  '6 -> 6': 2075,
  '2 -> 2': 1927,
  '1 -> 1': 94,
  '3 -> 3': 61440,
  '4 -> 4': 1048576
}
   raw control characters accepted by JSON.parse: 0 of 32
   bytes ED A0 80 FF (not valid UTF-8) are read as: U+22 U+FFFD U+FFFD U+FFFD U+FFFD U+22 = 12 bytes after reading, and that is what is measured
2. 88 different sets of codes. The largest: CIN_CHARACTERS + CIN_LISTING + CIN_INDUSTRY + CIN_STATE + CIN_YEAR + CIN_TYPE + CIN_NUMBER = 155 bytes with commas. Most codes: 7
   sets with one code: FOREIGN_NOT_SUPPORTED 32, MULTIPLE_ON_LINE 27, NOT_RECOGNISED 25, CIN_INDUSTRY 23, LLPIN_HYPHEN 23, LLPIN_FORMAT 23, CIN_NUMBER 21, CIN_LENGTH 21, CIN_STATE 20, CIN_YEAR 19, CIN_TYPE 19, TOO_LONG 19, NOT_TEXT 19
3. around an entry that is not valid: 89 + the text with its quotes ("not_supported": 95) | around a record: 57 + the number with its quotes | start and end: 14 | wrapper of the smallest request: 18
4. 101 characters with spaces in front: 7 codes, repeated text 117 bytes in the request, 119 in the reply
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:22:46**

My earlier bound missed a case where an entry cut at 100 characters keeps all 7 codes and grows by 2 bytes, so the proof table in architecture.md is incomplete. I'm redoing the bound with that case included, then testing it with a stronger search.



<details>
<summary>Tool call 592 · Bash: Work out a complete upper bound that includes the missed case · 16:23:01</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > bound.mjs <<'E'
// A complete upper bound for the reply, with every kind of entry. No network.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; const { checkIdentifier } = await import(P + "public/js/identifiers.js"); const J = (v) => Buffer.byteLength(JSON.stringify(v));
const shorten = (e) => { const t = typeof e === "string" ? e : JSON.stringify(e), c = [...t]; return c.length <= 100 ? e : c.slice(0, 100).join("") + "…"; }; // copied from api/lookup.js
// A. How much larger can one result be than its text in the request (without explanations)? "literal" is the shortest way to write the entry in a request.
const literal = (v) => typeof v === "number" ? shortestNumber(v) : Array.isArray(v) ? 2 + Math.max(0, v.length - 1) + v.reduce((n, x) => n + literal(x), 0) : v && typeof v === "object" ? 2 + Math.max(0, Object.keys(v).length - 1) + Object.entries(v).reduce((n, [k, x]) => n + J(k) + 1 + literal(x), 0) : J(v);
const shortestNumber = (x) => { let best = JSON.stringify(x).length; if (Number.isFinite(x)) { const e = x.toExponential().replace("+", "").replace(/\.?0*e/, "e"); if (Number(e) === x) best = Math.min(best, e.length); } return best; };
const extra = {}, note = (e) => { const r = checkIdentifier(e, 2026); if (r.valid) return; const cut = shorten(e) !== e, type = typeof e !== "string" ? "not text" : r.kind === "FOREIGN" ? "foreign number" : cut ? "text, cut at 100" : "text, up to 100";
  const size = J({ identifier: shorten(e), position: 50, outcome: r.kind === "FOREIGN" ? "not_supported" : "invalid", reason: null, record: null, errors: r.errors.map(({ code }) => ({ code })) }) - literal(e); if (!(size <= extra[type]?.size)) extra[type] = { size, codes: r.errors.length, e }; };
const pick = (a) => a[Math.floor(Math.random() * a.length)], some = (set, n) => Array.from({ length: n }, () => pick(set)).join(""), wrong = ["O", "I", "1", "A", "-", "€", "\u0001", "\ud800", "\u{1F600}", '"', "\\", "\u200B"], blanks = [" ", "\u3000", "\u000b", "\u0001", "\u200B", "\t"];
const value = (d) => { const k = Math.random(); if (d > 3 || k < 0.35) return pick([1e20, -1e20, 0, "", '"', "\\", "\\".repeat(1 + Math.floor(Math.random() * 60)), '"'.repeat(1 + Math.floor(Math.random() * 60)), null, true, 1e-6, "\ud800", "€", 123456]); const n = Math.floor(Math.random() * 14); return k < 0.9 ? Array.from({ length: n }, () => value(d + 1)) : Object.fromEntries(Array.from({ length: Math.min(n, 5) }, (_, i) => [pick(["\\", '"', "a", "\u0001"]).repeat(1 + i), value(d + 1)])); };
for (let i = 0; i < 1_500_000; i++) { const core = some(wrong, 21); note(core); if (i % 3 === 0) note(some(blanks, Math.floor(Math.random() * 130)) + core + some(blanks, Math.floor(Math.random() * 40))); if (i % 5 === 0) note(some(wrong, 1 + Math.floor(Math.random() * 140))); if (i % 4 === 0) { const v = value(0); if (typeof v !== "string") note(v); } }
for (const e of ["F06315", " ".repeat(120) + "F06315", "-" + "O".repeat(20) + " ".repeat(100), ["\\".repeat(200)], ['"'.repeat(200)], Array(60).fill(""), Array(5).fill(1e20), [1e20, "\\".repeat(100)]]) note(e);
console.log("A. Largest difference between a result (codes only) and its own text in the request:"); for (const [k, v] of Object.entries(extra)) console.log(`   ${k.padEnd(17)} ${v.size} bytes, ${v.codes} code(s)`);
// B. The largest single explanation. Text inside a message has at most 100 characters of at most 6 bytes.
let M = 0, which; const big = (e) => { for (const x of checkIdentifier(e, 2026).errors) if (J(x) > M) { M = J(x); which = x.code; } }; for (let c = 0; c < 0xffff; c++) { const s = String.fromCharCode(c); if (/\s/.test(s)) big("AAA" + s.repeat(93) + "0565"), big("AAA" + s.repeat(46) + "–" + s.repeat(46) + "0565"); } for (let i = 0; i < 1_000_000; i++) { big(some(wrong, 21)); big(some([...wrong, "–", " ", "−"], 1 + Math.floor(Math.random() * 10))); }
console.log(`B. Largest single explanation: ${M} bytes (${which}). So using up 5,000 bytes takes at least ${Math.ceil(5000 / M)} explained mistakes, and each of them saves a code of at least 19 bytes.`);
// C. The bound, for every number of valid entries (v) and entries that are not valid (r).
let top = 0, at; for (let v = 0; v <= 25; v++) for (let r = 0; r <= 50 - v; r++) { if (v + r === 0) continue; const n = v + r, text = 2000 - 18 - (n - 1), cuts = Math.min(r, Math.floor(text / 103)); let explain = 0; for (let m = 0; m <= 7 * r; m++) explain = Math.max(explain, Math.min(5000, m * M) - 19 * m);
  const bound = 14 + (n - 1) + text + v * 657 + r * 244 + 2 * cuts + explain; if (bound > top) { top = bound; at = { v, r, cuts, explain, text }; } } console.log(`C. No accepted request can get more than ${top.toLocaleString()} bytes`, at);
E
node bound.mjs
```

**description:** `Work out a complete upper bound that includes the missed case`

**timeout:** `280000`

</details>

<details>
<summary>Output of tool call 592 · 16:27:15</summary>

```text
A. Largest difference between a result (codes only) and its own text in the request:
   text, up to 100   244 bytes, 7 code(s)
   text, cut at 100  246 bytes, 7 code(s)
   not text          210 bytes, 1 code(s)
   foreign number    127 bytes, 1 code(s)
B. Largest single explanation: 682 bytes (LLPIN_HYPHEN). So using up 5,000 bytes takes at least 8 explained mistakes, and each of them saves a code of at least 19 bytes.
C. No accepted request can get more than 29,405 bytes { v: 25, r: 25, cuts: 18, explain: 4848, text: 1933 }
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:27:24**

The full bound comes to 29,405 bytes, so the 29,522 upper limit still holds; the missed case adds 36 bytes, though the documented table double-counts at least 152 bytes. Next I'll run a stronger search that refines its worst requests and sends the best through the real backend function.



<details>
<summary>Tool call 593 · Bash: Search step by step for the largest reply and confirm it with the real function · 16:27:40</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > attack.mjs <<'E'
// Tries to build the request with the largest possible reply, by improving requests step by step. The best ones go through the real function, with a pretend register.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; console.error = () => {}; const { checkIdentifier } = await import(P + "public/js/identifiers.js"), { POST } = await import(P + "api/lookup.js"); const J = (v) => Buffer.byteLength(JSON.stringify(v)); let lookups = 0;
globalThis.fetch = async (a) => { lookups++; const CIN = new URL(a).searchParams.get("filters[CIN]"), empty = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null }; return Response.json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(600 - J(empty)) }] }); };
const send = async (list) => { const body = JSON.stringify({ identifiers: list }); const r = await POST(new Request("http://x/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body })), raw = await r.arrayBuffer(); return { status: r.status, sent: Buffer.byteLength(body), got: raw.byteLength, results: r.status === 200 ? JSON.parse(Buffer.from(raw)).results : null }; };
const shorten = (e) => { const c = [...e]; return c.length <= 100 ? e : c.slice(0, 100).join("") + "…"; }, cache = new Map();
const facts = (e) => { let f = cache.get(e); if (!f) { const r = checkIdentifier(e, 2026); f = r.valid ? null : { cost: J(e) + 1, base: J({ identifier: shorten(e), position: 50, outcome: r.kind === "FOREIGN" ? "not_supported" : "invalid", reason: null, record: null, errors: r.errors.map(({ code }) => ({ code })) }) + 1, gains: r.errors.map((x) => [J(x), J(x) - J({ code: x.code })]) }; if (cache.size > 400_000) cache.clear(); cache.set(e, f); } return f; };
// The size of a reply, calculated like api/lookup.js does it. A position below 10 has one digit less.
const reply = (valid, rows) => { let size = 13 + valid * (57 + 23 + 600 + 1), cost = 18 - 1 + valid * 24, room = 5000; for (let i = 0; i < rows.length; i++) { const f = facts(rows[i]); if (!f) return -1; cost += f.cost; size += f.base - (valid + i + 1 < 10 ? 1 : 0); for (const [full, gain] of f.gains) { room -= full; if (room >= 0) size += gain; } } return cost > 2000 ? -1 : size; };
const cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`), pick = (a) => a[Math.floor(Math.random() * a.length)], ABC = ["O", "I", "O", "I", "1", "A", "-", "€", "\u0001", "\u0001", "\ud800", '"', "\\", "\u200B", " ", "\u000b", "\u{1F600}"];
const start = () => Array.from({ length: 21 }, () => pick(["O", "I", "1", "€", "\u0001"])).join("");
let best = { size: 0 }; const until = Date.now() + 100_000; let rounds = 0, steps = 0;
while (Date.now() < until) { rounds++; const valid = 25; let rows = Array.from({ length: 25 }, start), now = reply(valid, rows); while (now < 0) { rows = rows.map((r) => (Math.random() < 0.3 ? "OOIOIOI1OIOI1O1OIOIOIO".slice(0, 21) : r)); now = reply(valid, rows); }
  const T = 60_000; for (let t = 0; t < T && Date.now() < until; t++) { steps++; const next = rows.slice(), i = Math.random() < 0.5 ? Math.floor(Math.random() * 6) : Math.floor(Math.random() * 25), k = Math.random(); const c = [...next[i]];
    if (k < 0.6) c[Math.floor(Math.random() * c.length)] = pick(ABC); else if (k < 0.72) { const j = Math.floor(Math.random() * 25); [next[i], next[j]] = [next[j], next[i]]; } else if (k < 0.8) c.unshift(...Array(1 + Math.floor(Math.random() * 90)).fill(" ")); else if (k < 0.88) { while (c[0] === " ") c.shift(); } else if (k < 0.94) next[Math.floor(Math.random() * 25)] = next[i]; else { const a = Math.floor(Math.random() * c.length), b = Math.floor(Math.random() * c.length); [c[a], c[b]] = [c[b], c[a]]; }
    if (k < 0.6 || (k >= 0.72 && k < 0.88) || k >= 0.94) next[i] = c.join(""); const size = reply(valid, next), heat = 6 * (1 - t / T); if (size > 0 && (size >= now || Math.random() < Math.exp((size - now) / Math.max(heat, 0.01)))) { rows = next; now = size; if (size > best.size) best = { size, valid, rows }; } } }
const real = await send([...cins(best.valid), ...best.rows]); console.log(`${rounds} searches, ${steps.toLocaleString()} steps. Best request: ${real.sent} bytes sent, calculated ${best.size}, the real function returned ${real.got} bytes (status ${real.status})`);
const bad = real.results.slice(25); console.log(`entries with 7 codes: ${bad.filter((r) => r.errors.length === 7).length} of 25 | cut at 100 characters: ${bad.filter((r) => r.identifier.endsWith("…")).length} | fully explained: ${bad.filter((r) => r.errors.every((e) => e.message)).length} | explanations use ${bad.flatMap((r) => r.errors).filter((e) => e.message).reduce((n, e) => n + J(e), 0)} of 5,000 bytes | explained codes counted twice in the documents: ${bad.flatMap((r) => r.errors).filter((e) => e.message).reduce((n, e) => n + J({ code: e.code }), 0)} bytes`);
console.log("positions are right:", bad.every((r, i) => r.position === 26 + i), "| every code present:", bad.every((r) => r.errors.every((e) => e.code)));
E
node attack.mjs
```

**description:** `Search step by step for the largest reply and confirm it with the real function`

**timeout:** `200000`

</details>

<details>
<summary>Tool call 594 · Bash: Send random raw requests with unusual spellings through the real function · 16:27:55</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > rawfuzz.mjs <<'E'
// Random raw requests, not written by JSON.stringify: other spellings, numbers that grow, nesting, invalid UTF-8, repeated keys, spaces. No network: the register is pretend.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; console.error = () => {}; const { POST } = await import(P + "api/lookup.js"); const J = (v) => Buffer.byteLength(JSON.stringify(v));
let mode = 0; const empty = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null };
globalThis.fetch = async (a) => { const CIN = new URL(a).searchParams.get("filters[CIN]"); const k = mode++ % 6; if (k === 5) return new Response("", { status: 429 }); if (k === 4) return Response.json({ status: "ok", records: [] }); return Response.json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(600 - J(empty)), CompanyRegistrationdate_date: k === 3 ? "9999-01-01" : undefined }] }); };
const R = (n) => Math.floor(Math.random() * n), pick = (a) => a[R(a.length)], hex = (c) => "\\u" + c.toString(16).padStart(4, "0");
const ch = () => pick([() => "O", () => "I", () => "1", () => "A", () => "-", () => " ", () => "€", () => "₹", () => "😀", () => '\\"', () => "\\\\", () => "\\/", () => "\\n", () => "\\t", () => hex(R(32)), () => hex(0xd800 + R(2048)), () => hex(R(65536)), () => "\u2028", () => "\u0085", () => "\u007f", () => ","])();
const str = (n) => `"${Array.from({ length: n }, ch).join("")}"`, num = () => pick(["0", "-0", "1e20", "-1e20", "9e20", "1e-6", "1E+20", "1e999", "123456789012345678901234567890", "0.1", "5e-324", "1.7976931348623157e308"]);
let id = 0; const cin = () => pick([(s) => s, (s) => s.toLowerCase(), (s) => ` ${s} `, (s) => s.replace("U", "\\u0055")])(`U74999DL2020PTC${String(id++ % 400).padStart(6, "0")}`), llp = () => `AAA-${1000 + R(9000)}`;
const val = (d = 0) => { const k = Math.random(); if (d > 5 || k < 0.3) return str(R(30)); if (k < 0.55) return num(); if (k < 0.65) return pick(["null", "true", "false", '""', "[]", "{}"]); if (k < 0.9) return `[${Array.from({ length: R(8) }, () => val(d + 1)).join(",")}]`; return `{${Array.from({ length: R(4) }, () => `${str(R(4))}:${val(d + 1)}`).join(",")}}`; };
const entry = () => { const k = Math.random(); return k < 0.35 ? str(21) : k < 0.45 ? `"${" ".repeat(R(120))}${str(21).slice(1, -1)}"` : k < 0.75 ? `"${cin()}"` : k < 0.8 ? `"${llp()}"` : k < 0.85 ? '"F06315"' : k < 0.9 ? str(R(140)) : val(); };
const count = {}, statusOf = {}; let biggest = 0, biggestSent, ratio = 0, tooBig = 0, wrong = 0, n = 0; const until = Date.now() + 100_000;
while (Date.now() < until) { n++; const target = 1200 + R(900), items = []; let size = 18; const max = R(4) ? 50 : 1 + R(55); while (items.length < max) { const e = entry(), b = Buffer.byteLength(e) + 1; if (size + b > target) break; items.push(e); size += b; }
  let text = `{"identifiers":[${items.join(",")}]}`; if (R(20) === 0) text = `{"identifiers":["x"],"identifiers":[${items.join(",")}]}`; let body = Buffer.from(text); if (R(15) === 0) { body = Buffer.from(body); for (let i = 0; i < 5; i++) body[20 + R(Math.max(1, body.length - 24))] = 0x80 + R(128); }
  const r = await POST(new Request("http://x/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body })), raw = Buffer.from(await r.arrayBuffer()); statusOf[r.status] = (statusOf[r.status] ?? 0) + 1; if (raw.length > 29_405) tooBig++; if (raw.length > biggest) { biggest = raw.length; biggestSent = body.length; } ratio = Math.max(ratio, raw.length / body.length);
  if (r.status === 200) { const { results } = JSON.parse(raw); let sent; try { sent = JSON.parse(new TextDecoder().decode(body)).identifiers; } catch { wrong++; continue; } for (const x of results) { count[x.outcome] = (count[x.outcome] ?? 0) + 1; if (x.errors) { const o = sent[x.position - 1], t = typeof o === "string" ? o : JSON.stringify(o), c = [...t]; const expected = c.length <= 100 ? JSON.stringify(o) : JSON.stringify(c.slice(0, 100).join("") + "…"); if (JSON.stringify(x.identifier) !== expected || !x.errors.length || !x.errors.every((e) => e.code)) wrong++; } if (x.record && J(x.record) > 600) wrong++; } if (results.length > 50) wrong++; } }
console.log(`${n.toLocaleString()} raw requests | statuses`, statusOf, "| results", count); console.log(`largest reply ${biggest} bytes (for ${biggestSent} sent) | above 29,405: ${tooBig} | results that do not match their entry: ${wrong}`);
E
node rawfuzz.mjs
```

**description:** `Send random raw requests with unusual spellings through the real function`

**timeout:** `200000`

</details>

<details>
<summary>Output of tool call 593 · 16:29:42</summary>

```text
61 searches, 3,655,899 steps. Best request: 2000 bytes sent, calculated 28835, the real function returned 28835 bytes (status 200)
entries with 7 codes: 25 of 25 | cut at 100 characters: 0 | fully explained: 4 | explanations use 5000 of 5,000 bytes | explained codes counted twice in the documents: 686 bytes
positions are right: true | every code present: true
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 594 · 16:31:27</summary>

```text
81,859 raw requests | statuses { '200': 73213, '400': 4841, '413': 3805 } | results {
  found: 247534,
  not_found: 61883,
  unavailable: 362805,
  invalid: 1115094,
  not_supported: 97508
}
largest reply 14720 bytes (for 1931 sent) | above 29,405: 0 | results that do not match their entry: 0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:31:39**

The bound checks out: the largest real reply is 28,835 bytes, matching the formula, with no mismatch across 82,000 odd-spelled requests. Next I'm checking the 600-byte record limit field by field.



<details>
<summary>Tool call 595 · Bash: Read how the page shows each register field · 16:31:39</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "== how the page uses a record"; sed -n '/Register/,$p' public/js/results.js | sed -n 1,190p
```

**description:** `Read how the page shows each register field`

</details>

<details>
<summary>Tool call 596 · Bash: Read the record tests and look for anything that could cut text · 16:31:40</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "== tests about record size and fields: register.test.js"; sed -n 60,160p tests/register.test.js; echo; echo "== anything that cuts or hides text on the page"; grep -nE "text-overflow|line-clamp|overflow(-x|-y)?: *(hidden|clip)|white-space: *nowrap|max-height|overflow-wrap|word-break" public/styles.css; grep -nE "\.slice\(|substring|substr\(|…" public/js/results.js public/js/app.js src/register.js api/lookup.js
```

**description:** `Read the record tests and look for anything that could cut text`

</details>

<details>
<summary>Output of tool call 595 · 16:31:46</summary>

```text
== how the page uses a record
function companyDetail(label, inRegister, inCin, noteIfDifferent) {
  if (!inRegister) return detail(label, inCin, DECODED);
  return detail(label, String(inRegister), FROM_REGISTER, isSame(inRegister, inCin) ? null : noteIfDifferent);
}

// The register writes "and" where our state names have "&".
function isSame(inRegister, inCin) {
  const simplify = (value) => String(value).toLowerCase().replaceAll("&", "and");
  return simplify(inRegister) === simplify(inCin);
}

// A detail that only the register can give.
function registerDetail(label, value, entry, result, whyMissing = null) {
  if (value) return detail(label, String(value), FROM_REGISTER);
  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
}

// Never looked up, because of the limit of 25. That is not the same as looked up without success (ST-2).
function isPastLimit(entry, result) {
  return !result && entry.lookup === "limit_reached";
}

// An entry past the limit can be waiting too, if an earlier check has already asked about it.
function isWaiting(entry, result) {
  return result ? result.outcome === "waiting" : !isPastLimit(entry, result);
}

function notKnown(code) {
  return `Not known (code ${code})`;
}

// ---------- The register ----------
// Kept apart from the format: a lookup never makes an entry valid or invalid (VAL-2).

// What the register says about one entry: { state, details, messages }, or null if the entry is not valid.
// state is "waiting", "found", "not_found", "unavailable" or "not_checked".
// details are the name and status, which are never left out once the answer is known (section 8).
export function getRegister(entry, result) {
  if (!entry.valid) return null;
  if (isWaiting(entry, result)) {
    return { state: "waiting", details: [], messages: ["Checking the register…"] };
  }

  const record = result?.outcome === "found" ? result.record : null;
  const details = [
    registerDetail("Name", record?.name, entry, result),
    registerDetail("Status", record?.status, entry, result),
  ];
  if (record) {
    const messages = hasMissingDetails(entry.kind, record)
      ? ["We found this record, but some details are missing from the register."]
      : [];
    return { state: "found", details, messages };
  }
  if (!result) {
    return { state: "not_checked", details, messages: [
      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
    ] };
  }
  if (result.outcome === "not_found") {
    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."];
    if (entry.decoded.state?.code === "CT") messages.push("The copy appears to have no Chhattisgarh companies."); // DATA-8
    return { state: "not_found", details, messages };
  }
  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
  return { state: "unavailable", details, messages: [
    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
  ] };
}

// Details that LLPs do not have never count as missing (ST-3).
function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
  return expected.some((value) => !value);
}

// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
// results is a Map from identifier to lookup result.
export function summarizeRegister(entries, results) {
  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
  const count = (state) => states.filter((other) => other === state).length;

  const waiting = count("waiting");
  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;

  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
  const parts = Object.entries(labels)
    .filter(([state]) => count(state) > 0)
    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up

  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
  return `Register: ${parts.join(", ")}.${reassurance}`;
}

// ---------- Showing entries ----------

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
```

</details>

<details>
<summary>Output of tool call 596 · 16:31:46</summary>

```text
== tests about record size and fields: register.test.js
const failure = (identifier, reason) => ({ identifier, outcome: "unavailable", reason, record: null });

beforeEach(() => fakeRegister(() => assert.fail("this test did not expect a request")));
afterEach(() => { globalThis.fetch = realFetch; });

describe("a record is found", () => {
  test("T23: gives only the details we show, never the address", async () => {
    fakeRegister((identifier) => found(identifier));
    assert.deepEqual(await lookUpOne(CIN), {
      identifier: CIN,
      outcome: "found",
      reason: null,
      record: {
        name: "RELIANCE INDUSTRIES LIMITED", status: "Active", listing: "Listed", state: "Maharashtra",
        year: 1973, dateIsWrong: false, companyClass: "Public",
      },
    });
  });

  test("T24: an LLP has no listing status or class", async () => {
    const llp = { CompanyName: "TERRA NOVA SUPPLY SERVICES LLP", Listingstatus: "", CompanyClass: "", CompanyStateCode: "haryana", CompanyRegistrationdate_date: "2010-01-04" };
    fakeRegister((identifier) => found(identifier, llp));
    const { record } = await lookUpOne(LLPIN);
    assert.deepEqual(record, {
      name: "TERRA NOVA SUPPLY SERVICES LLP", status: "Active", listing: null, state: "Haryana",
      year: 2010, dateIsWrong: false, companyClass: null,
    });
  });

  test("sends one exact request to the fixed address, with the key", async () => {
    let address;
    let options;
    globalThis.fetch = async (...request) => {
      [address, options] = request;
      return found(CIN);
    };
    await lookUpOne(CIN);
    assert.equal(address.origin + address.pathname, "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a");
    assert.deepEqual(Object.fromEntries(address.searchParams), { "api-key": KEY, format: "json", "filters[CIN]": CIN, limit: "2" });
    assert.equal(options.redirect, "error");
  });

  test("SEC-9: a record of more than 600 bytes is not used, because real ones have about 150", async () => {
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
    const names = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry", "tamil nadu": "Tamil Nadu", "jammu and kashmir": "Jammu and Kashmir" };
    for (const [stored, shown] of Object.entries(names)) {
      fakeRegister((identifier) => found(identifier, { CompanyStateCode: stored }));
      assert.equal((await lookUpOne(CIN)).record.state, shown);
    }
  });

  describe("OUT-5: registration dates", () => {
    const cases = {
      "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown", "1973", 1973], year: null, isWrong: true },
      "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9076-01-01", "9999-12-31"], year: null, isWrong: true },
      "before 1850": { dates: ["1849-12-31", "1111-11-11", "0001-01-01"], year: null, isWrong: true },
      "blank, which is not the same as wrong": { dates: ["", " ", null, undefined], year: null, isWrong: false },
      "usable: today": { dates: ["2026-12-30"], year: 2026, isWrong: false },
      "usable: the first day of 1850": { dates: ["1850-01-01"], year: 1850, isWrong: false },
      "usable: 29 February in a leap year": { dates: ["2020-02-29"], year: 2020, isWrong: false },
    };
    for (const [name, { dates, year, isWrong }] of Object.entries(cases)) {
      test(name, async () => {
        for (const date of dates) {
          fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
          const { outcome, record } = await lookUpOne(CIN);
          assert.deepEqual([outcome, record.year, record.dateIsWrong], ["found", year, isWrong], String(date));
        }
      });
    }

    test("CIN-17: \"today\" is the date in India, not the server's", () => {
      assert.equal(todayInIndia(new Date("2026-12-31T18:29:59Z")), "2026-12-31"); // 11:59 PM in India
      assert.equal(todayInIndia(new Date("2026-12-31T18:30:00Z")), "2027-01-01"); // midnight in India
    });
  });

  test("T37: blank or missing details become null", async () => {
    const blank = { CompanyName: " ", CompanyStatus: "", Listingstatus: "NA", CompanyStateCode: null, CompanyRegistrationdate_date: undefined, CompanyClass: "" };
    fakeRegister((identifier) => found(identifier, blank));
    const { outcome, record } = await lookUpOne(CIN);
    assert.equal(outcome, "found");
    assert.deepEqual(record, { name: null, status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null });
  });
});


== anything that cuts or hides text on the page
45:code { font-family: var(--code-font); font-size: 0.92em; overflow-wrap: anywhere; }
93:.checker { overflow: hidden; box-shadow: var(--shadow); }
197:  overflow-wrap: anywhere;
220:.result-errors, .result-warnings { margin-top: 0.5rem; padding-left: 1.125rem; list-style: disc; overflow-wrap: anywhere; }
237:  overflow-wrap: anywhere;
245:.result-details dd { flex: 1 1 6rem; min-width: 0; overflow-wrap: anywhere; }
266:  overflow: hidden;
268:.anatomy-parts > div { padding: 0.875rem 1rem; background: var(--lilac); overflow-wrap: anywhere; }
public/js/results.js:114:    return { state: "waiting", details: [], messages: ["Checking the register…"] };
public/js/results.js:157:  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;
public/js/results.js:178:  const text = original.slice(start, start + normalized.length);
public/js/results.js:182:  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
public/js/results.js:211:  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
public/js/app.js:97:  checkButton.textContent = busy ? "Checking…" : "Check";
public/js/app.js:214:  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
src/register.js:53:  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
src/register.js:121:    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
src/register.js:140:  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
api/lookup.js:104:  return `${characters.slice(0, MAX_REPEATED_CHARACTERS).join("")}…`;
```

</details>

**Progress note · 16:32:07**

Nothing gets cut from register values, since records are used whole or not at all. I'll check that with random end-to-end data and per-field limit tests, using only previously saved data rather than data.gov.in.



<details>
<summary>Tool call 597 · Bash: Send exact-limit, random and unusable register values through to the page text · 16:32:24</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > record.mjs <<'E'
// Register values from the pretend register, through src/register.js and api/lookup.js, to the words on the page. No network.
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; const logs = []; console.error = (t) => logs.push(t); const { lookUpAll } = await import(P + "src/register.js"), { POST } = await import(P + "api/lookup.js"), { checkList } = await import(P + "public/js/list.js"), { getRegister, getDetails } = await import(P + "public/js/results.js"), { STATES } = await import(P + "public/js/codes.js");
const J = (v) => Buffer.byteLength(JSON.stringify(v)), CIN = "L17110MH1973PLC019786", real = { CIN, CompanyName: "RELIANCE INDUSTRIES LIMITED", CompanyStatus: "Active", Listingstatus: "Listed", CompanyStateCode: "maharashtra", CompanyRegistrationdate_date: "1973-05-08", CompanyClass: "Public" }; let next, asked = 0; globalThis.fetch = async () => { asked++; return Response.json({ status: "ok", records: [next] }); };
const get = async (fields) => { next = { ...real, ...fields }; asked = 0; const r = await POST(new Request("http://x/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifiers: [CIN] }) })); return (await r.json()).results[0]; };
const entry = checkList(CIN, 2026).entries[0], page = (result) => { const g = getRegister(entry, result), d = Object.fromEntries([...g.details, ...getDetails(entry, result)].map((x) => [x.label, `${x.value}${x.source ? ` [${x.source}]` : ""}${x.note ? ` (${x.note})` : ""}`])); return { state: g.state, messages: g.messages, ...d }; };
console.log("1. The limit counts this JSON text, field names included:"); const normal = await get({}); console.log("  ", JSON.stringify(normal.record), `= ${J(normal.record)} bytes`); const frame = J({ ...normal.record, name: "" }); console.log(`   With the other details of Reliance, a name can have ${600 - frame} plain letters. With the longest state and class: ${600 - J({ name: "", status: "Under Process of Striking Off", listing: "Unlisted", state: "Dadra and Nagar Haveli and Daman and Diu", year: 2020, dateIsWrong: false, companyClass: "Private(One Person Company)" })}. In Hindi letters (3 bytes each): ${Math.floor((600 - frame) / 3)}`);
console.log("2. One field at a time, at the limit and one byte over it:"); for (const [field, key] of [["CompanyName", "name"], ["CompanyStatus", "status"], ["CompanyClass", "companyClass"], ["CompanyStateCode", "state"]]) { const room = 600 - J({ ...normal.record, [key]: "" }), at = await get({ [field]: "x".repeat(room) }), over = await get({ [field]: "x".repeat(room + 1) }); console.log(`   ${field.padEnd(17)} ${room} letters: ${at.outcome}, ${at.record[key].length} of ${room} kept, ${J(at.record)} bytes | ${room + 1}: ${over.outcome}, record ${over.record}, asked ${asked} time(s)`); }
console.log("   on the page, over the limit:", JSON.stringify(page(await get({ CompanyName: "x".repeat(700) })))); console.log("   in the log:", JSON.stringify([...new Set(logs)]));
let n = 0, found = 0, refused = 0, changed = 0; const R = (k) => Math.floor(Math.random() * k), ch = () => { const k = Math.random(); return k < 0.6 ? String.fromCharCode(32 + R(95)) : k < 0.75 ? String.fromCodePoint(0x900 + R(128)) : k < 0.8 ? String.fromCodePoint(0x1f600 + R(60)) : k < 0.85 ? '"' : k < 0.9 ? "\\" : k < 0.95 ? String.fromCharCode(R(32)) : String.fromCharCode(R(65536)); }, text = (max) => Array.from({ length: 1 + R(max) }, ch).join("");
for (let i = 0; i < 60_000; i++) { n++; const f = { CompanyName: text(R(5) ? 120 : 500), CompanyStatus: text(R(20) ? 25 : 300), CompanyClass: text(R(20) ? 25 : 300) }, r = await get(f), kept = { ...normal.record, name: f.CompanyName.trim() || null, status: f.CompanyStatus.trim() || null, companyClass: f.CompanyClass.trim() || null }, size = J(kept); if (size > 600) { refused++; if (r.outcome !== "unavailable" || r.record !== null) changed++; continue; } found++; if (JSON.stringify(r.record) !== JSON.stringify(kept)) changed++; const shown = getRegister(entry, r).details; if (shown[0].value !== (kept.name ?? "Not available") || shown[1].value !== (kept.status ?? "Not available")) changed++; }
console.log(`3. ${n.toLocaleString()} random records: ${found.toLocaleString()} shown exactly as sent (without blanks at the ends), ${refused.toLocaleString()} over 600 bytes and refused whole, ${changed} changed or cut`);
const states = Object.values(STATES), badStates = []; for (const name of new Set(states)) for (const spelling of [name.toLowerCase(), name.toUpperCase(), name.toLowerCase().replaceAll("&", "and")]) { const r = await get({ CompanyStateCode: spelling }); const same = (v) => v?.replaceAll("&", "and"); if (same(r.record.state) !== same(name)) badStates.push([spelling, r.record.state]); } console.log(`4. ${new Set(states).size} state names, 3 spellings each: ${badStates.length} wrong`, badStates.slice(0, 5));
console.log("5. Values that are not usable:"); for (const [what, f] of Object.entries({ "name is a number": { CompanyName: 360 }, "name is a list": { CompanyName: ["A"] }, "listing in capitals": { Listingstatus: "LISTED" }, "listing unknown": { Listingstatus: "Delisted" }, "state is a number": { CompanyStateCode: 27 }, "date is a time": { CompanyRegistrationdate_date: "1973-05-08T00:00:00" }, "year 9999": { CompanyRegistrationdate_date: "9999-05-08" }, "class blank": { CompanyClass: " " } })) { const p = page(await get(f)); console.log(`   ${what.padEnd(20)} ${JSON.stringify({ Name: p.Name, Listing: p.Listing, State: p.State, Year: p["Year of incorporation"], Type: p["Company type"], messages: p.messages })}`); }
E
node record.mjs
```

**description:** `Send exact-limit, random and unusable register values through to the page text`

**timeout:** `200000`

</details>

<details>
<summary>Tool call 598 · Bash: Look in the research notes for saved facts about real names · 16:32:26</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "== research.md on names and samples"; grep -nE -i "sample|longest|characters long|CompanyClass|CompanyStatus|one person|strik" docs/research.md | cut -c1-230 | head -40
T="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker"; ls -la "$T"/*.jsonl | awk '{print $5, $9}'
```

**description:** `Look in the research notes for saved facts about real names`

</details>

<details>
<summary>Output of tool call 597 · 16:32:52</summary>

```text
1. The limit counts this JSON text, field names included:
   {"name":"RELIANCE INDUSTRIES LIMITED","status":"Active","listing":"Listed","state":"Maharashtra","year":1973,"dateIsWrong":false,"companyClass":"Public"} = 153 bytes
   With the other details of Reliance, a name can have 474 plain letters. With the longest state and class: 399. In Hindi letters (3 bytes each): 158
2. One field at a time, at the limit and one byte over it:
   CompanyName       474 letters: found, 474 of 474 kept, 600 bytes | 475: unavailable, record null, asked 1 time(s)
   CompanyStatus     453 letters: found, 453 of 453 kept, 600 bytes | 454: unavailable, record null, asked 1 time(s)
   CompanyClass      453 letters: found, 453 of 453 kept, 600 bytes | 454: unavailable, record null, asked 1 time(s)
   CompanyStateCode  458 letters: found, 458 of 458 kept, 600 bytes | 459: unavailable, record null, asked 1 time(s)
   on the page, over the limit: {"state":"unavailable","messages":["The format is valid, but registration information could not be retrieved right now. Try again in a few minutes."],"Name":"Not available","Status":"Not available","Company or LLP":"Company","Listing":"Listed [Decoded from CIN]","State":"Maharashtra [Decoded from CIN]","Year of incorporation":"1973 [Decoded from CIN]","Company type":"Public limited company [Decoded from CIN]"}
   in the log: ["Register lookup: 1 of 1 unavailable (unexpected_reply: 1)"]
3. 60,000 random records: 51,402 shown exactly as sent (without blanks at the ends), 8,598 over 600 bytes and refused whole, 0 changed or cut
4. 37 state names, 3 spellings each: 0 wrong []
5. Values that are not usable:
   name is a number     {"Name":"Not available","Listing":"Listed [From register]","State":"Maharashtra [From register]","Year":"1973 [From register]","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   name is a list       {"Name":"Not available","Listing":"Listed [From register]","State":"Maharashtra [From register]","Year":"1973 [From register]","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   listing in capitals  {"Name":"RELIANCE INDUSTRIES LIMITED [From register]","Listing":"Listed [Decoded from CIN]","State":"Maharashtra [From register]","Year":"1973 [From register]","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   listing unknown      {"Name":"RELIANCE INDUSTRIES LIMITED [From register]","Listing":"Listed [Decoded from CIN]","State":"Maharashtra [From register]","Year":"1973 [From register]","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   state is a number    {"Name":"RELIANCE INDUSTRIES LIMITED [From register]","Listing":"Listed [From register]","State":"Maharashtra [Decoded from CIN]","Year":"1973 [From register]","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   date is a time       {"Name":"RELIANCE INDUSTRIES LIMITED [From register]","Listing":"Listed [From register]","State":"Maharashtra [From register]","Year":"1973 [Decoded from CIN] (The register's date is not usable, so this year comes from the CIN.)","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   year 9999            {"Name":"RELIANCE INDUSTRIES LIMITED [From register]","Listing":"Listed [From register]","State":"Maharashtra [From register]","Year":"1973 [Decoded from CIN] (The register's date is not usable, so this year comes from the CIN.)","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
   class blank          {"Name":"RELIANCE INDUSTRIES LIMITED [From register]","Listing":"Listed [From register]","State":"Maharashtra [From register]","Year":"1973 [From register]","Type":"Public limited company [Decoded from CIN]","messages":["We found this record, but some details are missing from the register."]}
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 598 · 16:33:01</summary>

```text
== research.md on names and samples
18:- **The register sample.** To check rules against real data, we retrieved 1,940 records: 1,792 companies, 146 LLPs and 2 foreign companies. They came from a public third-party mirror of the government dataset [S1]. Its records 
37:**VERIFIED** against the sample: all 1,792 company records fit this layout. Secondary sources agree on it [S4][S5][S6].
60:**VERIFIED** in the sample, by comparing each code with the state in the same record:
79:- **Some codes changed around 2023.** In the sample, `OR`, `TG` and `UR` appear only up to 2022 or 2023, and `OD`, `TS` and `UT` only from 2023. Both old and new codes must be accepted.
83:**Unresolved:** Chhattisgarh is `CT` in one list [S4] and `CG` in another [S6]. Sikkim is `SK` in both. Neither state's companies appeared in our sample.
91:| OPC | One Person Company | VERIFIED |
109:The year matched the registration date in all but two of the 1,792 company records. One of the two has an obvious placeholder date (`1111-11-11`). The other is a real difference: the CIN says 2006 and the register says 2008. T
125:**VERIFIED:** all 146 LLPs in the sample fit. That is 7 letters and digits, or 8 characters with the hyphen, which explains why sources quote both lengths [S2][S5].
167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
172:Reported fields we need [S14]: `CIN`, `CompanyName`, `Listingstatus`, `CompanyStateCode`, `CompanyRegistrationdate_date`, `CompanyClass`, `CompanyCategory`, `CompanySubCategory`, `CompanyStatus`.
174:**Main limitation: it is not live.** The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. **"Not found" must never be shown as "does not exist".**
215:| **FileSure API** [S2] | ₹5 per lookup plus 18% GST | Companies and LLPs, "refreshed daily". Free test keys work only for a fixed list of samples |
220:| Public mirror [S1] | Free, no key, 100 requests per 15 minutes | One person's project with no guarantee. Useful for research, not as a dependency |
348:| Our sample from the mirror [S1] | 252 of 1,940 records (176 companies, 76 LLPs) are dated after 3 November 2023. The newest is 3 August 2026 |
370:The company names of these fields come from a developer example [S14]. The counts come from our mirror sample, whose fields correspond one to one. **The official API's own response is not yet verified.**
379:| `CompanyStatus` | 1,792 | 146 |
385:| `CompanyClass` | 1,792 | **0** |
411:- The public sample key is reportedly limited to 10 records per request [S14].
516:- **Result:** all 16 names match exactly: `CIN`, `CompanyName`, `CompanyROCcode`, `CompanyCategory`, `CompanySubCategory`, `CompanyClass`, `AuthorizedCapital`, `PaidupCapital`, `CompanyRegistrationdate_date`, `Registered_Offic
46559305 C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
```

</details>

### Claude · 30 December 2026, 16:33:06 IST

No value was changed or cut in 60,000 random records. The research used 1,940 real records from a public mirror. If that sample is still on this computer, it can show how long real records get.

<details>
<summary>Tool call 599 · Bash: Search my temporary folders for the saved research sample · 16:33:07</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude" 2>/dev/null && find . -type f \( -name "*.json" -o -name "*.jsonl" -o -name "*.csv" -o -name "*.txt" -o -name "*.ndjson" \) -size +60k -not -path "*/node_modules/*" -not -path "*/chrome-*" 2>/dev/null | head -40; echo "---"; grep -rlE "company_?name|CompanyName" --include=*.json --include=*.jsonl --include=*.csv --include=*.txt --include=*.ndjson . 2>/dev/null | head -20
```

**description:** `Search my temporary folders for the saved research sample`

</details>

<details>
<summary>Tool call 600 · Bash: Look for real register names already fetched earlier in this session · 16:33:11</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > names.py <<'E'
# Reads this session's own transcript for register records that were fetched during the research. Prints only counts and name lengths.
import io, json, re, sys
path = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"
names = {}; n = 0
pat = re.compile(r'(?:company_?name|CompanyName)[\\"\s:=]+([A-Z0-9][^"\\|\n]{3,400}?)(?:\\+"|")', re.I)
for line in io.open(path, encoding="utf-8", errors="replace"):
    n += 1
    for m in pat.finditer(line):
        t = m.group(1).strip()
        if re.search(r"(LIMITED|LTD|LLP|FOUNDATION|ASSOCIATION|FEDERATION)\b", t): names[t] = names.get(t, 0) + 1
print("lines", n, "different names", len(names)); by = sorted(names, key=len, reverse=True)
for t in by[:12]: print(len(t), t[:150])
E
python -X utf8 names.py
```

**description:** `Look for real register names already fetched earlier in this session`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 599 · 16:33:37</summary>

```text
./s/056077284491/scratchpad/claude-backup/claude.json
./s/056077284491/scratchpad/cross3.txt
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/main-session.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a06942d5763a52d09.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a1896fbec12d59514.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a303035a13984cc4e.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a4e9d988cf0507a4b.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a5725579c7692605e.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a57f72a82edf5f533.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a5aaf9fe24806308b.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a79fe251d2829fd30.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a7f9b17553b9da38a.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a8e656c4015c5369b.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-ab152218c4941266c.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-ac8d484df45bf956b.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-ae313b2bdcd46406c.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-af903f2aee2e8f459.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/main-session.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a06942d5763a52d09.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a1896fbec12d59514.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a303035a13984cc4e.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a4e9d988cf0507a4b.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a5725579c7692605e.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a57f72a82edf5f533.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a5aaf9fe24806308b.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a79fe251d2829fd30.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a7f9b17553b9da38a.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a8e656c4015c5369b.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-ab152218c4941266c.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-ac8d484df45bf956b.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-ae313b2bdcd46406c.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-af903f2aee2e8f459.jsonl
---
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/main-session.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a303035a13984cc4e.jsonl
./s/056077284491/scratchpad/exporttest/gitcheck/ai-chats/claude-code/raw/session-data/subagents/agent-a5aaf9fe24806308b.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/main-session.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a303035a13984cc4e.jsonl
./s/056077284491/scratchpad/exporttest/repo/ai-chats/claude-code/raw/session-data/subagents/agent-a5aaf9fe24806308b.jsonl
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 600 · 16:33:44</summary>

```text
lines 5945 different names 14
57 TRAVANCORE INFRA DEVELOPERS LIMITED LIABILITY PARTNERSHIP
37 HANDOO & HANDOO LEGAL CONSULTANTS LLP
36 EMSGLOB TECHNOLOGIES PRIVATE LIMITED
33 Titan Winners Fund Management LLP
31 CARS24 SERVICES PRIVATE LIMITED
30 FILESURE INDIA PRIVATE LIMITED
30 TERRA NOVA SUPPLY SERVICES LLP
27 RELIANCE INDUSTRIES LIMITED
27 SIMPLYSETUP PRIVATE LIMITED
26 SWIFT MODERN SOLUTIONS LLP
21 ANNAPURNA EDUCARE LLP
16 BAD DATE LIMITED
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 16:33:47 IST

The sample itself was not kept. The research helpers' own logs may contain more real names, so I'll check those too.

<details>
<summary>Tool call 601 · Bash: Measure the longest real names in all saved project logs · 16:33:53</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > names2.py <<'E'
# Real company and LLP names in every saved log of this project (read only). Prints counts and the longest names.
import io, re, glob, os
base = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/"
files = glob.glob(base + "**/*.jsonl", recursive=True) + glob.glob(base + "**/*.txt", recursive=True) + glob.glob(base + "**/*.json", recursive=True)
names = {}; pat = re.compile(r"(?<![A-Za-z])((?:[A-Z0-9&().,'\-]+ ){1,30}(?:PRIVATE LIMITED|LIMITED LIABILITY PARTNERSHIP|LIMITED|LLP|FOUNDATION|ASSOCIATION|FEDERATION))(?![A-Za-z])")
near = re.compile(r"[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}|[A-Z]{3}-\d{4}")
for f in files:
    for line in io.open(f, encoding="utf-8", errors="replace"):
        if not near.search(line): continue
        for m in pat.finditer(line): names.setdefault(m.group(1).strip(), os.path.basename(f))
print(len(files), "files,", len(names), "different names in capitals"); made_up = re.compile(r"BAD DATE|REALLY PUBLIC|NIDHI LIMITED|BLANK STATE|OWNER OF|TEST|EXAMPLE|SAMPLE|NNN|XXX", re.I)
real = sorted((n for n in names if not made_up.search(n)), key=len, reverse=True)
for n in real[:15]: print(len(n), n)
L = [len(n) for n in real]; print("over 100 characters:", sum(x > 100 for x in L), "| over 60:", sum(x > 60 for x in L), "| average:", round(sum(L) / max(1, len(L)), 1))
E
python -X utf8 names2.py; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n 365,400p docs/research.md | cut -c1-260
```

**description:** `Measure the longest real names in all saved project logs`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 601 · 16:34:00</summary>

```text
40 files, 74 different names in capitals
58 MAHARASHTRA STATE ELECTRICITY DISTRIBUTION COMPANY LIMITED
57 TRAVANCORE INFRA DEVELOPERS LIMITED LIABILITY PARTNERSHIP
44 HIGH SPIRIT TRADING VENTURES PRIVATE LIMITED
42 PASHCHIMANCHAL VIDYUT VITRAN NIGAM LIMITED
41 DAKSHINANCHAL VIDYUT VITRAN NIGAM LIMITED
40 GENSOL ELECTRIC VEHICLES PRIVATE LIMITED
40 2 MORE SHOTS HOSPITALITY PRIVATE LIMITED
38 MEGHALAYA ASTRO MINING PRIVATE LIMITED
38 PURVANCHAL VIDYUT VITRAN NIGAM LIMITED
37 HANDOO & HANDOO LEGAL CONSULTANTS LLP
37 EUROPEAN METALS INDIA PRIVATE LIMITED
36 EMSGLOB TECHNOLOGIES PRIVATE LIMITED
35 LEX AI TECHNOLOGIES PRIVATE LIMITED
34 UTTARAKHAND REALTY PRIVATE LIMITED
34 COVEY RETAIL (OPC) PRIVATE LIMITED
over 100 characters: 0 | over 60: 0 | average: 23.7

**Future risk:** a November 2026 MCA **draft** framework lists the Company Master Dataset as "Open Access", but the LLP Master Dataset, which includes partner details, as "Restricted Access" [S25][S26]. It is a proposal and not in force.

### 10.5 Fields returned

The company names of these fields come from a developer example [S14]. The counts come from our mirror sample, whose fields correspond one to one. **The official API's own response is not yet verified.**

| Field | Companies with a value (of 1,792) | LLPs with a value (of 146) |
|---|---|---|
| `CIN` (holds the LLPIN for LLPs) | 1,792 | 146 |
| `CompanyName` | 1,792 | 146 |
| `CompanyROCcode` | 1,792 | 146 |
| `CompanyRegistrationdate_date` | 1,792 | 146 |
| `Registered_Office_Address` | 1,787 | 146 |
| `CompanyStatus` | 1,792 | 146 |
| `CompanyStateCode` (a state name, not a code) | 1,792 | 146 |
| `CompanyIndustrialClassification` | 1,792 | 146 |
| `Listingstatus` | 1,792 | **0** |
| `CompanyCategory` | 1,792 | **0** |
| `CompanySubCategory` | 1,792 | **0** |
| `CompanyClass` | 1,792 | **0** |
| `AuthorizedCapital` | 1,792 | **0** |
| `PaidupCapital` | 1,792 | **0** |
| `CompanyIndian/Foreign Company` | 1,792 | **0** |
| `nic_code` | 0 | 0 |

**CDM exports:** the columns are unknown, because we did not export a file. MCA's field definitions [S21] include state code, category, sub-category, class, status, registration date, listing status and capital. That document has no LLPIN entry.

### 10.6 Can we retrieve one record, and what if it is absent?

| Case | Official API | Status |
|---|---|---|
| No key | HTTP 400, `"Authorization field missing"` | **VERIFIED** |
| Invalid key | HTTP 403, `"Key not authorised"` | **VERIFIED** |
| Valid key, record exists | One record through `filters[CIN]` | UNVERIFIED: documented by a developer example [S14] |
| Valid key, record absent | Probably HTTP 200 with an empty `records` list | **ASSUMPTION** |
```

</details>

**Progress note · 16:34:05**

My saved logs show 74 real names, with the longest at 58 characters, though names can run to at least 399. That sample is small, so I'm checking for any public fact or official maximum on name length.



<details>
<summary>Tool call 602 · ToolSearch: select:WebSearch · 16:34:06</summary>

**query:** `select:WebSearch`

</details>

<details>
<summary>Output of tool call 602 · 16:34:06</summary>

```json
{
  "type": "tool_reference",
  "tool_name": "WebSearch"
}
```

</details>

<details>
<summary>Tool call 603 · WebSearch: maximum number of characters allowed in company name MCA SPICe+ Part A proposed name India · 16:34:08</summary>

**query:** `maximum number of characters allowed in company name MCA SPICe+ Part A proposed name India`

**mode:** `standard`

</details>

<details>
<summary>Tool call 604 · WebSearch: longest registered company name in India number of characters private limited Registrar of Companies · 16:34:08</summary>

**query:** `longest registered company name in India number of characters private limited Registrar of Companies`

**mode:** `standard`

</details>

<details>
<summary>Output of tool call 603 · 16:34:15</summary>

```text
Web search results for query: "maximum number of characters allowed in company name MCA SPICe+ Part A proposed name India"

Links: [{"title":"spice part a","url":"https://razorpay.com/rize/company-registration/change/spice-part-a"},{"title":"spice part a","url":"https://razorpay.com/rize/company-registration/documents-required/spice-part-a"},{"title":"spice part a","url":"https://razorpay.com/rize/company-registration/document-required/pvt-ltd/spice-part-a"},{"title":"spice part a","url":"https://prod-rize-internal.razorpay.com/rize/company-registration/change/spice-part-a"},{"title":"spice part a","url":"https://razorpay.com/rize/company-registration/document-required/spice-part-a"},{"title":"SpicePlusFAQS 20112020","url":"https://www.mca.gov.in:443/Ministry/pdf/SpicePlusFAQS_20112020.pdf"},{"title":"Instruction%20Kit RUN%20Company","url":"https://www.mca.gov.in:443/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_RUN%20Company.pdf"},{"title":"company name rules selection","url":"https://cleartax.in/s/company-name-rules-selection"},{"title":"Company Name Approval by MCA in India: Complete Rules & Checklist (2026)","url":"https://legaldev.in/blog/mca-company-name-approval-guide-2026"},{"title":"taxguru.in","url":"https://taxguru.in/?p=718837"},{"title":"SPICe+ Application: FAQs (MCA Company Registration in India)","url":"https://razorpay.com/rize/blogs/?p=931"},{"title":"SPICe+and linked filings FAQs V3 13 Jan 2022 updated","url":"https://www.mca.gov.in/Ministry/pdf/SPICe+and_linked_filings_FAQs_V3_13 Jan_2022_updated.pdf"},{"title":"An Overview of Company Name Approval","url":"https://corpbiz.io/check-company-name-availability"},{"title":"Choosing a Company Name in India: Legal and Strategic Insight","url":"https://www.china-briefing.com/china-outbound-news/choosing-a-company-name-in-india-legal-and-strategic-insight"},{"title":"Company Name Approval in India","url":"https://www.setindiabiz.com/company-name-approval"},{"title":"MCA naming guidelines, MCA name availability guidelines, Ebizfiling","url":"https://ebizfiling.com/blog/mca-naming-guidelines-for-private-limited-company-opc-llp/"},{"title":"Renu Suresh","url":"https://www.indiafilings.com/learn/mca-guidelines-for-company-name"},{"title":"Renu Suresh","url":"https://www.indiafilings.com/learn/how-to-reserve-a-company-name"}]

The search didn't turn up an official MCA figure for the character limit. The only source that states one is a single 2026 compliance blog, which says SPICe+ Part A only allows two proposed names of up to 75 characters each. I couldn't confirm that number against MCA's own SPICe+ guidance or instruction kit, so check it on the MCA portal before relying on it.

The results do confirm the number of names. Part A standalone allows two proposed names, and only one name is allowed when Part A is filed together with Part B, according to a setindiabiz summary. The MCA's own FAQ says Name(s) of a company can be reserved in Part A of SPICe+.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

</details>

<details>
<summary>Output of tool call 604 · 16:34:17</summary>

```text
Web search results for query: "longest registered company name in India number of characters private limited Registrar of Companies"

Links: [{"title":"IN MCA","url":"https://org-id.guide/list/IN-MCA"},{"title":"1[  8. Names which resemble too nearly with name of existing company.-","url":"https://navimumbai.icai.org/detail/17937.aspx"},{"title":"Company Name – Meaning, Definition & Legal Basis","url":"https://www.setindiabiz.com/wiki/company-name"},{"title":"valid as on 25/08/2025","url":"https://ca2013.com/?p=8902"},{"title":"8 Undesirable Names","url":"https://vasai.icai.org/detail/36661.aspx"},{"title":"2.1.8-Companies (Incorporation) Rules,2014","url":"https://ca2013.com/?p=3157"},{"title":"valid as on 05/08/2026","url":"https://ca2013.com/rule-8-companies-incorporation-rules-2014/"},{"title":"Company Name – Meaning, Definition & Legal Basis","url":"https://www.setindiabiz.com/?p=22517"},{"title":"whats in a name for a company everything","url":"https://webiis08.mondaq.com/india/trademark/1788328/whats-in-a-name-for-a-company-everything"},{"title":"taxguru.in","url":"https://taxguru.in/?p=863537"},{"title":"Legal Document View","url":"https://future.indiankanoon.org/doc/149411901"},{"title":"www.nishithdesai.com","url":"https://www.nishithdesai.com/default.aspx?id=5720"},{"title":"DIRLIST10 01900000 02050000","url":"https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIRLIST10_01900000_02050000.pdf"},{"title":"English 07123 11 0044 2425 6634d1341e519 1714737460 creatives","url":"https://cbcindia.gov.in/cbc/public/uploads/client-request/English-07123-11-0044-2425-6634d1341e519-1714737460-creatives.pdf"},{"title":"Instruction%20Kit RUN%20Company","url":"https://www.mca.gov.in:443/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_RUN%20Company.pdf"},{"title":"how to name a company in india a simple guide on company registration and trademarking","url":"https://blog.ipleaders.in/how-to-name-a-company-in-india-a-simple-guide-on-company-registration-and-trademarking/"}]

The search didn't turn up a record for the longest registered company name in India, or any source giving a character limit. What it did return is the naming framework.

- **Suffix rules:** The required suffix depends on the company's class under Section 4(1)(a) of the Companies Act, 2013, with "Limited" for public companies and "Private Limited" for private companies.
- **Name approval:** Every Indian company must adopt a name the Registrar of Companies has approved, through the Reserve Unique Name facility or Part A of Form SPICe+.
- **Regulator:** There are currently 22 Registrars of Companies operating from offices in major states of India.

Name length would likely be a matter of the MCA's name-approval system rather than a statutory cap, but I couldn't confirm that from these results. For the actual longest name, the MCA portal's company master data search is the most direct route, though I haven't verified that it can sort by name length.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

</details>

**Progress note · 16:34:28**

No official maximum was found, so I'll log it as unknown. Next I'm rerunning the real-time Chrome timeout checks and adding a lost-connection case and a reload-during-backend-work case.



<details>
<summary>Tool call 605 · Bash: Repeat the time-limit checks in Chrome and test a lost connection, a reload and an offline device · 16:34:45</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"
cat > fake-fail.mjs <<'E'
// Chrome -> proxy (3000) -> the real local server and backend code (3001) -> pretend data.gov.in, where every lookup takes 6 seconds. The key is made up.
import { createServer, request as ask } from "node:http"; process.env.PORT = "3001"; process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123"; const t0 = Date.now(), sec = () => Math.round((Date.now() - t0) / 100) / 10, requests = [], lookups = [];
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"), e = { id, from: sec(), to: null }; lookups.push(e); await new Promise((r) => setTimeout(r, 6000)); e.to = sec(); signal.throwIfAborted();
  return Response.json({ status: "ok", records: [{ CIN: id, CompanyName: "OWNER OF " + id, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js");
createServer((q, s) => { const parts = []; q.on("data", (d) => parts.push(d)).on("end", () => { const body = Buffer.concat(parts); let id = ""; if (q.url === "/api/lookup") { id = JSON.parse(body).identifiers[0]; requests.push({ id, at: sec() }); }
  if (id.startsWith("U11111") && requests.filter((r) => r.id === id).length === 1) setTimeout(() => s.destroy(), 2000); // the connection is lost after 2 seconds, but the backend knows nothing about it
  ask({ port: 3001, host: "127.0.0.1", path: q.url, method: q.method, headers: q.headers }, (r) => { const got = []; r.on("data", (d) => got.push(d)).on("end", () => { if (!s.destroyed) { s.writeHead(r.statusCode, r.headers); s.end(Buffer.concat(got)); } }); }).end(body); }); }).listen(3000, "127.0.0.1");
createServer((q, s) => s.end(JSON.stringify({ requests, lookups }))).listen(3999, "127.0.0.1");
E
cat > fail.mjs <<'E'
import { launch } from "./cdp.mjs"; const which = Number(process.argv[2]); await new Promise((r) => setTimeout(r, which * 900)); const c = await launch(), E = c.evaluate, w = (ms) => new Promise((r) => setTimeout(r, ms)), lines = [], say = (t) => lines.push("   " + t);
const A = `U${String(which).repeat(5)}DL2020PTC000001`; const put = async (t) => { await E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.select();return 0})()`); await c.send("Input.insertText", { text: t }); await w(60); };
const click = async () => { const p = await E(`(()=>{const e=document.getElementById("check-button");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (const type of ["mousePressed", "mouseReleased"]) await c.send("Input.dispatchMouseEvent", { type, x: p[0], y: p[1], button: "left", clickCount: 1 }); await w(150); };
const see = () => E(`(()=>{const g=i=>document.getElementById(i),b=g("check-button");return JSON.stringify([[...g("result-list").children].map(li=>(li.innerText.match(/OWNER OF \\w{21}/)??li.innerText.match(/Checking the register|could not be retrieved right now\\. Try again in a few minutes/)??["nothing"])[0]),b.textContent+(b.disabled?" (off)":""),"text box: "+(g("identifiers").value||"empty")])})()`);
const log = async () => { const d = await (await fetch("http://127.0.0.1:3999/")).json(); return { requests: d.requests.filter((r) => r.id === A), lookups: d.lookups.filter((l) => l.id === A) }; }; const report = async () => { const { requests, lookups } = await log(); say(`requests to our backend: ${requests.length} | lookups at the register: ${lookups.length}${lookups.length > 1 ? `, at the same time for ${Math.max(0, lookups[0].to - lookups[1].from).toFixed(1)} s` : ""}`); };
await c.open(1280, 900);
if (which === 1) { lines.push("A. The connection is lost after 2 s, while the backend is still working"); await put(A); await click(); await w(1000); say("1 s:  " + await see()); await w(1500); say("2.6 s: " + await see()); await click(); say("tried again: " + await see()); await w(7000); say("later: " + await see()); await report(); }
if (which === 2) { lines.push("B. The page is reloaded after 2 s, while the backend is still working"); await put(A); await click(); await w(1800); say("before: " + await see()); await c.send("Page.reload"); await w(1200); say("after the reload: " + await see()); await put(A); await click(); say("checked again: " + await see()); await w(7000); say("later: " + await see()); await report(); }
if (which === 3) { lines.push("C. The device is offline when Check is pressed"); await c.send("Network.enable"); const off = (offline) => c.send("Network.emulateNetworkConditions", { offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }); await off(true); await put(A); await click(); await w(500); say("offline: " + await see()); await off(false); await click(); await w(7000); say("online, tried again: " + await see()); await report(); }
if (which === 4) { lines.push("D. Nothing goes wrong, and the user clicks again and again and edits the text"); await put(A); await click(); await click(); await click(); await put(A + "\n\n"); await click(); await put(A + "\nhello"); await click(); await w(6500); say("later: " + await see()); await report(); }
console.log(lines.join("\n")); await c.close(); process.exit(0);
E
(node exp-duration.mjs > audit/duration.out 2>&1 &) ; (node random-ux10.mjs > audit/random.out 2>&1 &)
node fake-late.mjs > late-server.log 2>&1 & FP=$!; sleep 2; PIDS=""; for i in 1 2 3 4 5; do node late.mjs $i > late$i.out 2>&1 & PIDS="$PIDS $!"; done; wait $PIDS; cat late1.out late2.out late3.out late4.out late5.out; kill $FP; sleep 2
echo; echo "=== failures"; node fake-fail.mjs > fail-server.log 2>&1 & FP=$!; sleep 2; PIDS=""; for i in 1 2 3 4; do node fail.mjs $i > fail$i.out 2>&1 & PIDS="$PIDS $!"; done; wait $PIDS; cat fail1.out fail2.out fail3.out fail4.out; kill $FP; sleep 1; rm -rf chrome-*
```

**description:** `Repeat the time-limit checks in Chrome and test a lost connection, a reload and an offline device`

**timeout:** `280000`

</details>

<details>
<summary>Output of tool call 605 · 16:36:33</summary>

```text
1. The reply is late (38 s), and the user does nothing
   ok   34 s: still waiting, button off
   ok   the page stops waiting after 35 s
   ok   a clear message, and the button is back
   ok   the late answer is shown by itself (at 38.0 s)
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
   ok   the newer results are complete
   ok   the late reply changed nothing
   ok   back to the first number: its answer is shown at once
   ok   one request and one lookup for each
   ok   no console errors
   5 of 5 passed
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

=== failures
A. The connection is lost after 2 s, while the backend is still working
   1 s:  [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   2.6 s: [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   tried again: [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   later: [["OWNER OF U11111DL2020PTC000001"],"Check","text box: U11111DL2020PTC000001"]
   requests to our backend: 2 | lookups at the register: 2, at the same time for 4.1 s
B. The page is reloaded after 2 s, while the backend is still working
   before: [["Checking the register"],"Checking… (off)","text box: U22222DL2020PTC000001"]
   after the reload: [[],"Check","text box: empty"]
   checked again: [["Checking the register"],"Checking… (off)","text box: U22222DL2020PTC000001"]
   later: [["OWNER OF U22222DL2020PTC000001"],"Check","text box: U22222DL2020PTC000001"]
   requests to our backend: 2 | lookups at the register: 2, at the same time for 2.7 s
C. The device is offline when Check is pressed
   offline: [["could not be retrieved right now. Try again in a few minutes"],"Check","text box: U33333DL2020PTC000001"]
   online, tried again: [["OWNER OF U33333DL2020PTC000001"],"Check","text box: U33333DL2020PTC000001"]
   requests to our backend: 1 | lookups at the register: 1
D. Nothing goes wrong, and the user clicks again and again and edits the text
   later: [["OWNER OF U44444DL2020PTC000001","nothing"],"Check","text box: U44444DL2020PTC000001\nhello"]
   requests to our backend: 1 | lookups at the register: 1
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:36:53**

Two requests reached the backend even though the button stayed off in situation A, so Chrome likely resent the request after the connection broke. I'm checking exact timestamps and testing a connection where Chrome doesn't do that.



<details>
<summary>Tool call 606 · Bash: Show exact times for a lost connection on a used and on a new connection · 16:36:58</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; echo "== backend time limit, measured again"; cat audit/duration.out; echo; echo "== random comparison with an independent model"; tail -4 audit/random.out | cut -c1-400
python -X utf8 - <<'E'
s=open("fake-fail.mjs",encoding="utf-8").read(); a='s.writeHead(r.statusCode, r.headers); s.end(Buffer.concat(got));'; assert s.count(a)==1
s=s.replace(a,'s.writeHead(r.statusCode, process.env.CLOSE ? { ...r.headers, connection: "close" } : r.headers); s.end(Buffer.concat(got));'); open("fake-fail2.mjs","w",encoding="utf-8").write(s)
f=open("fail.mjs",encoding="utf-8").read(); a='const report = async () => {'; assert f.count(a)==1
f=f.replace(a,'const report = async () => { const all = await log(), start = all.requests[0]?.at; say("requests at: " + all.requests.map((r) => (r.at - start).toFixed(1) + " s").join(", ") + " | lookups: " + all.lookups.map((l) => `${(l.from - start).toFixed(1)}-${(l.to - start).toFixed(1)} s`).join(", "));')
a='say("tried again: " + await see()); await w(7000);'; assert f.count(a)==1; f=f.replace(a,'say("pressed Check again at about 2.7 s: " + await see()); await w(7500);'); open("fail2.mjs","w",encoding="utf-8").write(f)
E
echo; echo "== lost connection: Chrome had used this connection before"; node fake-fail2.mjs > f1.log 2>&1 & FP=$!; sleep 2; node fail2.mjs 1; kill $FP; sleep 2
echo "== lost connection: a new connection"; CLOSE=1 node fake-fail2.mjs > f2.log 2>&1 & FP=$!; sleep 2; node fail2.mjs 1; kill $FP; sleep 1; rm -rf chrome-*
```

**description:** `Show exact times for a lost connection on a used and on a new connection`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 606 · 16:37:35</summary>

```text
== backend time limit, measured again
undefined: replied after 30.05 s | 12 requests | 25 of 25 unavailable | log: Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)

== random comparison with an independent model
  code: 'ERR_INVALID_ARG_TYPE'
}

Node.js v24.16.0

== lost connection: Chrome had used this connection before
A. The connection is lost after 2 s, while the backend is still working
   1 s:  [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   2.6 s: [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   pressed Check again at about 2.7 s: [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   later: [["OWNER OF U11111DL2020PTC000001"],"Check","text box: U11111DL2020PTC000001"]
   requests at: 0.0 s, 2.0 s | lookups: 0.1-6.1 s, 2.0-8.0 s
   requests to our backend: 2 | lookups at the register: 2, at the same time for 4.1 s
== lost connection: a new connection
A. The connection is lost after 2 s, while the backend is still working
   1 s:  [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   2.6 s: [["could not be retrieved right now. Try again in a few minutes"],"Check","text box: U11111DL2020PTC000001"]
   pressed Check again at about 2.7 s: [["Checking the register"],"Checking… (off)","text box: U11111DL2020PTC000001"]
   later: [["OWNER OF U11111DL2020PTC000001"],"Check","text box: U11111DL2020PTC000001"]
   requests at: 0.0 s, 2.7 s | lookups: 0.0-6.0 s, 2.7-8.7 s
   requests to our backend: 2 | lookups at the register: 2, at the same time for 3.3 s
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:37:43**

Chrome re-sent the request on its own at exactly 2.0 s when the connection had been used before, and the page never noticed. I'm reporting that finding, then running my two scripts with their arguments.



<details>
<summary>Tool call 607 · Bash: See which arguments the two scripts expect · 16:37:43</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; grep -n "process.argv" random-ux10.mjs exp-duration.mjs | cut -c1-260; head -5 random-ux10.mjs | cut -c1-500
```

**description:** `See which arguments the two scripts expect`

</details>

<details>
<summary>Output of tool call 607 · 16:37:51</summary>

```text
random-ux10.mjs:4:const [folder, sequences, firstSeed = 1] = process.argv.slice(2), base = pathToFileURL(resolve(folder) + "/public/js/").href;
exp-duration.mjs:3:const mode = process.argv[2];
// Random use of the real app.js on a pretend page. After every step, the page is compared with a separate model.
// usage: node random-ux4.mjs <folder with public/> <sequences> <first seed>
import assert from "node:assert/strict"; import { pathToFileURL } from "node:url"; import { resolve } from "node:path";
const [folder, sequences, firstSeed = 1] = process.argv.slice(2), base = pathToFileURL(resolve(folder) + "/public/js/").href;
let now = 0, timers = []; // our own clock for the long time limits
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Tool call 608 · Bash: Run the random comparison with new seeds, the backend time limit in both modes, and the retry tests · 16:37:55</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; grep -n "mode" exp-duration.mjs | cut -c1-300 | head -5; (node exp-duration.mjs silent > audit/d1.out 2>&1 &); (node exp-duration.mjs half > audit/d2.out 2>&1 &)
timeout 250 node random-ux10.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 6000 500001 2>&1 | tail -5 | cut -c1-600; echo; sleep 3; cat audit/d1.out audit/d2.out
echo; echo "== the page's own tests for this, by name"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; node --test --test-name-pattern="UX-10|UX-4" tests/app.test.js tests/lookup.test.js 2>&1 | grep -E "✔|✖|^ℹ (tests|pass|fail)" | cut -c1-150
```

**description:** `Run the random comparison with new seeds, the backend time limit in both modes, and the retry tests`

**timeout:** `290000`

</details>

<details>
<summary>Output of tool call 608 · 16:38:48</summary>

```text
3:const mode = process.argv[2];
4:const server = createServer((q, r) => { if (mode === "half") { r.writeHead(200, { "Content-Type": "application/json" }); r.write('{"status":"ok",'); } /* and then nothing */ }).listen(0, "127.0.0.1");
11:const body = await response.json(); console.log(`${mode}: replied after ${((performance.now() - t) / 1000).toFixed(2)} s | ${calls} requests | ${body.results.filter((x) => x.outcome === "unavailable").length} of 25 unavailable | log: ${logs}`); process.exit();
6000 sequences, 180000 steps, 160274 comparisons: all agree. 10545 numbers shared a running lookup, 4196 replies arrived for text no longer shown.
Time limits: 1308 replies came after the page had stopped waiting, 2172 numbers were tried again while their request was still open, 1681 requests were closed at 60 seconds. 0 console errors.

silent: replied after 30.07 s | 12 requests | 25 of 25 unavailable | log: Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)
half: replied after 30.05 s | 12 requests | 25 of 25 unavailable | log: Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)

== the page's own tests for this, by name
  ✔ repeated clicks during a slow lookup send one request (108.289ms)
  ✔ clicks that arrive before the button is turned off are ignored too (32.1375ms)
  ✔ adding a blank line does not send the same numbers again (84.4568ms)
✔ UX-4: the same submission is never sent twice while it is running (227.0531ms)
  ✔ 1. A, then B, then A again while A is running (94.8894ms)
  ✔ 2. A, then an empty box, then A again (79.6798ms)
  ✔ 2. the same, when the answer arrives while the box is empty (103.971ms)
  ✔ 3. A, then A and B: only B is asked about, and each answer reaches its own entry (67.5747ms)
  ✔ 4. A, then B, and B finishes first (77.3572ms)
  ✔ 5. A, then B, and A fails: B is not affected, and A can be tried again (128.8696ms)
  ✔ 5. A fails after the user has come back to it (144.0228ms)
  ✔ 6. the same numbers after the lookup has finished: nothing is asked again (106.277ms)
  ✔ IN-11: each check still covers at most 25 numbers, including those that are running (54.9967ms)
  ✔ a number past the limit of 25 shows the lookup that an earlier check started (39.998ms)
  ✔ T87: answers also reach entries that are not on the page yet (33.6685ms)
  ✔ the example replaces the text during a lookup: the button comes back, and old results do not (22.0475ms)
    ✔ the page stops waiting, says so, and can be used again (42.9243ms)
    ✔ trying again does not repeat the lookup, and the late answer is used (55.2405ms)
    ✔ a late answer is shown even if the user does nothing, and is remembered (75.1998ms)
    ✔ a late answer does not touch newer results (77.8625ms)
    ✔ trying again with another number asks only about that one (57.7032ms)
    ✔ nothing waits for ever: after 60 seconds the request is closed, and the next try asks again (98.2196ms)
    ✔ if the connection then fails, the next try asks again (95.1398ms)
    ✔ an answer in time ends both limits (48.6653ms)
  ✔ UX-10: no reply within 35 seconds (552.309ms)
✔ UX-4: a number that is being looked up is never asked about again (1508.3148ms)
✔ UX-10: a request without a reply is closed after 60 seconds, and not before (5.3132ms)
✔ UX-10: the time limits in different files fit together (9.6377ms)
ℹ tests 25
ℹ pass 25
ℹ fail 0
```

</details>

**Progress note · 16:38:55**

Everything checks out across 160,274 comparisons with an independent model, with no duplicate open requests for any number. Next I'm writing part 4, covering the exact wording and the other new requirements, plus a script to compare Section 10 with Section 16.4.



<details>
<summary>Tool call 609 · Bash: Show the exact new wording and every requirement line changed in the last round · 16:38:57</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "=== exact wording"; grep -nE "^\| (IN-18|API-9|SEC-9) \||UX-10 \(MUST\)|UX-4 \(MUST\)" docs/requirements.md
echo; echo "=== every line of requirements.md that is new or changed in the last round, outside 16.4"; diff <(sed '/^### 16\.4 /,/^## 17\. /d' "$S/fix3-backup/docs/requirements.md") <(sed '/^### 16\.4 /,/^## 17\. /d' docs/requirements.md) | grep -E "^[<>]" | cut -c1-420
```

**description:** `Show the exact new wording and every requirement line changed in the last round`

</details>

<details>
<summary>Output of tool call 609 · 16:39:00</summary>

```text
=== exact wording
131:| IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes** or more than **50 entries**, without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |
349:| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
498:- **UX-4 (MUST) [D]** Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
504:- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.
542:| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains mistakes is limited, and an entry that is not valid is repeated only up to 100 characters. Every entry still gets its own result, with its position in the request | [D], numbers proposed (section 16.4) |
854:| API-9 | Nothing about redirects | Never followed |
855:| IN-18 | No limits for one request, apart from the 25 lookups | 2,000 bytes and 50 entries |
856:| SEC-9 | No limit for the size of a reply | There must be one. We chose the numbers, see below |

=== every line of requirements.md that is new or changed in the last round, outside 16.4
< | Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026. Section 16.4 compares the finished register lookup with this document |
> | Status | **Approved.** 29 December 2026. Updated on 30 December 2026 with the developer's later decisions. Section 16.4 records what changed. One question about exporting chats is open in section 16.1 |
> | IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes** or more than **50 entries**, without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |
> | API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
> | Redirect to another address | Yes, but only to data.gov.in itself | Register unavailable if the retry fails. The other address is never asked |
< | OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN" | [R 11.14], [D] |
> | OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN". An LLPIN contains no year, so for an LLP show "Not available" and explain: "The register's date is not usable" | [R 11.14], [D] |
< | DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published | [D] |
> | DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published. **Not built,** which the developer accepted on 30 December 2026 (section 16.4) | [D] |
< | `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". |
> | `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O? |
< **UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
> **UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0 instead of the letter O?" or "Did you mean the number 1 instead of the letter I?"
< | Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
< | Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |
< | Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |
> | Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** It is a dated copy, and some records are missing. |
> | Register unavailable | The format is valid, but registration information could not be retrieved right now. Try again in a few minutes. |
> | Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |
> | Register's date not usable: company | The register's date is not usable, so this year comes from the CIN. |
> | Register's date not usable: LLP | The register's date is not usable. |
< - **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
> - **UX-4 (MUST) [D]** Never look up a number that is already being looked up, or that already has an answer, even if the text has changed. So the same submission is never sent twice while it is running. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
> - **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds (our number, section 16.4), so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.
> | SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes**, whatever was sent. The text that explains mistakes is limited, and an entry that is not valid is repeated only up to 100 characters. Every entry still gets its own result, with its position in the request | [D], numbers proposed (section 16.4) |
> | T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. "Register unavailable" |
> 
> **Checking again (UX-4) and waiting too long (UX-10), also simulated:**
> 
> | # | Situation | Expected result |
> |---|---|---|
> | T89 | Different text is checked while a lookup is running | Only the results for the new text are shown, and the late answer does not change them |
> | T90 | The same text is checked again after some lookups failed | Only the failed ones are looked up again |
> | T91 | No answer after 35 seconds, and the user tries again | "Register unavailable", and the page can be used again. Trying again does not repeat the lookup. The late answer is shown |
> | T93 | Send 2,000 and 2,001 bytes, and 50 and 51 entries, straight to the backend (IN-18) | 2,000 bytes and 50 entries are accepted. 2,001 and 51 are refused, with no lookups |
> | T94 | Send the backend the request that gives the largest reply (SEC-9) | At most 30,000 bytes. Every entry still has its position and what is wrong |
```

</details>

<details>
<summary>Tool call 610 · Bash: Compare Section 10 with Section 16.4 and with the code · 16:39:09</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > agree.mjs <<'E'
// Compares section 10 with section 16.4, and both with the code. Reads only.
import { readFileSync } from "node:fs"; const P = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/", d = readFileSync(P + "docs/requirements.md", "utf8"), part = (a, b) => d.slice(d.indexOf("\n" + a), d.indexOf("\n" + b)), ten = part("## 10. ", "## 11. "), rec = part("### 16.4 ", "## 17. "), rest = d.replace(rec, ""), code = ["public/js/results.js", "public/js/identifiers.js", "public/js/lookup.js", "public/js/app.js", "src/register.js", "api/lookup.js", "vercel.json"].map((f) => readFileSync(P + f, "utf8")).join("\n");
let bad = 0; const ok = (name, cond) => { if (!cond) bad++; console.log((cond ? "ok    " : "NOT OK ") + name); }; const rows = (title) => rec.slice(rec.indexOf(title)).split("\n\n")[1].split("\n").slice(2).map((l) => l.slice(2, -2).split(" | "));
for (const [name, before, now] of rows("**Messages in section 10**")) { const old = [...before.matchAll(/"([^"]+)"/g)].map((m) => m[1].replace(/^…/, "")).filter((t) => t.length > 5), quotes = [...now.matchAll(/"([^"]+)"/g)].map((m) => m[1].replace(/^…/, "")).filter((t) => t !== "live"); ok(`${name}: the new words are in section 10 ("${quotes[0].slice(0, 60)}…")`, quotes.every((q) => ten.replaceAll("**", "").includes(q))); ok(`${name}: the first words are nowhere above 16.4`, old.every((q) => !rest.includes(q + '"') && !rest.includes(q + " Try") && !new RegExp(q.replace(/[.?*+^$()[\]{}|\\]/g, "\\$&") + " \\|").test(rest))); }
ok("35 seconds: section 10, 16.4 and the code", /after \*\*35 seconds\*\*/.test(ten) && /UX-10 \| Nothing about how long the page waits \| 35 seconds/.test(rec) && /WAIT_LIMIT_MS = 35_000/.test(code)); ok("60 seconds: section 10, 16.4 and the code", /after 60 seconds/.test(ten) && /\| 60 seconds \|/.test(rec) && /REQUEST_LIMIT_MS = 60_000/.test(code)); ok("40 seconds: 16.4 and vercel.json", /stops our backend after 40/.test(rec) && /"api\/lookup\.js": \{ "maxDuration": 40 \}/.test(code));
ok("2,000 bytes and 50 entries: IN-18, 16.4 and the code", /IN-18.*2,000 bytes.*50 entries/.test(rest) && /2,000 bytes \(IN-18\)/.test(rec) && /50 entries \(IN-18\)/.test(rec) && /MAX_REQUEST_BYTES = 2_000/.test(code) && /MAX_ENTRIES = 2 \* MAX_LOOKUPS/.test(code)); ok("30,000 bytes: SEC-9 and 16.4", /SEC-9.*30,000 bytes/.test(rest) && /\| 30,000 bytes \|/.test(rec)); ok("100 characters: SEC-9, 16.4 and the code", /SEC-9.*100 characters/.test(rest) && /MAX_REPEATED_CHARACTERS = 100/.test(code));
console.log("\nNumbers of 16.4 that a requirement above it also states:"); for (const [n, , re] of [["60 seconds", 0, /60 seconds/], ["30,000 bytes", 0, /30,000 bytes/], ["5,000 bytes", 0, /5,000 bytes/], ["100 characters (repeated)", 0, /repeated only up to 100 characters/], ["600 bytes", 0, /600 bytes(?! at most)/]]) console.log(`   ${n.padEnd(26)} ${re.test(rest) ? "yes" : "NO: only in 16.4"}`);
console.log("\nHeading of the table in 16.4:", rec.match(/\*\*Numbers that we chose[^\n]*/)[0]); console.log("SEC-9 source column:", rest.match(/SEC-9.*\| ([^|]+) \|/)[1]); console.log("UX-10 on 60 seconds:", ten.match(/The page closes it after[^.]*\./)[0]);
const q = [...ten.matchAll(/^\| (Not found|Register unavailable|Register unavailable: rate limited|Register not checked|Missing details|Register's date not usable: \w+) \| (.+) \|$/gm)]; console.log(`\n${bad} contradictions. Lookup messages in section 10: ${q.length}`);
E
node agree.mjs; echo; cd ..; node section10.mjs
```

**description:** `Compare Section 10 with Section 16.4 and with the code`

</details>

<details>
<summary>Output of tool call 610 · 16:39:37</summary>

```text
ok    Not found: the new words are in section 10 ("It is a dated copy, and some records are missing.…")
ok    Not found: the first words are nowhere above 16.4
ok    Register unavailable: the new words are in section 10 ("but registration information could not be retrieved right no…")
ok    Register unavailable: the first words are nowhere above 16.4
ok    Register unavailable: rate limited: the new words are in section 10 ("but registration information could not be retrieved right no…")
ok    Register unavailable: rate limited: the first words are nowhere above 16.4
ok    A letter instead of a digit (UX-2): the new words are in section 10 ("Did you mean the number 0 instead of the letter O?…")
ok    A letter instead of a digit (UX-2): the first words are nowhere above 16.4
ok    35 seconds: section 10, 16.4 and the code
ok    60 seconds: section 10, 16.4 and the code
ok    40 seconds: 16.4 and vercel.json
ok    2,000 bytes and 50 entries: IN-18, 16.4 and the code
ok    30,000 bytes: SEC-9 and 16.4
ok    100 characters: SEC-9, 16.4 and the code

Numbers of 16.4 that a requirement above it also states:
   60 seconds                 yes
   30,000 bytes               yes
   5,000 bytes                NO: only in 16.4
   100 characters (repeated)  yes
   600 bytes                  NO: only in 16.4

Heading of the table in 16.4: **Numbers that we chose. The developer has not confirmed them yet**
SEC-9 source column: [D], numbers proposed (section 16.4)
UX-10 on 60 seconds: The page closes it after 60 seconds (our number, section 16.

0 contradictions. Lookup messages in section 10: 7

31 messages compared, 0 different. Shown by the page but not in section 10: none
UX-2 hint matches: Did you mean the number 0 instead of the letter O?
UX-2 hint matches: Did you mean the number 1 instead of the letter I?
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 16:39:47**

No contradictions turned up between Section 10 and Section 16.4, though I found some wording problems I'll list; next I'm checking the committed tests against the current code.



<details>
<summary>Tool call 611 · Bash: Compare committed tests with the current ones and run them against the current code · 16:39:52</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "=== committed test files: changed or not"; for f in dev-server identifiers list results; do git show HEAD:tests/$f.test.js > "$S/audit/head-$f.test.js" 2>/dev/null; if diff -q <(tr -d '\r' < "$S/audit/head-$f.test.js") <(tr -d '\r' < tests/$f.test.js) > /dev/null; then echo "$f.test.js: identical"; else echo "$f.test.js: $(diff <(tr -d '\r' < "$S/audit/head-$f.test.js") <(tr -d '\r' < tests/$f.test.js) | grep -c '^<') lines removed or changed, $(diff <(tr -d '\r' < "$S/audit/head-$f.test.js") <(tr -d '\r' < tests/$f.test.js) | grep -c '^>') added"; fi; done
echo; echo "=== the current code with the committed tests"; rm -rf "$S/headtests"; mkdir -p "$S/headtests/tests"; cp -r api src public scripts package.json vercel.json "$S/headtests/"; rm -f "$S/headtests/scripts/export_claude_chats.py"; for f in dev-server identifiers list results; do cp "$S/audit/head-$f.test.js" "$S/headtests/tests/$f.test.js"; done; cd "$S/headtests"; timeout 100 node --test tests/*.test.js > ../audit/headtests.log 2>&1; grep -E "^ℹ (tests|pass|fail|skipped)" ../audit/headtests.log | tr '\n' ' '; echo; grep -E "✖" ../audit/headtests.log | sort -u | cut -c1-200
echo; echo "=== the committed code with the committed tests, for comparison"; rm -rf "$S/headall"; mkdir -p "$S/headall"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; git archive HEAD | tar -x -C "$S/headall"; cd "$S/headall"; timeout 100 node --test tests/*.test.js 2>&1 | grep -E "^ℹ (tests|pass|fail|skipped)" | tr '\n' ' '; echo
```

**description:** `Compare committed tests with the current ones and run them against the current code`

**timeout:** `250000`

</details>

<details>
<summary>Tool call 612 · Bash: Show every removed or changed line in the committed tests · 16:39:54</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo "=== results.test.js: removed or changed lines"; git diff -U0 HEAD -- tests/results.test.js 2>/dev/null | grep -E "^(-|@@)" | cut -c1-260; echo; echo "=== dev-server.test.js: full change"; git diff HEAD -- tests/dev-server.test.js 2>/dev/null | cut -c1-230
```

**description:** `Show every removed or changed line in the committed tests`

</details>

<details>
<summary>Output of tool call 611 · 16:40:09</summary>

```text
=== committed test files: changed or not
dev-server.test.js: 4 lines removed or changed, 40 added
identifiers.test.js: identical
list.test.js: identical
results.test.js: 0 lines removed or changed, 254 added

=== the current code with the committed tests
ℹ tests 224 ℹ pass 210 ℹ fail 0 ℹ skipped 0 
  ✖ DELETE is refused, and Allow lists the methods that work
  ✖ GET / gives the page
  ✖ GET gives a file in a folder, and ignores anything after ?
  ✖ HEAD gives the same status and headers as GET, without the body
  ✖ OPTIONS is refused, and Allow lists the methods that work
  ✖ PATCH is refused, and Allow lists the methods that work
  ✖ POST is refused, and Allow lists the methods that work
  ✖ PUT is refused, and Allow lists the methods that work
  ✖ a file link to the outside
  ✖ a folder link to the outside
  ✖ a missing file, a folder, a broken address and other file types are not found
  ✖ double-encoded traversal
  ✖ encoded traversal
  ✖ plain traversal
✖ DELETE is refused, and Allow lists the methods that work
✖ GET / gives the page
✖ GET and HEAD (9976.4729ms)
✖ GET gives a file in a folder, and ignores anything after ?
✖ HEAD gives the same status and headers as GET, without the body
✖ OPTIONS is refused, and Allow lists the methods that work
✖ PATCH is refused, and Allow lists the methods that work
✖ POST is refused, and Allow lists the methods that work
✖ PUT is refused, and Allow lists the methods that work
✖ a file link to the outside
✖ a folder link to the outside
✖ a missing file, a folder, a broken address and other file types are not found
✖ double-encoded traversal
✖ encoded traversal
✖ failing tests:
✖ files outside public/ are never served (0.0894ms)
✖ other methods (5.9154ms)
✖ plain traversal

=== the committed code with the committed tests, for comparison
ℹ tests 224 ℹ pass 223 ℹ fail 0 ℹ skipped 1
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 612 · 16:40:12</summary>

```text
=== results.test.js: removed or changed lines
--- a/tests/results.test.js
@@ -6,0 +7 @@ import assert from "node:assert/strict";
@@ -11,0 +13 @@ import {
@@ -16,0 +19 @@ import {
@@ -227,0 +231,251 @@ describe("T87: showing 100 results at a time", () => {

=== dev-server.test.js: full change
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
```

</details>

**Progress note · 16:40:21**

The committed dev-server tests fail on the current code, and I suspect the test setup is missing `api/lookup.js`, which the local server now loads. I'm testing that by adding only that file to the committed test's setup.



<details>
<summary>Tool call 613 · Bash: Test why the committed server tests need one more file, and check that every committed test name still exists · 16:40:26</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/headtests"; grep -n "import" scripts/dev-server.js | head; grep -m3 -iE "ERR_MODULE|Cannot find module|timed out|cancel" ../audit/headtests.log | cut -c1-200
python -X utf8 - <<'E'
s=open("tests/dev-server.test.js",encoding="utf-8").read(); a='  await writeFile(join(folder, "public/js/app.js"), SCRIPT);'; assert s.count(a)==1
s=s.replace(a, a+'\n  await mkdir(join(folder, "api")); await writeFile(join(folder, "api/lookup.js"), "export const POST = () => new Response();");'); open("tests/dev-server.test.js","w",encoding="utf-8").write(s)
E
diff <(tr -d '\r' < ../audit/head-dev-server.test.js) <(tr -d '\r' < tests/dev-server.test.js); echo "--- committed tests + that one line, against the current code:"; timeout 100 node --test tests/*.test.js 2>&1 | grep -E "^ℹ (tests|pass|fail|cancelled|skipped)" | tr '\n' ' '; echo
echo; echo "=== every committed test name still exists?"; names() { node --test --test-reporter=tap "$1" 2>/dev/null | grep -E "^\s*(not )?ok [0-9]+ - " | sed -E 's/^\s*(not )?ok [0-9]+ - //; s/ # (SKIP|TODO|time).*$//' | sort; }
for f in dev-server identifiers list results; do names "$S/headall/tests/$f.test.js" > "$S/audit/n-old.txt"; names "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests/$f.test.js" > "$S/audit/n-new.txt"; echo "$f: committed $(wc -l < "$S/audit/n-old.txt") names, now $(wc -l < "$S/audit/n-new.txt"), missing now: $(comm -23 "$S/audit/n-old.txt" "$S/audit/n-new.txt" | wc -l)"; done
```

**description:** `Test why the committed server tests need one more file, and check that every committed test name still exists`

**timeout:** `200000`

</details>

<details>
<summary>Tool call 614 · Bash: List every line removed or replaced in the uncommitted tests in the last round · 16:40:28</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; for f in lookup register lookup-api app; do echo "=== $f.test.js: lines removed or replaced in the last round"; diff "$S/fix3-backup/tests/$f.test.js" "tests/$f.test.js" | grep -E "^<" | cut -c1-250; done
```

**description:** `List every line removed or replaced in the uncommitted tests in the last round`

</details>

<details>
<summary>Output of tool call 613 · 16:41:05</summary>

```text
5:import { createServer } from "node:http";
6:import { readFile, realpath } from "node:fs/promises";
7:import { extname, resolve, sep } from "node:path";
8:import { text } from "node:stream/consumers";
9:import { fileURLToPath } from "node:url";
10:import { POST as lookUp } from "../api/lookup.js";
14:const PUBLIC_FOLDER = await realpath(fileURLToPath(new URL("../public", import.meta.url)));
    throw new ERR_MODULE_NOT_FOUND(
Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'c:\Users\PRATHAM\AppData\Local\Temp\cin-checker-Psdz86\api\lookup.js' imported from c:\Users\PRATHAM\AppData\Local\Temp\cin-checker-Psdz86\scripts\dev
  code: 'ERR_MODULE_NOT_FOUND',
30a31
>   await mkdir(join(folder, "api")); await writeFile(join(folder, "api/lookup.js"), "export const POST = () => new Response();");
--- committed tests + that one line, against the current code:
ℹ tests 224 ℹ pass 223 ℹ fail 0 ℹ cancelled 0 ℹ skipped 1 

=== every committed test name still exists?
dev-server: committed 17 names, now 22, missing now: 0
identifiers: committed 112 names, now 112, missing now: 0
list: committed 76 names, now 76, missing now: 0
results: committed 54 names, now 93, missing now: 0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 614 · 16:41:07</summary>

```text
=== lookup.test.js: lines removed or replaced in the last round
< import { lookUpRegister } from "../public/js/lookup.js";
< test("never waits longer than 35 seconds", async (t) => {
<   t.mock.timers.tick(34_999);
=== register.test.js: lines removed or replaced in the last round
=== lookup-api.test.js: lines removed or replaced in the last round
< async function sendText(body, type = "application/json") {
<   const response = await backend.POST(new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type }, body }));
<       assert.deepEqual(result, { identifier: entry, outcome, reason: null, record: null });
< describe("IN-15: limits on one request", () => {
<   const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
<   test("2,000 bytes are accepted, and 2,001 are not", async () => {
<   test("the size is counted in bytes, not characters", async () => {
<     const withRupees = (count) => JSON.stringify({ identifiers: [CIN], note: "₹".repeat(count) }); // ₹ takes 3 bytes
<     assert.equal((await sendText(withRupees(600))).status, 200);
<     assert.deepEqual(await sendText(withRupees(700)), TOO_LARGE);
<   });
<   test("50 entries are accepted, and 51 are not, even if some are valid", async () => {
<   test("a small request can no longer cause a very large reply", async () => {
<     const manyTiny = await send(Array(900).fill(1)); // once gave a reply of 141,313 characters
<     assert.deepEqual(manyTiny, TOO_MANY);
<     assert.ok(sizeOf(manyTiny) < 100);
< 
<     // Close to the longest explanation an entry can get: every part of this CIN is wrong, with every
<     // hint, and it has characters that cannot be seen (U+200B).
<     const largest = await send(Array(50).fill("OOI\u200BOI\u200B1OIOI1\u200B1OIOI\u200BO"));
<     assert.equal(largest.status, 200);
<     assert.equal(largest.body.results[0].errors.length, 7);
<     assert.ok(sizeOf(largest) < 63_000, `${sizeOf(largest)} bytes`); // about as much as loading the page once
=== app.test.js: lines removed or replaced in the last round
< import { afterEach, beforeEach, describe, test } from "node:test";
< let requests; // the lookups sent to our backend: { identifiers, answer(reply), fail() }
< // Nothing cancels a lookup, so any that are left would keep Node waiting for their time limit.
<     const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
```

</details>

**Progress note · 16:41:18**

All 224 committed tests match the committed result (223 passed, 1 skipped) with that one extra file. Next I'll check the chat export, its script, main and Production, using only public page downloads.



<details>
<summary>Tool call 615 · Bash: Check the chat export hashes, the branches on GitHub, and the live site against main · 16:41:25</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "=== chat export and export script: hash now, and in every older list I saved"; for f in scripts/export_claude_chats.py ai-chats/claude-code/cin-checker-full-chat.md; do h=$(sha256sum "$f" | cut -c1-64); echo "$f"; echo "   changed last: $(stat -c %y "$f" | cut -c1-19) | sha256 ${h:0:16}…"; for l in "$S"/*.before "$S"/*.before.sha "$S"/before.sha; do [ -f "$l" ] || continue; o=$(grep -F "$(basename "$f")" "$l" | head -1 | cut -c1-64); [ -n "$o" ] && echo "   $(basename "$l") ($(stat -c %y "$l" | cut -c1-16)): $([ "$o" = "$h" ] && echo same || echo "DIFFERENT ${o:0:16}")"; done; done; echo "files in ai-chats: $(find ai-chats -type f | tr '\n' ' ')"
echo; echo "=== GitHub, asked now"; git ls-remote origin 2>/dev/null; echo "local: main $(git rev-parse main) | hosting-test $(git rev-parse hosting-test)"
echo; echo "=== Production compared with main, file by file"; U=https://cin-checker-inky.vercel.app; for f in index.html styles.css js/app.js js/list.js js/identifiers.js js/codes.js js/results.js; do p="/$f"; [ $f = index.html ] && p="/"; curl -s --max-time 30 -o "$S/audit/prod.tmp" -w "%{http_code}" "$U$p" > "$S/audit/code.tmp"; a=$(tr -d '\r' < "$S/audit/prod.tmp" | sha256sum | cut -c1-16); b=$(git show "main:public/$f" 2>/dev/null | tr -d '\r' | sha256sum | cut -c1-16); c=$(tr -d '\r' < "public/$f" | sha256sum | cut -c1-16); echo "$(cat "$S/audit/code.tmp") $p: $([ $a = $b ] && echo "same as main" || echo "DIFFERENT from main")$([ $a = $c ] || echo ", different from the working folder")"; done
for p in /js/lookup.js /api/lookup; do echo "$(curl -s --max-time 30 -o /dev/null -w "%{http_code}" "$U$p") $p (the lookup must not be there)"; done; curl -sI --max-time 30 "$U/" | tr -d '\r' | grep -iE "^(age|last-modified|etag|x-vercel-cache|date):"
```

**description:** `Check the chat export hashes, the branches on GitHub, and the live site against main`

**timeout:** `200000`

</details>

<details>
<summary>Tool call 616 · Bash: Check which entries get a position, and the reply sizes in the project's own tests · 16:41:31</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
cat > "$S/audit/shape.mjs" <<'E'
// What does each kind of entry get back? And how large are the replies in the project's own tests?
const P = "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/"; process.env.DATA_GOV_IN_API_KEY = "MADE-UP"; console.error = () => {}; const { POST } = await import(P + "api/lookup.js"), J = (v) => Buffer.byteLength(JSON.stringify(v)); const empty = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null };
globalThis.fetch = async (a) => Response.json({ status: "ok", records: [{ CIN: new URL(a).searchParams.get("filters[CIN]"), CompanyName: "N".repeat(600 - J(empty)) }] }); const send = async (l) => { const r = await POST(new Request("http://x", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifiers: l }) })); return Buffer.from(await r.arrayBuffer()); };
const CIN = "L17110MH1973PLC019786", { results } = JSON.parse(await send([CIN, CIN, "x", CIN])); console.log("sent: valid, the same again, x, the same again ->", results.map((r) => `${r.identifier} ${r.outcome} position ${r.position ?? "(none)"}`).join(" | "));
const worst = (n) => "€".repeat(n) + "1OIOI111OIOIOI".slice(n - 7), cins = Array.from({ length: 25 }, (_, i) => `U74999DL2020PTC${String(i).padStart(6, "0")}`); console.log("SEC-9 tests: 50 mistakes ->", (await send(Array(50).fill(worst(7)))).length, "bytes | 25 largest records and 25 mistakes ->", (await send([...cins, ...Array(25).fill(worst(15))])).length, "bytes");
console.log("25 real-sized records (Reliance's 153 bytes):", 14 + 24 + 25 * (80 + 153), "bytes");
E
node "$S/audit/shape.mjs"; echo; sed -n '/SEC-9: a record of more than 600/,/^  });/p' tests/register.test.js; sed -n '/a damaged record with very long texts/,/^  });/p' tests/lookup-api.test.js
```

**description:** `Check which entries get a position, and the reply sizes in the project's own tests`

</details>

<details>
<summary>Output of tool call 615 · 16:41:50</summary>

```text
=== chat export and export script: hash now, and in every older list I saved
scripts/export_claude_chats.py
   changed last: 2026-12-29 22:32:03 | sha256 def2758b6977ea30…
   c.before (2026-12-30 11:34): same
   feature.untracked.before (2026-12-30 12:10): same
   fix.before (2026-12-30 13:13): same
   fix2.before (2026-12-30 13:44): same
   fix3.before (2026-12-30 14:55): same
   rev2.before (2026-12-30 13:40): same
   review.before (2026-12-30 13:01): same
   untracked.before (2026-12-30 11:04): same
ai-chats/claude-code/cin-checker-full-chat.md
   changed last: 2026-12-29 18:31:46 | sha256 04e478f462a0cf83…
   c.before (2026-12-30 11:34): same
   feature.untracked.before (2026-12-30 12:10): same
   fix.before (2026-12-30 13:13): same
   fix2.before (2026-12-30 13:44): same
   fix3.before (2026-12-30 14:55): same
   rev2.before (2026-12-30 13:40): same
   review.before (2026-12-30 13:01): same
   untracked.before (2026-12-30 11:04): same
files in ai-chats: ai-chats/.gitkeep ai-chats/claude-code/cin-checker-full-chat.md 

=== GitHub, asked now
be87d0a803b4f5e2b3302ff6d8fe88f9b124c30f	HEAD
451cfd7c75d8ca1cdb871d2f206cacbd2cbf81cc	refs/heads/hosting-test
be87d0a803b4f5e2b3302ff6d8fe88f9b124c30f	refs/heads/main
local: main be87d0a803b4f5e2b3302ff6d8fe88f9b124c30f | hosting-test 451cfd7c75d8ca1cdb871d2f206cacbd2cbf81cc

=== Production compared with main, file by file
200 /: same as main, different from the working folder
200 /styles.css: same as main, different from the working folder
200 /js/app.js: same as main, different from the working folder
200 /js/list.js: same as main, different from the working folder
200 /js/identifiers.js: same as main
200 /js/codes.js: same as main
200 /js/results.js: same as main, different from the working folder
404 /js/lookup.js (the lookup must not be there)
404 /api/lookup (the lookup must not be there)
Age: 20239
Date: Wed, 30 Dec 2026 11:11:49 GMT
Etag: "74e1930afd159de0857bafa07af417fe"
Last-Modified: Wed, 30 Dec 2026 05:34:30 GMT
X-Vercel-Cache: HIT
```

</details>

<details>
<summary>Output of tool call 616 · 16:41:52</summary>

```text
sent: valid, the same again, x, the same again -> L17110MH1973PLC019786 found position (none) | x invalid position 3
SEC-9 tests: 50 mistakes -> 18308 bytes | 25 largest records and 25 mistakes -> 28587 bytes
25 real-sized records (Reliance's 153 bytes): 5863 bytes

  test("SEC-9: a record of more than 600 bytes is not used, because real ones have about 150", async () => {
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
  test("a damaged record with very long texts is not passed on", async () => {
    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000) }] }));
    const reply = await send(cins(25)); // without a limit, this reply would have 2.5 million bytes
    assert.ok(reply.body.results.every(({ outcome, reason }) => outcome === "unavailable" && reason === "error"));
    assert.ok(sizeOf(reply) < 3_000);
    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (unexpected_reply: 25)"]);
  });
```

</details>

**Progress note · 16:42:39**

Production matches `main` with no lookup present, so I'm re-running the seeds, the cut-off register reply and the full test suite before confirming this review changed nothing.



<details>
<summary>Tool call 617 · Bash: Run the last checks and prove that the review changed no project file · 16:42:48</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/audit"
cat > cutoff.mjs <<'E'
// A real local server that stands in for data.gov.in and cuts its reply off half-way. Can part of a name ever be shown?
import { createServer } from "node:http"; const { lookUpAll } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js"); const full = JSON.stringify({ status: "ok", records: [{ CIN: "AAA-0565", CompanyName: "TERRA NOVA SUPPLY SERVICES LLP", CompanyStatus: "Active", CompanyStateCode: "haryana", CompanyRegistrationdate_date: "2010-01-04" }] }); let cut = 0, how = "end", asked = 0;
const server = createServer((q, r) => { asked++; if (how === "end") { r.writeHead(200, { "Content-Type": "application/json" }); r.end(full.slice(0, cut)); } else { r.writeHead(200, { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(full) }); r.write(full.slice(0, cut)); setTimeout(() => r.destroy(), 5); } }).listen(0, "127.0.0.1"); await new Promise((r) => server.once("listening", r)); const real = globalThis.fetch; globalThis.fetch = (a, o) => real(`http://127.0.0.1:${server.address().port}/`, o);
const limits = { atOnce: 3, attemptMs: 2000, retryDelayMs: 1, totalMs: 5000 }, seen = {}; for (how of ["end", "break"]) for (cut = 1; cut < full.length; cut += how === "end" ? 1 : 4) { const [r] = await lookUpAll(["AAA-0565"], { apiKey: "MADE-UP", limits }); const k = `${how === "end" ? "shortened reply" : "broken connection"}: ${r.outcome} (${r.reason})`; seen[k] = (seen[k] ?? 0) + 1; } console.log(seen); process.exit();
E
node cutoff.mjs; cd ..; timeout 200 node random-ux10.mjs "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker" 5000 7000001 2>&1 | tail -3 | cut -c1-400
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; echo; timeout 100 npm test 2>&1 | grep -E "^ℹ (tests|pass|fail|cancelled|skipped)" | tr '\n' ' '; echo
echo; echo "=== did this review change anything in the project?"; find . -path ./.git -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$S/audit/after.sha"; find .git -type f \( -name "index" -o -name "HEAD" -o -name "config" -o -name "packed-refs" -o -path "*/refs/*" -o -path "*/logs/*" \) -print0 | sort -z | xargs -0 sha256sum > "$S/audit/after-git.sha"; cmp "$S/audit/before.sha" "$S/audit/after.sha" && echo "all $(wc -l < "$S/audit/after.sha") project files: identical"; cmp "$S/audit/before-git.sha" "$S/audit/after-git.sha" && echo "Git's index, branches and history: identical"
echo; git status 2>/dev/null; echo; echo "staged: $(git diff --cached --name-only 2>/dev/null | wc -l) | HEAD $(git rev-parse --short HEAD)"
(netstat -ano | grep -E ":(3000|3001|3999) .*LISTEN") || echo "test ports free"; ls -d "$S"/chrome-* 2>/dev/null; ls -d /c/Users/PRATHAM/AppData/Local/Temp/cin-checker-* 2>/dev/null || echo "no leftover test folders"
```

**description:** `Run the last checks and prove that the review changed no project file`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 617 · 16:43:37</summary>

```text
{
  'shortened reply: unavailable (unreadable_reply)': 190,
  'broken connection: unavailable (connection_failed)': 48
}
5000 sequences, 150000 steps, 133225 comparisons: all agree. 8339 numbers shared a running lookup, 3538 replies arrived for text no longer shown.
Time limits: 1075 replies came after the page had stopped waiting, 1727 numbers were tried again while their request was still open, 1374 requests were closed at 60 seconds. 0 console errors.

ℹ tests 407 ℹ pass 406 ℹ fail 0 ℹ cancelled 0 ℹ skipped 1 

=== did this review change anything in the project?
all 36 project files: identical
Git's index, branches and history: identical

On branch hosting-test
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   CLAUDE.md
	modified:   README.md
	modified:   docs/architecture.md
	modified:   docs/requirements.md
	modified:   package.json
	modified:   public/index.html
	modified:   public/js/app.js
	modified:   public/js/list.js
	modified:   public/js/results.js
	modified:   public/styles.css
	modified:   scripts/dev-server.js
	modified:   tests/dev-server.test.js
	modified:   tests/results.test.js
	modified:   vercel.json

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	ai-chats/claude-code/
	api/lookup.js
	public/js/lookup.js
	scripts/export_claude_chats.py
	src/register.js
	tests/app.test.js
	tests/lookup-api.test.js
	tests/lookup.test.js
	tests/register.test.js

no changes added to commit (use "git add" and/or "git commit -a")

staged: 0 | HEAD 451cfd7
test ports free
/c/Users/PRATHAM/AppData/Local/Temp/cin-checker-Psdz86
/c/Users/PRATHAM/AppData/Local/Temp/cin-checker-Ql29EO
```

</details>

### Claude · 30 December 2026, 16:43:40 IST

Nothing in the project or in Git changed. Two temporary test folders are left outside the project. Let me look at what they are before removing them.

<details>
<summary>Tool call 618 · Bash: Look at the two leftover test folders before deleting them · 16:43:41</summary>

**command:**

```bash
cd /c/Users/PRATHAM/AppData/Local/Temp; for d in cin-checker-Psdz86 cin-checker-Ql29EO; do echo "$d, created $(stat -c %y $d | cut -c1-19): $(find $d -type f | sed "s|$d/||" | tr '\n' ' ')"; echo "   links inside: $(find $d -type l | wc -l) | secret text: $(cat $d/secret.js)"; done
```

**description:** `Look at the two leftover test folders before deleting them`

</details>

<details>
<summary>Output of tool call 618 · 16:43:45</summary>

```text
cin-checker-Psdz86, created 2026-12-30 16:39:57: .env outside/secret.js package.json public/index.html public/js/app.js scripts/dev-server.js secret.js 
   links inside: 0 | secret text: MADE-UP SECRET
cin-checker-Ql29EO, created 2026-12-30 12:13:59: .env outside/secret.js package.json public/index.html public/js/app.js scripts/dev-server.js secret.js 
   links inside: 0 | secret text: MADE-UP SECRET
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 16:43:47 IST

Both come from my own test runs and contain only the made-up text, so they can go.

<details>
<summary>Tool call 619 · Bash: Remove my two leftover test folders and find the statements that need a label · 16:43:49</summary>

**command:**

```bash
cd /c/Users/PRATHAM/AppData/Local/Temp && rm -rf cin-checker-Psdz86 cin-checker-Ql29EO && (ls -d cin-checker-* 2>/dev/null || echo "removed"); cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -nE "must be damaged|is damaged|far more than any real name" src/register.js docs/requirements.md docs/architecture.md tests/register.test.js | cut -c1-200; grep -nE "lost connection" docs/architecture.md | cut -c1-200
```

**description:** `Remove my two leftover test folders and find the statements that need a label`

</details>

<details>
<summary>Output of tool call 619 · 16:43:54</summary>

```text
removed
src/register.js:17:// The record of Reliance takes about 150 bytes. One this large is damaged, and would make our own
docs/requirements.md:884:| 600 bytes | The details of one company or LLP | Those of Reliance take 153. Larger ones must be damaged, and count as a failed lookup |
docs/architecture.md:244:- **600 bytes for one record.** Reliance's takes 153. A larger one must be damaged, so it counts as a failed lookup.
docs/architecture.md:267:| A record belongs to a different company, or is damaged and very large | Not used. The number is "unavailable" | `register.js` |
tests/register.test.js:110:    assert.ok(room > 450); // far more than any real name needs
159:- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
```

</details>

<details>
<summary>Tool call 620 · Bash: Get the line numbers of the tests and code cited in the report · 16:44:33</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -nE "SEC-9: a record|OUT-6: tidies|OUT-5: registration|T37: blank|unreadable" tests/register.test.js | cut -c1-140; grep -nE "SEC-9: the size|25 of the largest|a damaged record|exactly 2,000|exactly 50|position: 2|bytes, not char|API-9" tests/lookup-api.test.js | cut -c1-150; grep -nE "UX-10" tests/*.js | cut -c1-140; grep -nE "MAX_RECORD_BYTES|function readRecord" src/register.js; grep -n "How large a reply" docs/architecture.md
```

**description:** `Get the line numbers of the tests and code cited in the report`

</details>

<details>
<summary>Output of tool call 620 · 16:44:34</summary>

```text
102:  test("SEC-9: a record of more than 600 bytes is not used, because real ones have about 150", async () => {
118:  test("OUT-6: tidies state names", async () => {
126:  describe("OUT-5: registration dates", () => {
152:  test("T37: blank or missing details become null", async () => {
207:    ["a web page instead of data", () => new Response("<html>blocked</html>"), "unreadable_reply"],
208:    ["an empty reply", () => new Response(""), "unreadable_reply"],
149:      assert.deepEqual(result, { identifier: entry, position: 2, outcome, reason: null, record: null });
182:  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
197:    test(`the size is counted in bytes, not characters: ${character} takes ${size}`, async () => {
224:  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
268:describe("SEC-9: the size of a reply", () => {
289:  test("25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
329:  test("a damaged record with very long texts is not passed on", async () => {
340:test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
tests/app.test.js:297:  describe("UX-10: no reply within 35 seconds", () => {
tests/lookup.test.js:65:test("UX-10: a request without a reply is closed after 60 seconds, and not before", async (t) => {
tests/lookup.test.js:75:test("UX-10: the time limits in different files fit together", async () => {
19:const MAX_RECORD_BYTES = 600;
105:  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("unexpected_reply");
111:function readRecord(found, today) {
230:### How large a reply can be (SEC-9)
```

</details>

### Claude · 30 December 2026, 16:45:01 IST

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
| `code` | Fixed words |
| `message` | 5,000 bytes for all explanations together, including their codes |

- **UTF-8:** both sides are measured in bytes. Invalid bytes in a request become a 3-byte character before the limit is checked.
- **JSON escaping:** I checked all 1,114,112 Unicode characters. None takes more room in the reply than its shortest form in a request.
- **Entries that are not text** can grow (`1e20` becomes 21 digits), but they have one code instead of seven, so they stay below the values above.

## 2. The 600-byte record limit

It covers the whole record as JSON: name, status, listing, state, year, `dateIsWrong` and class, including field names. The date itself is never sent, only the year.

**Over the limit,** the whole record is refused. The page shows the CIN's own details, labelled "Decoded from CIN", and the log says `unexpected_reply`.

**Nothing is cut or changed silently:**
- Of 60,000 random records, 51,402 were shown exactly as sent (without blanks at the ends), 8,598 were refused whole, and 0 were altered.
- Register replies cut off half-way (238 cases) always gave "unavailable".
- State is the only text changed on purpose: capital letters and three modern names. All 37 names in 3 spellings came out right.
- A year is used only from a real date between 1850 and today. Otherwise the CIN's year is shown with a note.

**Is 600 enough?** A name can have 399 letters even with long values elsewhere. The longest of 74 real names in my logs has 58. Two web searches found no official maximum; I did not read the results in full, which included [MCA's FAQs](https://www.mca.gov.in:443/Ministry/pdf/SpicePlusFAQS_20112020.pdf) and the [naming rules](https://ca2013.com/rule-8-companies-incorporation-rules-2014/).

**Main test,** [register.test.js:102](tests/register.test.js#L102):
```js
assert.equal((await lookUpName("X".repeat(room))).outcome, "found");
assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "unexpected_reply"));
assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "unexpected_reply")); // 3 bytes each
assert.equal(requested.length, 1); // trying again would not help
```
Others: [state names](tests/register.test.js#L118), [dates](tests/register.test.js#L126), [missing details](tests/register.test.js#L152), [largest records](tests/lookup-api.test.js#L289), [damaged records](tests/lookup-api.test.js#L329).

## 3. Timeout lifecycle

| Limit | Counted from | What ends |
|---|---|---|
| 30 s | The backend starts | Its lookups; then it replies (measured: 30.05–30.07 s) |
| 35 s | The page sends the request | Only the page's waiting |
| 40 s | The backend starts | The backend itself, stopped by Vercel |
| 60 s | The page sends the request | The browser's request |

**Normal operation: a retry cannot duplicate a running lookup.** A number can be sent again only after its request has ended. That means either the backend has replied, or 60 seconds have passed and Vercel has already stopped it. The one exception is a request that takes over 20 seconds to arrive.

All 28 real-time Chrome checks passed. A comparison with an independent model, including 1,727 retries during an open request, found no difference.

**After a failure** (each pretend lookup took 6 seconds):

| What happens | What the user sees | Lookups |
|---|---|---|
| Offline when pressing Check | Message at once; trying again works | 1 |
| Connection lost, first use of that connection | Message at once; trying again sends a new request | 2, overlapping 3.3 s |
| Connection lost, connection used before | Nothing. **Chrome re-sent the request itself** | 2, overlapping 4.1 s |
| Connection dies silently | Message at 35 s, request closed at 60 s | No overlap |
| Page reloaded | Text and results are gone; checking again sends a new request | 2, overlapping 2.7 s |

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
- `identifiers` and `list` are identical, and `results` only gained tests.
- `dev-server` changed only in its set-up. Its 14 server tests cannot start without that change, because the local server now loads `api/lookup.js`.
- With only that file added, the committed tests give the same result as on the committed code: 223 passed, 1 skipped.

**Changed expectations, all in tests not committed yet:**

| Test | Before | Now |
|---|---|---|
| Browser's request limit | Ends at 35 s | Ends at 60 s; the 35 s is tested on the page |
| IN-14 result | No position | `position: 2` |
| Bytes, not characters | 600 × ₹ accepted, 700 refused | Exactly 2,000 and 2,001 bytes, with é, ₹ and 😀 |
| Largest reply | Under 63,000 bytes | At most 20,000 for mistakes only, 30,000 overall |

- **Chat export and script:** untouched. Both were last changed on 29 December, and their contents match all 8 records I saved on 30 December.
- **`main` and Production:** unchanged. GitHub has `main` at `be87d0a`. All 7 live page files match it, and the lookup is not there (404).

I did not contact data.gov.in or Vercel's settings. I'm stopping here for your review.
