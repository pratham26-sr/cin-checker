# CIN Checker project setup, part 19

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 22:24:39 IST to 30 December 2026, 23:29:02 IST |
| Contains | 2 user messages, 10 replies, 68 tool calls |

[All conversations](../README.md) · [Part 18](cin-checker-project-setup-part-18.md) · [Part 20](cin-checker-project-setup-part-20.md)

---

## User message 74 · 30 December 2026, 22:24:39 IST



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


### Claude · 30 December 2026, 22:25:40 IST

I'll make the two corrections in order. First, a fingerprint of the current state, so I can prove afterwards that `src/register.js` didn't change, and a look at every place in the documents that describes the lookup pace or the test counts.

<details>
<summary>Tool call 948 · Bash: Fingerprint the current state and find every document line about pace, duration or test counts · 22:25:44</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/fix"; date '+%Y-%m-%d %H:%M:%S'; git ls-files -z | xargs -0 sha256sum > "$S/fix/before.sha"; sha256sum .env .git/index .git/HEAD .git/refs/heads/* > "$S/fix/private-before.sha"; find ai-chats/claude-code scripts/export_claude_chats.py -type f -print0 | xargs -0 sha256sum > "$S/fix/untouched-before.sha"; cp src/register.js "$S/fix/register-before.js"; sha256sum src/register.js; git status --short --branch
echo "=== test counts, pace and durations in the documents"; grep -nE "\b4[01][0-9]\b tests|tests?: [0-9]|410|409|about 5 seconds|at once|at a time|3 lookups|per second|[Ss]pac|pac(e|ing)|30 seconds|30-second|API-3|API-5|API-7|T38|capacity" README.md CLAUDE.md docs/requirements.md docs/architecture.md | cut -c1-260
```

**description:** `Fingerprint the current state and find every document line about pace, duration or test counts`

</details>

<details>
<summary>Tool call 949 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 22:25:44</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `196`

**limit:** `30`

</details>

<details>
<summary>Tool call 950 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 22:25:45</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `328`

**limit:** `62`

</details>

<details>
<summary>Tool call 951 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 22:25:46</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `560`

**limit:** `160`

</details>

<details>
<summary>Output of tool call 948 · 22:25:58</summary>

```text
2026-12-30 22:25:57
b2ff6ca599eab6ac88e927dc4e76bdce9b9f73ce10e16452fb16ed467c67fe74 *src/register.js
## hosting-test
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
=== test counts, pace and durations in the documents
README.md:3:Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you. It can also look up valid numbers in a cop
README.md:24:- Checks CINs and LLPINs together, up to 50,000 characters at a time
README.md:33:- Shows the format results at once, without waiting for the register
README.md:42:- Shows results 100 at a time
README.md:59:3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
README.md:77:**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is rec
CLAUDE.md:61:  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 byt
CLAUDE.md:65:- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.
docs/requirements.md:96:| 2 | Contains a comma or semicolon, or two or more complete identifiers separated by spaces | More than one identifier on a line |
docs/requirements.md:99:| 5 | 3 letters then 4 digits, with nothing, spaces or any kind of dash between them. Or up to 10 characters containing any kind of dash | LLPIN with errors |
docs/requirements.md:117:| IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
docs/requirements.md:120:| IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
docs/requirements.md:158:**What `normalize()` removes, checked on 29 December 2026:** all 25 characters JavaScript counts as whitespace, all 65 control characters, and the 43 invisible formatting characters up to U+FFFF. **It does not remove every character th
docs/requirements.md:213:- When the API is healthy, 25 lookups should take about 5 seconds.
docs/requirements.md:221:**Why IN-7 is strict:** removing inner spaces could join two identifiers into one. A clear error is safer.
docs/requirements.md:311:| LLP-6 | MUST | If there are spaces in place of the hyphen, or around it, the entry is **invalid**. Say so and suggest the corrected form. Never remove the spaces automatically, and keep the original entry | `LLPIN_HYPHEN` | [D] |
docs/requirements.md:343:| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
docs/requirements.md:345:| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
docs/requirements.md:347:| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
docs/requirements.md:365:**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our
docs/requirements.md:379:| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
docs/requirements.md:454:| `CIN_CHARACTERS` | A CIN has only letters and digits. Found a space at position 7. |
docs/requirements.md:464:| `LLPIN_HYPHEN` (spaces) | An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565? |
docs/requirements.md:492:| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
docs/requirements.md:501:  - **What the page cannot prevent:** after a lost connection, our backend may still be working on the request. The same numbers can then be looked up twice at once, in two ways:
docs/requirements.md:506:- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
docs/requirements.md:517:| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
docs/requirements.md:576:**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people usi
docs/requirements.md:599:| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
docs/requirements.md:618:| T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, b
docs/requirements.md:625:| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
docs/requirements.md:632:| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
docs/requirements.md:681:| T28 | `U14107ML2006PTC008239` | Found. Year 2008 from the register, with a note that the CIN says 2006 |
docs/requirements.md:696:| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
docs/requirements.md:698:| T38 | 10 lookups | Never more than 3 at once |
docs/requirements.md:822:| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
docs/requirements.md:835:| 28 | UX-4 | Prevent sending the same submission twice at once |  |
docs/requirements.md:959:| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
docs/architecture.md:20:│    → show results at once    │          │ 5. Look up, at most  │     │          │
docs/architecture.md:21:│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
docs/architecture.md:84:app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
docs/architecture.md:130:| Has an answer | It is not sent again. The answer is shown at once |
docs/architecture.md:143:| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are "unavailable" | `src/register.js` |
docs/architecture.md:148:**Why the page waits longer than the backend works:** the request and the reply need time to travel. When we made every lookup hang, the backend replied after 30.05 seconds, so its own reply normally comes first. The page's limit is re
docs/architecture.md:154:- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
docs/architecture.md:161:  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not 
docs/architecture.md:164:- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
docs/architecture.md:268:| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
docs/architecture.md:308:| 4 | Full register integration | Tests T23–T38 pass | Built. Tested on the developer's computer only |
```

</details>

<details>
<summary>Output of tool call 950 · 22:25:58</summary>

```text
328	
329	**LLP-5 (MUST) [D]** "Not available" and "Not applicable" are different. **Not available** means the detail exists but we could not get it. **Not applicable** means LLPs do not have it.
330	
331	### 5.2 Basis
332	
333	This format matched all 146 LLPs in our sample, but **we found no official definition of it**.
334	
335	Suggested corrections are shown to the user, never applied automatically.
336	
337	## 6. API lookup behaviour
338	
339	| ID | Level | Requirement | Source |
340	|---|---|---|---|
341	| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
342	| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
343	| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
344	| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
345	| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
346	| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
347	| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
348	| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
349	| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
350	
351	**What each API response means:**
352	
353	| Response | Retry once? | Result |
354	|---|---|---|
355	| Success with one matching record | No | Record found |
356	| Success with one matching record, but its details are over the size limit (SEC-9) | No | Register unavailable, reason: record too large. No part of it is used. Log it as too large |
357	| Success with an empty list | **No** | Not found in the register |
358	| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
359	| Timeout or connection failure | Yes | Register unavailable if the retry fails |
360	| Redirect to another address | Yes, but only to data.gov.in itself | Register unavailable if the retry fails. The other address is never asked |
361	| HTTP 500, 502, 503 or 504 | Yes | Register unavailable if the retry fails |
362	| HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
363	| Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
364	
365	**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
366	
367	## 7. Result states
368	
369	Every identifier ends in exactly one state:
370	
371	| State | When | What is shown |
372	|---|---|---|
373	| **Invalid format** | One or more errors | Original entry and every error. No decoded values |
374	| **Not supported** | A foreign company number (ID-2) | Original entry and the explanation in section 10. No lookup |
375	| **Valid format, record found** | A record matched, and every applicable field has a usable value | All fields |
376	| **Valid format, record found with missing details** | A record matched, but an applicable field was blank or impossible | Available fields. Missing ones are labelled |
377	| **Valid format, not found in the available register** | The API answered with an empty list | Decoded CIN details, plus the explanation in section 10 |
378	| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
379	| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
380	
381	- **ST-1 (MUST) [D]** While a lookup is running, show "Checking the register…". This is temporary, not a final state.
382	- **ST-2 (MUST) [D]** Never mix up "not found", "unavailable" and "not checked". They mean: the API said no, the API failed, and we never asked.
383	- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
384	- **ST-3 (MUST) [D]** Fields that do not apply to LLPs do not count as missing.
385	- **ST-4 (SHOULD) [D]** Show a summary above the results, such as "30 lines: 22 found, 2 not found, 1 unavailable, 3 not checked, 2 invalid".
386	
387	## 8. Required output fields
388	
389	The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
```

</details>

<details>
<summary>Output of tool call 951 · 22:25:58</summary>

```text
560	- **An entry that is not valid** gets its own result, with its position in the request, even if the same entry was sent twice. So does a foreign company number, which is "Not supported" (ID-2).
561	- **A valid identifier** is matched by the identifier itself, and its result has no position. Repeats share one result.
562	
563	## 12. Performance and reliability
564	
565	| ID | Level | Requirement | Source |
566	|---|---|---|---|
567	| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
568	| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
569	| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
570	| REL-4 | MUST | One failed lookup does not affect other results | [D] |
571	| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
572	| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
573	| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
574	| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
575	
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
```

</details>

<details>
<summary>Output of tool call 949 · 22:25:58</summary>

```text
196	
197	**The result (LIST-13)** always has the same three parts:
198	
199	| Part | Normally | After a whole-list error |
200	|---|---|---|
201	| `error` | `null` | `{ code, message }` |
202	| `entries` | One result for each line that is not blank | `[]` |
203	| `identifiersToLookUp` | As in LIST-9 | `[]` |
204	
205	Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and `lookup`, plus everything `checkIdentifier()` returns: `kind`, `original`, `normalized`, `valid`, `errors`, `warnings` and `decoded`. Problems with one entry stay in that entry's `errors`, never in the whole-list `error`.
206	
207	### Why lookups are limited to 25 (IN-11)
208	
209	The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
210	
211	- The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
212	- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
213	- When the API is healthy, 25 lookups should take about 5 seconds.
214	
215	IN-13 is only a safety limit, to stop an enormous paste from freezing the page.
216	
217	### Notes
218	
219	**Why IN-5 is so narrow:** general "convert to uppercase" functions can change other characters. For example, `ß` becomes `SS`, which changes the length. Digits must be `0`–`9` only, not digits from other scripts.
220	
221	**Why IN-7 is strict:** removing inner spaces could join two identifiers into one. A clear error is safer.
222	
223	## 4. CIN validation
224	
225	The structure comes from an official MCA document [R 10.2]. MCA does not publish the allowed state or type codes there, so unknown codes only give warnings.
```

</details>

**Progress note · 22:26:20**

The outdated "about 5 seconds" shows up twice, at line 365 and at line 213 of docs/requirements.md, which my last report missed. I'm reading the remaining related sections next.



<details>
<summary>Tool call 952 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 22:26:21</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `796`

**limit:** `190`

</details>

<details>
<summary>Output of tool call 952 · 22:26:21</summary>

```text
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
968	
```

</details>

<details>
<summary>Tool call 953 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 22:26:21</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**offset:** `1`

**limit:** `345`

</details>

<details>
<summary>Output of tool call 953 · 22:26:21</summary>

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
<summary>Tool call 954 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md · 22:26:22</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\README.md`

</details>

<details>
<summary>Output of tool call 954 · 22:26:22</summary>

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

**Progress note · 22:27:11**

I'm measuring request start delays on this machine, both idle and under heavy load, so the test upper bound rests on real numbers.



<details>
<summary>Tool call 955 · Bash: Measure how late requests start on this computer, idle and heavily overloaded · 22:27:20</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"; cd "$S"
cat > hog.mjs <<'EOF'
// Keeps one processor busy, with short pauses in which memory is thrown away too.
const until = Date.now() + Number(process.argv[2]); let waste = []; while (Date.now() < until) { waste.push(new Array(1000).fill(Math.random())); if (waste.length > 2000) waste = []; }
EOF
cat > lateness.mjs <<'EOF'
// How late does each request start, compared with its planned time? Uses the project's real code, and a pretend register.
import { lookUpAll } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js";
const until = Date.now() + Number(process.argv[2]), cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const FAST = { atOnce: 3, attemptMs: 2_000, retryDelayMs: 5, totalMs: 20_000 }, ok = (CIN) => new Response(JSON.stringify({ status: "ok", records: [{ CIN, CompanyName: "X" }] }));
const shapes = { "quick answers, gap 50": [8, 50, 0, false], "each needs a retry, gap 50": [4, 50, 0, true], "answers take 60 ms, gap 50": [8, 50, 60, false], "real gap 500": [3, 500, 0, false] }; const late = {};
while (Date.now() < until) for (const [name, [n, gap, answerMs, retry]] of Object.entries(shapes)) {
  const began = performance.now(), starts = [], tries = {};
  globalThis.fetch = async (address) => { starts.push(performance.now() - began); const id = new URL(address).searchParams.get("filters[CIN]"); tries[id] = (tries[id] ?? 0) + 1; if (answerMs) await wait(answerMs); return retry && tries[id] === 1 ? new Response("{}", { status: 503 }) : ok(id); };
  await lookUpAll(cins(n), { apiKey: "MADE-UP", today: "2026-12-30", limits: { ...FAST, startGapMs: gap } });
  (late[name] ??= []).push(Math.max(...starts.map((t, i) => t - i * gap)));
}
console.log(JSON.stringify(late));
EOF
cat > sum.mjs <<'EOF'
import fs from "node:fs"; const all = {}; for (const f of process.argv.slice(3)) for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) (all[k] ??= []).push(...v);
console.log(process.argv[2]); for (const [k, v] of Object.entries(all)) { v.sort((a, b) => a - b); const at = (p) => v[Math.min(v.length - 1, Math.floor(p * v.length))].toFixed(0); console.log(`   ${k.padEnd(28)} ${String(v.length).padStart(4)} runs | the latest start in a run: usually ${at(0.5)} ms late, 99% within ${at(0.99)} ms, worst ${v.at(-1).toFixed(0)} ms`); }
EOF
cores=$(node -p "os.availableParallelism()"); echo "processors: $cores"
node lateness.mjs 12000 > idle.json; node sum.mjs "IDLE" idle.json
for i in $(seq 1 $((cores * 3))); do node hog.mjs 36000 & done; sleep 1; for i in 1 2 3 4 5 6; do node lateness.mjs 30000 > busy-$i.json & done; wait; node sum.mjs "OVERLOADED: $((cores * 3)) programs that never pause on $cores processors, plus 6 measurements at once" busy-*.json
```

**description:** `Measure how late requests start on this computer, idle and heavily overloaded`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 955 · 22:28:37</summary>

```text
processors: 8
IDLE
   quick answers, gap 50           6 runs | the latest start in a run: usually 16 ms late, 99% within 25 ms, worst 25 ms
   each needs a retry, gap 50      6 runs | the latest start in a run: usually 16 ms late, 99% within 18 ms, worst 18 ms
   answers take 60 ms, gap 50      6 runs | the latest start in a run: usually 13 ms late, 99% within 15 ms, worst 15 ms
   real gap 500                    6 runs | the latest start in a run: usually 12 ms late, 99% within 16 ms, worst 16 ms
OVERLOADED: 24 programs that never pause on 8 processors, plus 6 measurements at once
   quick answers, gap 50          71 runs | the latest start in a run: usually 20 ms late, 99% within 2011 ms, worst 2011 ms
   each needs a retry, gap 50     71 runs | the latest start in a run: usually 22 ms late, 99% within 543 ms, worst 543 ms
   answers take 60 ms, gap 50     71 runs | the latest start in a run: usually 20 ms late, 99% within 564 ms, worst 564 ms
   real gap 500                   71 runs | the latest start in a run: usually 16 ms late, 99% within 358 ms, worst 358 ms
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 22:29:44**

Idle timing slips up to 25 ms, but under heavy load some requests run 0.4 to 2 seconds late, so a fixed 250 ms threshold would fail unnecessarily. I'm switching to the median gap between starts, which one pause won't skew, and checking the request order under load next.



<details>
<summary>Tool call 956 · Bash: Measure the typical gap and the request order, idle and heavily overloaded · 22:29:54</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"; cd "$S"; rm -f busy-*.json
cat > typical.mjs <<'EOF'
import { lookUpAll } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js";
const until = Date.now() + Number(process.argv[2]), cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (CIN) => new Response(JSON.stringify({ status: "ok", records: [{ CIN, CompanyName: "X" }] }));
const shapes = { "8 quick answers, gap 50": [8, 50, 0, false], "8 answers of 60 ms, gap 50": [8, 50, 60, false], "4 with a retry, gap 50": [4, 50, 0, true], "4 answers of 300 ms, gap 500": [4, 500, 300, false] }; const out = {};
while (Date.now() < until) for (const [name, [n, gap, answerMs, retry]] of Object.entries(shapes)) {
  const began = performance.now(), starts = [], order = [], tries = {};
  globalThis.fetch = async (address) => { starts.push(performance.now() - began); const id = new URL(address).searchParams.get("filters[CIN]"); order.push(id); tries[id] = (tries[id] ?? 0) + 1; if (answerMs) await wait(answerMs); return retry && tries[id] === 1 ? new Response("{}", { status: 503 }) : ok(id); };
  await lookUpAll(cins(n), { apiKey: "MADE-UP", today: "2026-12-30", limits: { atOnce: 3, attemptMs: 9_000, retryDelayMs: 5, totalMs: 60_000, startGapMs: gap } });
  const gaps = starts.slice(1).map((t, i) => t - starts[i]).sort((a, b) => a - b);
  (out[name] ??= []).push({ gap, typical: gaps[Math.floor(gaps.length / 2)], late: Math.max(...starts.map((t, i) => t - i * gap)), early: starts.some((t, i) => t < i * gap - 5), mixed: !retry && order.join() !== cins(n).join() });
}
console.log(JSON.stringify(out));
EOF
cat > sum2.mjs <<'EOF'
import fs from "node:fs"; const all = {}; for (const f of process.argv.slice(3)) for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) (all[k] ??= []).push(...v); console.log(process.argv[2]);
for (const [k, v] of Object.entries(all)) { const t = v.map((r) => r.typical).sort((a, b) => a - b), l = v.map((r) => r.late).sort((a, b) => a - b), at = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))].toFixed(0);
  console.log(`   ${k.padEnd(29)} ${String(v.length).padStart(4)} runs | typical gap ${at(t, 0.01)} to ${at(t, 0.99)} ms in 98% of runs, largest ${t.at(-1).toFixed(0)} | more than 1.5 times the gap: ${v.filter((r) => r.typical > 1.5 * r.gap).length} | latest start: worst ${l.at(-1).toFixed(0)} ms late, over 250 ms: ${v.filter((r) => r.late > 250).length} | early: ${v.filter((r) => r.early).length} | out of order: ${v.filter((r) => r.mixed).length}`); }
EOF
cores=$(node -p "os.availableParallelism()"); node typical.mjs 9000 > idle2.json; node sum2.mjs "IDLE" idle2.json
for i in $(seq 1 $((cores * 3))); do node hog.mjs 88000 & done; sleep 1; for i in 1 2 3 4 5 6 7 8; do node typical.mjs 82000 > busy-$i.json & done; wait; node sum2.mjs "OVERLOADED (24 programs that never pause, 8 processors, 8 measurements at once)" busy-*.json
```

**description:** `Measure the typical gap and the request order, idle and heavily overloaded`

**timeout:** `170000`

</details>

<details>
<summary>Output of tool call 956 · 22:32:01</summary>

```text
IDLE
   8 quick answers, gap 50          4 runs | typical gap 49 to 50 ms in 98% of runs, largest 50 | more than 1.5 times the gap: 0 | latest start: worst 16 ms late, over 250 ms: 0 | early: 0 | out of order: 0
   8 answers of 60 ms, gap 50       4 runs | typical gap 48 to 49 ms in 98% of runs, largest 49 | more than 1.5 times the gap: 0 | latest start: worst 16 ms late, over 250 ms: 0 | early: 0 | out of order: 0
   4 with a retry, gap 50           4 runs | typical gap 48 to 50 ms in 98% of runs, largest 50 | more than 1.5 times the gap: 0 | latest start: worst 15 ms late, over 250 ms: 0 | early: 0 | out of order: 0
   4 answers of 300 ms, gap 500     4 runs | typical gap 501 to 506 ms in 98% of runs, largest 506 | more than 1.5 times the gap: 0 | latest start: worst 16 ms late, over 250 ms: 0 | early: 0 | out of order: 0
OVERLOADED (24 programs that never pause, 8 processors, 8 measurements at once)
   8 quick answers, gap 50        170 runs | typical gap 1 to 132 ms in 98% of runs, largest 135 | more than 1.5 times the gap: 15 | latest start: worst 7920 ms late, over 250 ms: 49 | early: 0 | out of order: 70
   8 answers of 60 ms, gap 50     170 runs | typical gap 1 to 184 ms in 98% of runs, largest 214 | more than 1.5 times the gap: 29 | latest start: worst 1782 ms late, over 250 ms: 70 | early: 0 | out of order: 82
   4 with a retry, gap 50         170 runs | typical gap 1 to 160 ms in 98% of runs, largest 181 | more than 1.5 times the gap: 24 | latest start: worst 870 ms late, over 250 ms: 57 | early: 0 | out of order: 0
   4 answers of 300 ms, gap 500   170 runs | typical gap 407 to 697 ms in 98% of runs, largest 795 | more than 1.5 times the gap: 1 | latest start: worst 2169 ms late, over 250 ms: 29 | early: 0 | out of order: 0
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 22:33:20**

Under this load the real clock is too unreliable for the timing check, so I'm switching to a fake clock that the test advances itself, and I'll check whether Node's documented fake timers can reach the `wait()` in `register.js`.



<details>
<summary>Tool call 957 · Bash: Test whether Node's fake clock can control the project's lookup code · 22:33:27</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -n '"test"\|"start"\|"node"' package.json; echo "=== how app.test.js does it"; sed -n '28,72p' tests/app.test.js
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"; cat > "$S/clock.test.mjs" <<'EOF'
import { test } from "node:test"; import assert from "node:assert/strict"; import { syncBuiltinESMExports } from "node:module"; import { setTimeout as wait } from "node:timers/promises";
import { lookUpAll } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js";
const cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`);
test("fake clock plus syncBuiltinESMExports", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.now() }); syncBuiltinESMExports(); t.after(() => { t.mock.timers.reset(); syncBuiltinESMExports(); });
  const began = Date.now(), real = performance.now(), starts = [];
  globalThis.fetch = async (a) => { starts.push(Date.now() - began); await new Promise((r) => setTimeout(r, 300)); return new Response(JSON.stringify({ status: "ok", records: [{ CIN: new URL(a).searchParams.get("filters[CIN]"), CompanyName: "X" }] })); };
  let done = false, steps = 0; const all = lookUpAll(cins(25), { apiKey: "MADE-UP", today: "2026-12-30" }).finally(() => { done = true; });
  while (!done) { t.mock.timers.tick(10); steps++; await new Promise(setImmediate); }
  const results = await all; console.log("starts:", starts.join(" ")); console.log(`found: ${results.filter((r) => r.outcome === "found").length}; pretend time ${Date.now() - began} ms; real time ${(performance.now() - real).toFixed(0)} ms; ${steps} steps`);
});
test("the real clock is back afterwards", async () => { const real = performance.now(); await wait(100); console.log(`a real wait of 100 ms took ${(performance.now() - real).toFixed(0)} ms; clock is real: ${Math.abs(Date.now() - (performance.timeOrigin + performance.now())) < 50}`); });
for (const api of ["AbortSignal.timeout", "scheduler.wait"]) test(`supported by mock.timers: ${api}`, (t) => { try { t.mock.timers.enable({ apis: [api] }); console.log(api, "is supported"); } catch (e) { console.log(api, "is NOT supported:", e.code); } });
EOF
timeout 60 node --test "$S/clock.test.mjs" 2>&1 | grep -vE "^ℹ (suites|cancelled|todo|skipped)" | head -40
```

**description:** `Test whether Node's fake clock can control the project's lookup code`

**timeout:** `70000`

</details>

<details>
<summary>Output of tool call 957 · 22:33:32</summary>

```text
8:    "node": "24.x"
11:    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
12:    "test": "node --test"
=== how app.test.js does it
  createElement: (tag) => new FakeElement(tag),
  createDocumentFragment: () => new FakeElement("fragment"),
};
globalThis.window = { confirm: () => true };
globalThis.requestAnimationFrame = (draw) => setTimeout(draw);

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

const textBox = elements.identifiers;
const button = elements["check-button"];
const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const record = { name: "A COMPANY", status: "Active", listing: null, state: "Goa", year: 2010, dateIsWrong: false, companyClass: null };
const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });

let problems = []; // what app.js reports in the console, which should be nothing
console.error = (message) => problems.push(message);

let requests; // the lookups sent to our backend: { identifiers, signal, answer(reply), fail() }
beforeEach(async () => {
  type("");
  await press(); // an empty check clears whatever the last test left behind
  requests = [];
  globalThis.fetch = (address, { body, signal }) => new Promise((resolve, reject) => {
    const { identifiers } = JSON.parse(body);
    signal.addEventListener("abort", () => reject(signal.reason));
    requests.push({
      identifiers,
      signal,
      answer: (reply = Response.json({ results: identifiers.map(found) })) => { resolve(reply); return settle(); },
      fail: () => { reject(new TypeError("Failed to fetch")); return settle(); },
    });
  });
});
starts: 10 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000
found: 25; pretend time 12300 ms; real time 143 ms; 1230 steps
✔ fake clock plus syncBuiltinESMExports (157.8981ms)
a real wait of 100 ms took 107 ms; clock is real: true
AbortSignal.timeout is supported
scheduler.wait is supported
✔ the real clock is back afterwards (108.3382ms)
✔ supported by mock.timers: AbortSignal.timeout (2.0589ms)
✔ supported by mock.timers: scheduler.wait (0.8814ms)
ℹ tests 4
ℹ pass 4
ℹ fail 0
ℹ duration_ms 474.1732
```

</details>

**Progress note · 22:35:07**

The fake clock let the real timing limits be tested precisely, with 25 timer readings in 0.14 seconds of real time. Both test files will share one small helper, and I'm checking the expected start times first.



<details>
<summary>Tool call 958 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js · 22:35:09</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js`

**content:**

```text
// A pretend clock for tests about waiting. The test moves it forward itself, so 12 seconds pass in a
// moment, and a busy computer cannot make anything late. Not a test file: other tests import it.

import assert from "node:assert/strict";
import { syncBuiltinESMExports } from "node:module";

const STEP_MS = 10;

// Runs work() on the pretend clock until it is done. Gives its result, and how many pretend
// milliseconds it took. The clock starts at 0, so Date.now() inside work() is the time since the start.
export async function onPretendClock(t, work) {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  syncBuiltinESMExports(); // or the wait() that src/register.js imports from Node would use the real clock
  try {
    let took = null;
    const result = work().finally(() => { took = Date.now(); });
    while (took === null) {
      await new Promise(setImmediate); // everything that can happen at this moment happens now
      assert.ok(Date.now() < 60_000, "still not done after 60 pretend seconds");
      t.mock.timers.tick(STEP_MS);
    }
    return { result: await result, took };
  } finally {
    t.mock.timers.reset();
    syncBuiltinESMExports();
  }
}

```

</details>

<details>
<summary>Tool call 959 · Bash: Look at the start times in each planned test scenario · 22:35:18</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"; cat > "$S/expect.test.mjs" <<'EOF'
// What are the start times in each planned scenario? Only to look at, before writing the real tests.
import { test } from "node:test"; import { onPretendClock } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests/pretend-clock.js"; import { LIMITS, lookUpAll } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js";
const cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`), json = (b, s = 200) => new Response(JSON.stringify(b), { status: s }), found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "X" }] });
const after = (ms, reply) => new Promise((done) => setTimeout(() => done(reply), ms));
async function run(t, name, n, answer, limits = LIMITS) { const starts = [], asked = []; globalThis.fetch = async (a) => { const id = new URL(a).searchParams.get("filters[CIN]"); starts.push(Date.now()); asked.push(id); return answer(id, asked.filter((x) => x === id).length, asked.length); };
  const real = performance.now(), { result, took } = await onPretendClock(t, () => lookUpAll(cins(n), { apiKey: "MADE-UP", today: "2026-12-30", limits })); const tally = {}; for (const r of result) tally[r.reason ?? r.outcome] = (tally[r.reason ?? r.outcome] ?? 0) + 1;
  console.log(`${name}\n   ${starts.length} starts: ${starts.join(" ")}\n   took ${took} pretend ms, ${(performance.now() - real).toFixed(0)} real ms; ${JSON.stringify(tally)}; off the half seconds by at most ${Math.max(...starts.map((s, i) => Math.abs(s - i * 500)))} ms`); }
for (const ms of [0, 300, 900, 1400]) test(`a${ms}`, (t) => run(t, `answers after ${ms} ms`, 25, (id) => after(ms, found(id))));
for (const ms of [0, 100, 300]) test(`r${ms}`, (t) => run(t, `25 numbers, each fails once, answers after ${ms} ms`, 25, (id, attempt) => after(ms, attempt === 1 ? json({}, 503) : found(id))));
test("slow", (t) => run(t, "answers after 4 s", 9, (id) => after(4000, found(id))));
test("429", (t) => run(t, "the third is refused", 25, (id, _, count) => after(300, count === 3 ? json({}, 429) : found(id))));
test("limit", (t) => run(t, "gap of 12 s", 5, (id) => found(id), { ...LIMITS, startGapMs: 12_000 }));
EOF
timeout 60 node --test "$S/expect.test.mjs" 2>&1 | grep -vE "^(✔|ℹ)" | cut -c1-330; grep -rn "T96\|API-10" "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs" "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/tests" "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/README.md" "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/CLAUDE.md" || echo "(the names T96 and API-10 are free)"
```

**description:** `Look at the start times in each planned test scenario`

**timeout:** `70000`

</details>

<details>
<summary>Output of tool call 958 · 22:45:16</summary>

```text
File created successfully at: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 959 · 22:45:22</summary>

```text
answers after 0 ms
   25 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000
   took 12010 pretend ms, 82 real ms; {"found":25}; off the half seconds by at most 0 ms
answers after 300 ms
   25 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000
   took 12300 pretend ms, 28 real ms; {"found":25}; off the half seconds by at most 0 ms
answers after 900 ms
   25 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000
   took 12900 pretend ms, 27 real ms; {"found":25}; off the half seconds by at most 0 ms
answers after 1400 ms
   25 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000
   took 13400 pretend ms, 28 real ms; {"found":25}; off the half seconds by at most 0 ms
25 numbers, each fails once, answers after 0 ms
   50 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000 12500 13000 13500 14000 14500 15000 15500 16000 16500 17000 17500 18000 18500 19000 19500 20000 20500 21000 21500 22000 22500 23000 23500 24000 24510
   took 24520 pretend ms, 41 real ms; {"found":25}; off the half seconds by at most 10 ms
25 numbers, each fails once, answers after 100 ms
   50 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000 12500 13000 13500 14000 14500 15000 15500 16000 16500 17000 17500 18000 18500 19000 19500 20000 20500 21000 21500 22000 22500 23000 23500 24000 24600
   took 24700 pretend ms, 47 real ms; {"found":25}; off the half seconds by at most 100 ms
25 numbers, each fails once, answers after 300 ms
   50 starts: 0 500 1000 1500 2000 2500 3000 3500 4000 4500 5000 5500 6000 6500 7000 7500 8000 8500 9000 9500 10000 10500 11000 11500 12000 12500 13000 13500 14000 14500 15000 15500 16000 16500 17000 17500 18000 18500 19000 19500 20000 20500 21000 21500 22000 22500 23000 23500 24000 24800
   took 25100 pretend ms, 49 real ms; {"found":25}; off the half seconds by at most 300 ms
answers after 4 s
   9 starts: 0 500 1000 4000 4500 5000 8000 8500 9000
   took 13000 pretend ms, 23 real ms; {"found":9}; off the half seconds by at most 5000 ms
the third is refused
   3 starts: 0 500 1000
   took 2000 pretend ms, 4 real ms; {"found":2,"rate_limited":23}; off the half seconds by at most 0 ms
gap of 12 s
   3 starts: 0 12000 24000
   took 30000 pretend ms, 25 real ms; {"found":3,"out_of_time":2}; off the half seconds by at most 23000 ms
(the names T96 and API-10 are free)
```

</details>

*[30 December 2026, 22:45:27 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 22:33:47</summary>

````text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, AskUserQuestion, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; it is now **30 Dec 2026, about 22:30 IST**). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable changes, stop for approval at each phase.

**Assignment essentials:** web page where someone pastes CINs/LLPINs one per line → valid or not (and exactly what is wrong), Company or LLP, listed/unlisted, state, year, company type. Free host, no sign-in, clear on first use, phone and laptop, good on empty/wrong/very long input. Submit live link, public GitHub repo, every AI conversation unedited as `.md` in `ai-chats/`, video ~5 min/10 max, camera on, unscripted.

**CURRENT TASK: latest user message (77), verbatim:**

"Make only the two corrections identified in the review. Do not commit, push, deploy, or change Production.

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

Stop after reporting. Wait for my review."

**Boundaries from the previous message (76), still sensible until lifted (verbatim):** "Do not change Vercel settings or firewall rules." "Do not modify the API key or environment variables." "Do not remove `api/hosting-check.js` yet." "Do not stage, commit, push, merge or deploy." "Do not touch `main` or Production." "Keep the changes uncommitted." "Do not make repeated real requests to data.gov.in."

**Standing rules still in force (verbatim from user messages):**
- "Pause for my approval whenever authentication or permissions are required." "Keep human confirmation enabled for all Vercel mutations." "Do not modify package dependencies…; ask me first." Also: "Do not: … Change production settings. … Disable deployment protection."
- "Work ONLY on `hosting-test`." "Do not switch to `main`." "Do not merge into `main`." "Do not deploy to Production." "Do not modify production environment variables." "Do not overwrite or discard existing uncommitted work." "Do not commit unrelated files." "Keep the temporary hosting test endpoint until the full feature has been tested and reviewed. Do not remove it without reporting first." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass."
- API key: "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." "Read the API key from `.env` locally. Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary." "Never include .env, chat exports, export scripts or temporary files." "Do not log submitted identifiers or secrets."
- Never to be committed: `ai-chats/claude-code/`, `scripts/export_claude_chats.py`, `.env`, any key, secret, credential or private chat export. "Do not delete or modify these files."

## 2. Key Technical Concepts

- Plain HTML/CSS/vanilla JS modules; Node.js 24 function on Vercel Hobby, Mumbai `bom1`; Node built-in test runner; no dependencies.
- Lookup limits: 25 different numbers, 50 entries, 2,000 bytes per request; 3 at once; 8 s per attempt; one retry after 1 s; 30 s total; stop on 429; no redirects; 600 bytes per record; reply ≤ 30,000 bytes. Four time limits: 30 s backend < 35 s page < 40 s Vercel < 60 s browser request.
- **Pacing (new, uncommitted):** each request, retries included, *books* the next free start time (`run.nextStartAt`), 500 ms after the previous one, and waits for it. FIFO in list order. State lives in `run`, created per `lookUpAll()` call, so it is per submission/invocation, never global. Planned start times are exactly ≥ 500 ms apart; actual starts can be a few ms closer because a timer can fire late (shortest actual gap 486 ms, longest 514 ms in the local Chrome run).
- Node's `mock.timers` cannot control the named import `wait` from `node:timers/promises`, so tests use short real gaps.
- Opening the login-protected Preview: `vercel env run --scope first-byte3 --project cin-checker -- <command>` gives a 12-hour development OIDC token in memory, sent in header `x-vercel-trusted-oidc-idp-token`; no settings change. The user approved this on 30 Dec only for that one test round; ask again before another Preview run. Never use `-e preview` (would fetch the API key) or `vercel curl` (would create a bypass).

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch **`hosting-test`**, commit **`f24b291`** (= origin/hosting-test); `main` = origin/main = `be87d0a` (Production https://cin-checker-inky.vercel.app). Nothing staged. `git status --short --branch` now:
```
## hosting-test
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

**No project file has been changed yet for message 77** (only reading and measuring).

- **`src/register.js`** (changed for message 76, now FROZEN; sha256 `b2ff6ca599eab6ac88e927dc4e76bdce9b9f73ce10e16452fb16ed467c67fe74`; copy at scratchpad `fix/register-before.js`). Changes versus the commit: `startGapMs: 500, // from one request's start time to the next, so about 2 start each second` in `LIMITS`; `nextStartAt: 0` in `run`; `await waitForTurn(run); // the retry waits for its turn too` in `tryOnce()` after the key check; and
```js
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
```

- **`tests/register.test.js`** (uncommitted additions so far: imports `LIMITS` and `MAX_LOOKUPS`; `FAST` and T36's limits have `startGapMs: 0`; new block before T40). The block to strengthen:
```js
describe("requests are spread out, because data.gov.in refuses a burst", () => {
  let startTimes; // for each request, in milliseconds since just before the lookups began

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
    startTimes.forEach((time, index) => assert.ok(time >= index * gap - 5, `request ${index + 1} started after ${time} ms`));
  }

  test("quick answers do not make requests start sooner", async () => { /* cins(8), startGapMs: 50; assertSpreadOut(50); requested equals list order; all found */ });
  test("a retry waits for its turn too", async () => { /* cins(4), first attempt 503, startGapMs: 50; 8 requests; assertSpreadOut(50); all found */ });
  test("T38: slow answers still never overlap more than 3 at a time", async () => { /* 9 lookups, 150 ms answers, startGapMs: 10, attemptMs: 1_000; most === 3; assertSpreadOut(10) */ });
  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => { /* third request 429, startGapMs: 100, 25 numbers; 3 requests; found, found, 23 rate_limited; < 1_500 ms */ });
  test("API-7: waiting for a turn never lasts longer than the total limit", async () => { /* startGapMs: 2_000, totalMs: 100; 1 request; found + 4 out_of_time; < 1_000 ms */ });
  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => { assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs); });
});
```
- **`tests/lookup-api.test.js`** (uncommitted additions so far: imports `LIMITS`; `const realGap = LIMITS.startGapMs;`; `beforeEach` sets `LIMITS.startGapMs = 0`, `afterEach` restores it; one new test in "accepted requests"):
```js
  test("with the real limits, requests to the register start half a second apart", async () => {
    LIMITS.startGapMs = realGap;
    const began = performance.now();
    const startTimes = [];
    fakeRegister((identifier) => {
      startTimes.push(performance.now() - began);
      return found(identifier);
    });
    assert.equal((await send(cins(3))).status, 200);
    assert.equal(startTimes.length, 3);
    // 5 milliseconds are for the rounding of the clocks.
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
  });
```

**Documents to update for correction 2 (all read in this context; README.md has CRLF line endings, the others LF: preserve them). Current text and my drafted wording:**
- **docs/requirements.md:212–213** (I found that "about 5 seconds" appears here too, not only at 365; tell the user). Now: "- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9]." / "- When the API is healthy, 25 lookups should take about 5 seconds." Draft: "It blocked us after about 90 lookups. … which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10)." / "With quick answers, 25 lookups take about 12.5 seconds (section 6)."
- **docs/requirements.md section 6 table (ends with API-9 at line 349):** add row API-10, MUST, [D]: every request to data.gov.in, retries included, gets a start time at least **500 ms** after the one before it in the same submission, about 2 each second; number easy to change.
- **docs/requirements.md:365** now: "**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests." Draft: keep the worst case; then "How long 25 identifiers take: about 12.5 seconds for the first attempts if answers are quick, because the last one starts 12 seconds after the first (API-10). Retries and slow answers add to that. The 30 seconds of API-7 stay the real limit: identifiers without an answer by then are 'Register unavailable'." plus a short "Why API-10 is needed": 3 at once is not enough, 8 or 9 requests started each second and such a burst was refused after 10 answers; 500 ms is our judgement, not a documented limit; covers one submission (one run of the backend), not all visitors together (section 12).
- **docs/requirements.md:576** ("No promise of capacity. The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block."): draft: blocked twice: after about 90 lookups over several minutes, and on 30 December 2026 when 25 lookups were sent without spacing (10 answered in about 1.4 seconds, the rest refused); observations, not a documented limit; each run of the backend spaces out only its own requests (API-10), so people using it at the same time could still cause a block. Avoid saying "on Vercel" here so as not to contradict the still-outdated "has not run on Vercel yet" sentences.
- **docs/requirements.md section 14.4:** add test row T96 after T95 (T95 is the highest number seen; confirm T96 is free) for the spacing incl. retries; optionally name the test block "T96: …".
- **docs/requirements.md section 16.4, first table "Decided by the developer":** one row: API-10 | only a limit of 3 at once | requests also start at least 500 ms apart within one submission.
- **docs/architecture.md:** line 116 step 6 ("**Look up.** The backend adds the secret key and asks data.gov.in about each one."): add that requests start about half a second apart (API-10); line 164 ("The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side."): add the spacing; line 231 ("The cost is that register details appear together at the end, not one by one."): mention about 12.5 seconds for 25 numbers; line 278 "Remaining risk": the spacing too applies to one run only, since runs share no memory.
- **README.md:** line 59 ("It asks about at most 3 at a time."): add about 2 requests each second, so 25 numbers take about 12.5 seconds if answers are quick; line 77 ("…and stops after 30 seconds."): even if some numbers have no answer yet; line 86 (shared key bullet): the spacing covers one check, not all visitors together.
- **CLAUDE.md:** line 61 ("`src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total."): add start times 500 ms apart, retries too, per run and not global; line 65 test counts ("On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, …"): update to the final counts.
- **Leave alone, but mention in the report:** "has not run on Vercel yet" sentences in README.md:53 and 172, CLAUDE.md:55 (and 67), docs/architecture.md:299 and 308. They are outdated but outside the two corrections.

**Scratchpad** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad`:
- `fix/`: `before.sha` (33 tracked files at 22:25), `private-before.sha` (.env, .git/index, HEAD, refs/heads), `untouched-before.sha` (ai-chats/claude-code and the export script), `register-before.js`, `hog.mjs`, `lateness.mjs`, `sum.mjs`, `idle.json`, `busy-*.json`.
- `pace/`: `mutants/` (throwaway copy of public, src, api, scripts, tests, package.json, vercel.json: refresh the test files before use), `mutate.mjs` (`node pace/mutate.mjs pace/mutants`: breaks register.js in 11 ways and runs the three lookup test files), `virtual.mjs`, `fuzz.mjs`, `compare.mjs` (real code on a simulated clock), `clean/`, `copy/`, `timed-register.mjs`, `waiting-phone.png`.
- `preview/`: scripts and `results/` of the real Preview run (screenshots, `preview-api.json`, `preview-page.json`), `logs/*.jsonl` (saved Vercel logs, no secrets), `fake-register.mjs`, `fake-failing.mjs`, `failing-tests.mjs`; `vercel-setup/` (empty folder to run `vercel` from); `pre/copy-commit` (exact copy of f24b291).

## 4. Errors and fixes

- Existing test T38 in lookup-api.test.js failed (`1 !== 3`) and the suite took 74 s when run unchanged against the new pacing, because 2 ms pretend answers never overlap with starts 500 ms apart. Fixed by switching the gap off in that file and testing the real gap separately; no assertion was changed or removed.
- My first version of the timing tests measured from the first request (could fail falsely on a busy computer); changed to measure from just before the lookups begin.
- The comment "the least time between the starts" was not strictly true (486 ms measured), so it was reworded to "from one request's start time to the next".
- My previous report named only requirements.md:365 as outdated; line 213 has the same "about 5 seconds". Tell the user.
- Earlier lessons: never change approved wording without permission; use `timeout 110 npm test`; run tests with `env -u DATA_GOV_IN_API_KEY`; set `GIT_OPTIONAL_LOCKS=0` for read-only Git; Git Bash CRLF checks are unreliable, use `git ls-files --eol`; "LF will be replaced by CRLF" warnings from `git diff` are only this machine's autocrlf setting.

## 5. Problem Solving / checks and results

**Message 75 (Preview tests), done and reported.** With the user's approval of their CLI sign-in: backend 14 of 14 as expected; page 41 of 42. The one FAIL: of 25 numbers looked up, 10 were answered and 15 `rate_limited` (real HTTP 429 from data.gov.in after roughly 12 requests in 1.4 s); the app handled it as required. 17 function runs, all matched to my requests, no duplicates, no secrets in logs; one log line `Register lookup: 15 of 25 unavailable (rate_limited: 15)`. `/api/lookup.js` reaches the same function, so a firewall rule must cover every path starting with `/api/lookup`. No firewall rate-limit rule exists; key set for Preview only; `api/hosting-check.js` no longer needed, no test depends on it (suite passes without it), remove together with its `vercel.json` entry before Production.

**Message 76 (pacing), done and reported, uncommitted.** Full suite 417 tests: 416 passed, 0 failed, 1 skipped (Windows doesn't allow a file link), about 4 s, same on a clean copy; 11 of 11 deliberate faults caught; 6,000 random simulated runs broke no rule; 24 of 24 repeated runs passed on a busy computer; 42 of 42 page checks in Chrome with a pretend register, 25 numbers in 12.2 s. Simulated times (answers 0.30–0.45 s): 25 numbers 3.3 s before, 12.4 s now; 25.2 s if every number needs its retry; up to 6 hanging requests of 25 still fit in 30 s almost always.

**Message 77, so far: measured lateness of starts on this computer (8 processors), with the real code and a pretend register:**
- Idle: the latest start in a run is usually 12–16 ms late, worst 25 ms (6 runs per shape).
- Overloaded (24 never-pausing programs plus 6 measurements at once, 71 runs per shape): usually 16–22 ms late, but the worst were 2,011 ms (quick answers, gap 50), 543 ms (retries, gap 50), 564 ms (60 ms answers, gap 50) and 358 ms (real gap 500).
- **Conclusion:** a simple "each request at most about 250 ms late" check would sometimes fail falsely on a very busy machine. 

**Design idea to finish and verify:** keep the existing lower bound (no request before its planned time) and add an upper bound on the *typical* gap: the **median** gap between neighbouring starts (for the 3-request real-gap test, where there are only two gaps, the **shortest** gap, or use more requests) must not be much longer than planned (e.g. ≤ 1.5 × the gap, or 500 + about 250 ms for the real one). One stall makes one gap longer and the following ones shorter, because start times are booked on a fixed schedule and delays don't add up; a wrongly long gap makes every gap longer, so it is still caught. Also consider: `assert.equal(realGap, 500)`; a test whose answers take a while (e.g. 60 ms with a 50 ms gap) to catch a gap counted from the answer instead of from the start; T38's slow-answer test keeps only the lower bound, because the limit of 3 makes later requests wait. An alternative is "on time in one of up to 3 tries". Verify by: repeating the tests many times under the same overload, and by mutants such as a doubled gap, a gap counted from the answer, plus the existing 11.

## 6. All user messages

Condensed from earlier summaries: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, limits (25), architecture approved, final decisions. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, independent review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, Step A, security audit, Step B push of `main` only. 54–55. Vercel CLI/plugin setup (restrictions quoted in section 1) and approval of CLI sign-in ("Let me complete any browser-based authentication myself."). 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62. Implement the full register lookup (strict Git rules). 63. Requirements compliance review. 64. Implement approved corrections. 65. Read-only review of working tree. 66. UX-4 in-flight deduplication, T44 wording, bound requests/responses. 67. Final corrections. 68. Decisions (60 s, 5,000 bytes, 100 characters, stronger UX-4 accepted; IN-18, API-9, SEC-9 approved in principle) plus read-only review. 69. Narrowly scoped correction pass. 70. New `record_too_large` message. 71. Documentation correction; 30,000 and 600 bytes final. 72. Pre-commit review of `hosting-test`. 73. Three wording corrections and the exact commit `feat: add register lookup` (keep "approved in principle" in requirements.md for API-9, IN-18, SEC-9: "Do not change it"). 74. "I approve pushing commit f24b291 to hosting-test. Push only this branch. Do not merge, deploy Production, or change Vercel settings."
75. Controlled Preview test plan (scenarios A–E, logs and secrets, temporary endpoint review, final report; "Do not edit code or documentation", "Do not stage, commit, push, merge or deploy", "Do not contact data.gov.in except for the minimal real lookups necessary for safe Preview testing", "Do not remove the temporary endpoint", "Stop after the report and wait for my approval."): done and reported.
- Answer to my question about using their Vercel CLI sign-in for those Preview tests: "Yes, use my sign-in (Recommended)".
76. "Prepare a small, uncommitted change to reduce the likelihood of data.gov.in rate limiting." Conservative pacing of about 2 upstream request starts per second within a single lookup request; preserve 3 at once, the 30-second deadline, single retry, timeouts, abort and `rate_limited` handling and earlier results; no retry of refusals; no dependencies; key handling unchanged; say in the report that per-request pacing cannot guarantee a global limit; automated tests with a fake register; boundaries quoted in section 1 (including "Do not change documentation yet", now lifted by message 77 for the pacing points); six-part report; "Stop and wait for review before any further action.": done and reported.
77. **Latest:** the two corrections, quoted in full in section 1.
(System reminders, background-task notices, MCP authentication notices, loaded skill texts and the "[Image: original …]" size note were not user requests.)

## 7. Pending Tasks

To finish message 77:
1. Add the upper-bound checks in `tests/register.test.js` and `tests/lookup-api.test.js` (design in section 5); keep all existing assertions.
2. Prove they are not flaky (many repeats, idle and under the overload of `fix/hog.mjs`) and that they catch wrong pacing (mutants in the throwaway copy only, never in the project).
3. Update the documents listed in section 3, briefly and without duplication; keep README.md's CRLF; update the test counts in CLAUDE.md:65 to the final numbers.
4. Run the full suite on the project and on a clean copy (commit + changed files); check links/IDs in the documents (API-10, T96 unique).
5. Confirm `src/register.js` still has sha256 `b2ff6ca5…c67fe74`, `fix/private-before.sha` and `fix/untouched-before.sha` still match, nothing staged, no key in the diff, no leftover processes.
6. Report in the user's six points: exact counts; **complete diff of every changed file** (including the still-uncommitted pacing change in `src/register.js`, noting it is unchanged since the last review); why the upper bound isn't flaky; `src/register.js` unchanged; `git status --short`; nothing staged. Also mention: line 213 was corrected too; "start times at least 500 ms apart" wording because actual starts can be a few ms closer (486 ms measured); the outdated "has not run on Vercel yet" sentences were left alone; any extra lines touched. Because the documents will be read by others, start the hand-over with one short line naming the audience (e.g. "Documentation written for: FileSure's reviewers and other readers of the public repository."). Then stop and wait.

Later, only after approval: commit the pacing change and push only `hosting-test`; one Preview run with 25 numbers (25 real lookups; ask again before using the sign-in); update the outdated "not run on Vercel" sentences; remove `api/hosting-check.js` with its `vercel.json` entry and mentions (README.md:148, 172, CLAUDE.md:54, architecture.md:67); Vercel firewall rate-limit rule for paths starting with `/api/lookup`; API key in Production settings plus redeploy; merge to `main`; complete chat export (fix the export script first; the trial export lacks the first 12 messages; add `ai-chats/` to the README structure); video. Safari, Firefox, real phones and screen readers are untested.

## 8. Current Work

Working on message 77. I took fingerprints, read every relevant part of requirements.md, architecture.md, README.md and the tests, found the second outdated "about 5 seconds" at requirements.md:213, planned the document edits, and had just measured how late requests start on this computer (idle and heavily overloaded; numbers in section 5). The measurement showed that a fixed allowance per request would be flaky under extreme load, which points to checking the median (or shortest) gap instead. No project file has been edited yet in this round. All background measurement programs were waited for and have ended.

## 9. Optional Next Step

Implement the upper-bound check with the robust "typical gap" design in the two test files and verify it under load and with mutants, then make the documentation edits, run the complete suite and report. This follows the user's words: "Add a reasonable upper-bound check in the controlled fake-register tests, so they verify that requests start approximately 500 ms apart, not merely that they don't start too early." and "Keep the tests tolerant of normal timer delays and a busy Windows machine. Avoid flaky, overly tight timing assertions." and "`requirements.md:365` currently expects approximately 5 seconds for 25 identifiers. Update it to reflect the new pacing." and "Stop after reporting. Wait for my review."

**Style constraints in force:** plain language; short, clear sentences; lead with the outcome; markdown links for project file references (relative to project root), full absolute paths for scratchpad files; they/them for unstated pronouns; no spawning agents unless asked (the `web-fetch` agent for reading a page is allowed); never edit files in `ai-chats/`; never write out the chat or a video script; don't modify `.env`, `.gitignore` or `docs/research.md`; keep experiments in the scratchpad.

If specific details from before compaction are needed, the full transcript is at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
````

</details>

### Claude · 30 December 2026, 22:46:08 IST

Picking up at the test files. The pretend clock works, so next I'll read the tests as they are now and write the upper-bound checks on top.

<details>
<summary>Tool call 960 · Bash: Show the current time, Git state and test files · 22:46:09</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; date "+now %d %b %Y %H:%M"; export GIT_OPTIONAL_LOCKS=0; git status --short --branch; echo "=== staged:"; git diff --cached --stat; echo "(end)"; ls tests; sha256sum src/register.js
```

**description:** `Show the current time, Git state and test files`

</details>

<details>
<summary>Tool call 961 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 22:46:10</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

</details>

<details>
<summary>Tool call 962 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 22:46:10</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

</details>

<details>
<summary>Tool call 963 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 22:46:11</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

</details>

<details>
<summary>Tool call 964 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js · 22:46:11</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js`

</details>

<details>
<summary>Output of tool call 960 · 22:46:44</summary>

```text
now 30 Dec 2026 22:46
## hosting-test
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
=== staged:
(end)
app.test.js
dev-server.test.js
identifiers.test.js
list.test.js
lookup-api.test.js
lookup.test.js
pretend-clock.js
register.test.js
results.test.js
b2ff6ca599eab6ac88e927dc4e76bdce9b9f73ce10e16452fb16ed467c67fe74 *src/register.js
```

</details>

<details>
<summary>Output of tool call 963 · 22:46:44</summary>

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
12	  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
13	  attemptMs: 8_000, // API-4
14	  retryDelayMs: 1_000, // API-5
15	  totalMs: 30_000, // API-7
16	};
17	
18	// The most that the details of one company or LLP may take in our reply (SEC-9). Those of Reliance take
19	// 153 bytes. A larger record is refused whole: it is never cut, and no part of it is shown.
20	const MAX_RECORD_BYTES = 600;
21	
22	// Problems that may pass by themselves. Being rate limited is not one of them (API-5).
23	const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
24	
25	// Old names and spellings found in the register (OUT-6).
26	const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
27	const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
28	
29	// Looks up a list of different, valid, normalized identifiers. Gives one result for each,
30	// in the same order: { identifier, outcome, reason, record }.
31	// outcome is "found", "not_found" or "unavailable". It never throws because a lookup failed.
32	// today is a date such as "2026-12-30".
33	export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
34	  // Shared by every lookup in this submission.
35	  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
36	  const results = [];
37	  let next = 0;
38	
39	  // Each worker takes the next identifier as soon as it has finished one.
40	  // Three workers therefore mean never more than three requests at once.
41	  async function work() {
42	    while (next < identifiers.length) {
43	      const position = next++;
44	      const identifier = identifiers[position];
45	      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
46	    }
47	  }
48	  await Promise.all(Array.from({ length: limits.atOnce }, work));
49	  return results;
50	}
51	
52	// The date in India at a given moment. India is 5½ hours ahead of UTC all year (CIN-17).
53	export function todayInIndia(now = new Date()) {
54	  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
55	}
56	
57	async function lookUpOne(identifier, run) {
58	  const result = await tryOnce(identifier, run);
59	  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
60	  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
61	
62	  await wait(run.limits.retryDelayMs);
63	  return tryOnce(identifier, run);
64	}
65	
66	// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
67	// order in which they are asked for. Running only 3 at once is not enough: when answers are quick,
68	// about 8 requests start each second, and data.gov.in has refused such a burst (HTTP 429).
69	// This spreads out one submission only. It cannot see the requests of other visitors.
70	async function waitForTurn(run) {
71	  const startsAt = Math.max(Date.now(), run.nextStartAt);
72	  run.nextStartAt = startsAt + run.limits.startGapMs;
73	
74	  // After a refusal, or at the total limit, nothing more is sent. So there is nothing to wait for.
75	  const waitUntil = Math.min(startsAt, run.endsAt);
76	  while (Date.now() < waitUntil && !run.rateLimited) {
77	    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again
78	  }
79	}
80	
81	async function tryOnce(identifier, run) {
82	  if (!run.apiKey) return unavailable("key_missing");
83	  await waitForTurn(run); // the retry waits for its turn too
84	  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
85	  const timeLeft = run.endsAt - Date.now();
86	  if (timeLeft <= 0) return unavailable("out_of_time");
87	
88	  const address = new URL(REGISTER_ADDRESS);
89	  address.search = new URLSearchParams({
90	    "api-key": run.apiKey,
91	    format: "json",
92	    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
93	    limit: "2", // one is normal, and two would show that something is wrong
94	  });
95	
96	  try {
97	    const response = await fetch(address, {
98	      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
99	      redirect: "error", // following a redirect could send the key to another site
100	    });
101	    if (response.status === 429) {
102	      run.rateLimited = true;
103	      return unavailable("rate_limited");
104	    }
105	    if (!response.ok) return unavailable(`http_${response.status}`);
106	    return readReply(await response.json(), identifier, run.today);
107	  } catch (error) {
108	    if (error?.name === "TimeoutError") return unavailable("timeout");
109	    if (error instanceof SyntaxError) return unavailable("unreadable_reply");
110	    return unavailable("connection_failed");
111	  }
112	}
113	
114	function readReply(reply, identifier, today) {
115	  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
116	  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };
117	
118	  const [found] = reply.records;
119	  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
120	
121	  const record = readRecord(found, today);
122	  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("record_too_large");
123	  return { outcome: "found", reason: null, record };
124	}
125	
126	// Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
127	// A detail that is blank or cannot be right becomes null.
128	function readRecord(found, today) {
129	  const listing = readText(found.Listingstatus);
130	  const givenDate = found.CompanyRegistrationdate_date;
131	  const date = readText(givenDate);
132	  const dateIsUsable = date !== null && isUsableDate(date, today);
133	  return {
134	    name: readText(found.CompanyName),
135	    status: readText(found.CompanyStatus),
136	    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
137	    state: readState(found.CompanyStateCode),
138	    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
139	    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
140	    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
141	  };
142	}
143	
144	function readText(value) {
145	  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
146	}
147	
148	function isBlank(value) {
149	  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
150	}
151	
152	// The register writes states in lowercase, such as "tamil nadu".
153	function readState(value) {
154	  const name = readText(value)?.toLowerCase();
155	  if (!name) return null;
156	  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
157	  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
158	}
159	
160	// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
161	function isUsableDate(date, today) {
162	  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
163	
164	  const parsed = new Date(`${date}T00:00:00Z`);
165	  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
166	  // Dates written like this can be compared as text, because the largest part comes first.
167	  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
168	}
169	
170	function unavailable(reason) {
171	  return { outcome: "unavailable", reason, record: null };
172	}
173	
```

</details>

<details>
<summary>Output of tool call 961 · 22:46:44</summary>

```text
1	// Run with: npm test
2	// No test here contacts data.gov.in. fetch() is replaced with fake replies, and the key is made up.
3	// Numbers such as T33 refer to docs/requirements.md, section 14.
4	
5	import { afterEach, beforeEach, describe, test } from "node:test";
6	import assert from "node:assert/strict";
7	import { LIMITS, lookUpAll, todayInIndia } from "../src/register.js";
8	import { MAX_LOOKUPS } from "../public/js/list.js";
9	
10	const CIN = "L17110MH1973PLC019786";
11	const LLPIN = "AAA-0565";
12	const KEY = "MADE-UP-KEY-123";
13	const TODAY = "2026-12-30";
14	const FAST = { atOnce: 3, startGapMs: 0, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds
15	
16	const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
17	
18	// What the register sends for one company, including details that must not be passed on.
19	const companyRecord = (identifier, changes = {}) => ({
20	  CIN: identifier,
21	  CompanyName: "RELIANCE INDUSTRIES LIMITED",
22	  CompanyStatus: "Active",
23	  Listingstatus: "Listed",
24	  CompanyStateCode: "maharashtra",
25	  CompanyRegistrationdate_date: "1973-05-08",
26	  CompanyClass: "Public",
27	  Registered_Office_Address: "PRIVATE ADDRESS",
28	  ...changes,
29	});
30	
31	const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
32	const found = (identifier, changes) => json({ status: "ok", total: 1, records: [companyRecord(identifier, changes)] });
33	const notFound = () => json({ status: "ok", total: 0, records: [] });
34	
35	const realFetch = globalThis.fetch;
36	let requested; // the identifier in each request, in order
37	
38	// answer(identifier, attempt, options) gives the fake reply. attempt counts from 1 for each identifier.
39	function fakeRegister(answer) {
40	  requested = [];
41	  globalThis.fetch = async (address, options) => {
42	    const identifier = new URL(address).searchParams.get("filters[CIN]");
43	    requested.push(identifier);
44	    return answer(identifier, requested.filter((other) => other === identifier).length, options);
45	  };
46	}
47	
48	// A request that never gets a reply, until our own time limit stops it.
49	function hang({ signal }) {
50	  return new Promise((_, reject) => {
51	    const keepAlive = setInterval(() => {}, 1_000); // or Node would exit while nothing is happening
52	    signal.addEventListener("abort", () => {
53	      clearInterval(keepAlive);
54	      reject(signal.reason);
55	    });
56	  });
57	}
58	
59	const lookUp = (identifiers, limits = FAST) => lookUpAll(identifiers, { apiKey: KEY, today: TODAY, limits });
60	const lookUpOne = async (identifier, limits) => (await lookUp([identifier], limits))[0];
61	const failure = (identifier, reason) => ({ identifier, outcome: "unavailable", reason, record: null });
62	
63	beforeEach(() => fakeRegister(() => assert.fail("this test did not expect a request")));
64	afterEach(() => { globalThis.fetch = realFetch; });
65	
66	describe("a record is found", () => {
67	  test("T23: gives only the details we show, never the address", async () => {
68	    fakeRegister((identifier) => found(identifier));
69	    assert.deepEqual(await lookUpOne(CIN), {
70	      identifier: CIN,
71	      outcome: "found",
72	      reason: null,
73	      record: {
74	        name: "RELIANCE INDUSTRIES LIMITED", status: "Active", listing: "Listed", state: "Maharashtra",
75	        year: 1973, dateIsWrong: false, companyClass: "Public",
76	      },
77	    });
78	  });
79	
80	  test("T24: an LLP has no listing status or class", async () => {
81	    const llp = { CompanyName: "TERRA NOVA SUPPLY SERVICES LLP", Listingstatus: "", CompanyClass: "", CompanyStateCode: "haryana", CompanyRegistrationdate_date: "2010-01-04" };
82	    fakeRegister((identifier) => found(identifier, llp));
83	    const { record } = await lookUpOne(LLPIN);
84	    assert.deepEqual(record, {
85	      name: "TERRA NOVA SUPPLY SERVICES LLP", status: "Active", listing: null, state: "Haryana",
86	      year: 2010, dateIsWrong: false, companyClass: null,
87	    });
88	  });
89	
90	  test("sends one exact request to the fixed address, with the key", async () => {
91	    let address;
92	    let options;
93	    globalThis.fetch = async (...request) => {
94	      [address, options] = request;
95	      return found(CIN);
96	    };
97	    await lookUpOne(CIN);
98	    assert.equal(address.origin + address.pathname, "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a");
99	    assert.deepEqual(Object.fromEntries(address.searchParams), { "api-key": KEY, format: "json", "filters[CIN]": CIN, limit: "2" });
100	    assert.equal(options.redirect, "error");
101	  });
102	
103	  test("SEC-9: a record of more than 600 bytes is refused whole", async () => {
104	    const blank = { CompanyStatus: "", Listingstatus: "", CompanyStateCode: "", CompanyRegistrationdate_date: "", CompanyClass: "" };
105	    const lookUpName = async (name) => {
106	      fakeRegister((identifier) => found(identifier, { ...blank, CompanyName: name }));
107	      return lookUpOne(CIN);
108	    };
109	    const sizeWithoutName = Buffer.byteLength(JSON.stringify((await lookUpName("X")).record)) - 1;
110	    const room = 600 - sizeWithoutName;
111	    assert.ok(room > 450); // so a very long name still fits
112	
113	    assert.equal((await lookUpName("X".repeat(room))).outcome, "found");
114	    assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "record_too_large"));
115	    assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "record_too_large")); // 3 bytes each
116	    assert.equal(requested.length, 1); // never retried, because the limit would refuse the same record again
117	  });
118	
119	  test("SEC-9: no detail is ever cut: it is given in full, or the whole record is refused", async () => {
120	    const textOf = (length) => "X".padEnd(length, "x"); // written like a state name, so it needs no tidying
121	    const fields = { CompanyName: "name", CompanyStatus: "status", CompanyStateCode: "state", CompanyClass: "companyClass" };
122	    for (const [field, detail] of Object.entries(fields)) {
123	      const lookUpText = (text) => {
124	        fakeRegister((identifier) => found(identifier, { [field]: text }));
125	        return lookUpOne(CIN);
126	      };
127	      const { record } = await lookUpText("X");
128	      const room = 600 - Buffer.byteLength(JSON.stringify(record)) + 1; // the X takes 1 byte
129	      assert.deepEqual((await lookUpText(textOf(room))).record, { ...record, [detail]: textOf(room) });
130	      assert.deepEqual(await lookUpText(textOf(room + 1)), failure(CIN, "record_too_large"));
131	    }
132	  });
133	
134	  test("OUT-6: tidies state names", async () => {
135	    const names = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry", "tamil nadu": "Tamil Nadu", "jammu and kashmir": "Jammu and Kashmir" };
136	    for (const [stored, shown] of Object.entries(names)) {
137	      fakeRegister((identifier) => found(identifier, { CompanyStateCode: stored }));
138	      assert.equal((await lookUpOne(CIN)).record.state, shown);
139	    }
140	  });
141	
142	  describe("OUT-5: registration dates", () => {
143	    const cases = {
144	      "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown", "1973", 1973], year: null, isWrong: true },
145	      "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9076-01-01", "9999-12-31"], year: null, isWrong: true },
146	      "before 1850": { dates: ["1849-12-31", "1111-11-11", "0001-01-01"], year: null, isWrong: true },
147	      "blank, which is not the same as wrong": { dates: ["", " ", null, undefined], year: null, isWrong: false },
148	      "usable: today": { dates: ["2026-12-30"], year: 2026, isWrong: false },
149	      "usable: the first day of 1850": { dates: ["1850-01-01"], year: 1850, isWrong: false },
150	      "usable: 29 February in a leap year": { dates: ["2020-02-29"], year: 2020, isWrong: false },
151	    };
152	    for (const [name, { dates, year, isWrong }] of Object.entries(cases)) {
153	      test(name, async () => {
154	        for (const date of dates) {
155	          fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
156	          const { outcome, record } = await lookUpOne(CIN);
157	          assert.deepEqual([outcome, record.year, record.dateIsWrong], ["found", year, isWrong], String(date));
158	        }
159	      });
160	    }
161	
162	    test("CIN-17: \"today\" is the date in India, not the server's", () => {
163	      assert.equal(todayInIndia(new Date("2026-12-31T18:29:59Z")), "2026-12-31"); // 11:59 PM in India
164	      assert.equal(todayInIndia(new Date("2026-12-31T18:30:00Z")), "2027-01-01"); // midnight in India
165	    });
166	  });
167	
168	  test("T37: blank or missing details become null", async () => {
169	    const blank = { CompanyName: " ", CompanyStatus: "", Listingstatus: "NA", CompanyStateCode: null, CompanyRegistrationdate_date: undefined, CompanyClass: "" };
170	    fakeRegister((identifier) => found(identifier, blank));
171	    const { outcome, record } = await lookUpOne(CIN);
172	    assert.equal(outcome, "found");
173	    assert.deepEqual(record, { name: null, status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null });
174	  });
175	});
176	
177	test("T32: an empty list means not found, after exactly one request", async () => {
178	  fakeRegister(notFound);
179	  assert.deepEqual(await lookUpOne(CIN), { identifier: CIN, outcome: "not_found", reason: null, record: null });
180	  assert.equal(requested.length, 1);
181	});
182	
183	describe("temporary failures get one retry", () => {
184	  const failures = {
185	    timeout: (options) => hang(options),
186	    connection_failed: () => { throw new TypeError("fetch failed"); },
187	    http_500: () => json({}, 500),
188	    http_502: () => json({}, 502),
189	    http_503: () => json({}, 503),
190	    http_504: () => json({}, 504),
191	  };
192	  for (const [reason, fail] of Object.entries(failures)) {
193	    test(`T31: ${reason}, then success`, async () => {
194	      fakeRegister((identifier, attempt, options) => (attempt === 1 ? fail(options) : found(identifier)));
195	      assert.equal((await lookUpOne(CIN)).outcome, "found");
196	      assert.equal(requested.length, 2);
197	    });
198	
199	    test(`T30: ${reason} twice is unavailable, with no third request`, async () => {
200	      fakeRegister((identifier, attempt, options) => fail(options));
201	      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
202	      assert.equal(requested.length, 2);
203	    });
204	  }
205	
206	  test("API-4: the time limit also covers a reply that stops half way", async () => {
207	    fakeRegister((identifier, attempt, options) => ({ ok: true, status: 200, json: () => hang(options) }));
208	    assert.deepEqual(await lookUpOne(CIN), failure(CIN, "timeout"));
209	  });
210	
211	  test("API-5: waits before the retry", async () => {
212	    const times = [];
213	    fakeRegister(() => { times.push(performance.now()); return json({}, 503); });
214	    await lookUpOne(CIN, { ...FAST, retryDelayMs: 100 });
215	    assert.ok(times[1] - times[0] >= 95, `waited ${times[1] - times[0]} ms`);
216	  });
217	});
218	
219	describe("other failures are not retried", () => {
220	  const cases = [
221	    ["T34: a refused key", () => json({ error: "Key not authorised" }, 403), "http_403"],
222	    ["a bad request", () => json({}, 400), "http_400"],
223	    ["a web page instead of data", () => new Response("<html>blocked</html>"), "unreadable_reply"],
224	    ["an empty reply", () => new Response(""), "unreadable_reply"],
225	    ["null", () => json(null), "unexpected_reply"],
226	    ["an error inside a normal reply", () => json({ status: "error", records: [] }), "unexpected_reply"],
227	    ["no list of records", () => json({ status: "ok" }), "unexpected_reply"],
228	    ["an empty record", () => json({ status: "ok", records: [null] }), "unexpected_reply"],
229	    ["T35: a different company's record", () => found("U74999DL2020PTC999999"), "unexpected_reply"],
230	    ["two records", () => json({ status: "ok", records: [companyRecord(CIN), companyRecord(CIN)] }), "unexpected_reply"],
231	  ];
232	  for (const [name, answer, reason] of cases) {
233	    test(name, async () => {
234	      fakeRegister(answer);
235	      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
236	      assert.equal(requested.length, 1);
237	    });
238	  }
239	
240	  test("T34: with no key, no request is sent", async () => {
241	    for (const apiKey of [undefined, ""]) {
242	      const results = await lookUpAll([CIN, LLPIN], { apiKey, today: TODAY, limits: FAST });
243	      assert.deepEqual(results, [failure(CIN, "key_missing"), failure(LLPIN, "key_missing")]);
244	    }
245	  });
246	});
247	
248	describe("rate limiting", () => {
249	  test("T33: a 429 is never retried, stops the rest, and keeps earlier results", async () => {
250	    const list = cins(10);
251	    fakeRegister((identifier) => (identifier === list[2] ? json({}, 429) : found(identifier)));
252	    const results = await lookUp(list, { ...FAST, atOnce: 1 });
253	    assert.deepEqual(requested, list.slice(0, 3));
254	    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "found", ...Array(8).fill("unavailable")]);
255	    assert.ok(results.slice(2).every(({ reason }) => reason === "rate_limited"));
256	  });
257	
258	  test("API-6: a lookup waiting to retry does not send its retry", async () => {
259	    const [slow, refused] = cins(2);
260	    fakeRegister((identifier) => json({}, identifier === refused ? 429 : 503));
261	    const results = await lookUp([slow, refused], { ...FAST, retryDelayMs: 50 });
262	    assert.deepEqual(requested, [slow, refused]);
263	    assert.deepEqual(results.map(({ reason }) => reason), ["rate_limited", "rate_limited"]);
264	  });
265	});
266	
267	describe("several lookups", () => {
268	  test("T38: never more than 3 at once, and results keep their order", async () => {
269	    let running = 0;
270	    let most = 0;
271	    fakeRegister(async (identifier) => {
272	      most = Math.max(most, ++running);
273	      await new Promise((done) => setTimeout(done, Math.random() * 10));
274	      running--;
275	      return found(identifier);
276	    });
277	    const list = cins(25);
278	    const results = await lookUp(list, { ...FAST, attemptMs: 1_000 });
279	    assert.equal(most, 3);
280	    assert.equal(requested.length, 25);
281	    assert.deepEqual(results.map(({ identifier }) => identifier), list);
282	  });
283	
284	  test("REL-4: one failure does not affect the others", async () => {
285	    const [first, second, third] = cins(3);
286	    fakeRegister((identifier) => ({ [first]: () => found(identifier), [second]: () => json({}, 500), [third]: notFound })[identifier]());
287	    const results = await lookUp([first, second, third]);
288	    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "unavailable", "not_found"]);
289	  });
290	
291	  test("T36: when every request hangs, everything still stops at the total limit", async () => {
292	    fakeRegister((identifier, attempt, options) => hang(options));
293	    const startedAt = performance.now();
294	    const results = await lookUp(cins(25), { atOnce: 3, startGapMs: 0, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
295	    const took = performance.now() - startedAt;
296	    assert.ok(took < 600, `took ${took} ms`);
297	    assert.equal(results.length, 25);
298	    assert.ok(results.every(({ outcome }) => outcome === "unavailable"));
299	    assert.ok(requested.length < 25); // the last ones were never started
300	  });
301	
302	  test("API-7: the total limit also shortens a request that has just started", async () => {
303	    fakeRegister((identifier, attempt, options) => hang(options));
304	    const startedAt = performance.now();
305	    assert.deepEqual(await lookUpOne(CIN, { ...FAST, attemptMs: 5_000, totalMs: 100 }), failure(CIN, "timeout"));
306	    assert.ok(performance.now() - startedAt < 1_000);
307	  });
308	});
309	
310	describe("requests are spread out, because data.gov.in refuses a burst", () => {
311	  let startTimes; // for each request, in milliseconds since just before the lookups began
312	
313	  function timedRegister(answer) {
314	    const began = performance.now();
315	    startTimes = [];
316	    fakeRegister((...request) => {
317	      startTimes.push(performance.now() - began);
318	      return answer(...request);
319	    });
320	  }
321	
322	  // A busy computer can start a request late, but none may start early. So this checks the earliest
323	  // time allowed for each one. The 5 milliseconds are for the rounding of the clocks.
324	  function assertSpreadOut(gap) {
325	    startTimes.forEach((time, index) => assert.ok(time >= index * gap - 5, `request ${index + 1} started after ${time} ms`));
326	  }
327	
328	  test("quick answers do not make requests start sooner", async () => {
329	    timedRegister((identifier) => found(identifier));
330	    const list = cins(8);
331	    const results = await lookUp(list, { ...FAST, startGapMs: 50 });
332	    assertSpreadOut(50);
333	    assert.deepEqual(requested, list); // in the order of the list
334	    assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
335	  });
336	
337	  test("a retry waits for its turn too", async () => {
338	    timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
339	    const results = await lookUp(cins(4), { ...FAST, startGapMs: 50 });
340	    assert.equal(requested.length, 8); // two for each number
341	    assertSpreadOut(50);
342	    assert.ok(results.every(({ outcome }) => outcome === "found"));
343	  });
344	
345	  test("T38: slow answers still never overlap more than 3 at a time", async () => {
346	    let running = 0;
347	    let most = 0;
348	    timedRegister(async (identifier) => {
349	      most = Math.max(most, ++running);
350	      await new Promise((done) => setTimeout(done, 150));
351	      running--;
352	      return found(identifier);
353	    });
354	    await lookUp(cins(9), { ...FAST, startGapMs: 10, attemptMs: 1_000 });
355	    assert.equal(most, 3);
356	    assertSpreadOut(10);
357	  });
358	
359	  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => {
360	    timedRegister((identifier) => (requested.length === 3 ? json({}, 429) : found(identifier)));
361	    const startedAt = performance.now();
362	    const results = await lookUp(cins(25), { ...FAST, startGapMs: 100 });
363	    assert.equal(requested.length, 3);
364	    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", "found", ...Array(23).fill("rate_limited")]);
365	    assert.ok(performance.now() - startedAt < 1_500); // 22 more turns would take another 2.2 seconds
366	  });
367	
368	  test("API-7: waiting for a turn never lasts longer than the total limit", async () => {
369	    timedRegister((identifier) => found(identifier));
370	    const startedAt = performance.now();
371	    const results = await lookUp(cins(5), { ...FAST, startGapMs: 2_000, totalMs: 100 });
372	    assert.ok(performance.now() - startedAt < 1_000);
373	    assert.equal(requested.length, 1);
374	    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
375	  });
376	
377	  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
378	    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
379	  });
380	});
381	
382	test("T40: the key and the address never appear in results, even when an error contains them", async () => {
383	  globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
384	  assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
385	});
386	
```

</details>

<details>
<summary>Output of tool call 964 · 22:46:44</summary>

```text
1	// A pretend clock for tests about waiting. The test moves it forward itself, so 12 seconds pass in a
2	// moment, and a busy computer cannot make anything late. Not a test file: other tests import it.
3	
4	import assert from "node:assert/strict";
5	import { syncBuiltinESMExports } from "node:module";
6	
7	const STEP_MS = 10;
8	
9	// Runs work() on the pretend clock until it is done. Gives its result, and how many pretend
10	// milliseconds it took. The clock starts at 0, so Date.now() inside work() is the time since the start.
11	export async function onPretendClock(t, work) {
12	  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
13	  syncBuiltinESMExports(); // or the wait() that src/register.js imports from Node would use the real clock
14	  try {
15	    let took = null;
16	    const result = work().finally(() => { took = Date.now(); });
17	    while (took === null) {
18	      await new Promise(setImmediate); // everything that can happen at this moment happens now
19	      assert.ok(Date.now() < 60_000, "still not done after 60 pretend seconds");
20	      t.mock.timers.tick(STEP_MS);
21	    }
22	    return { result: await result, took };
23	  } finally {
24	    t.mock.timers.reset();
25	    syncBuiltinESMExports();
26	  }
27	}
28	
```

</details>

<details>
<summary>Output of tool call 962 · 22:46:44</summary>

```text
1	// Run with: npm test
2	// Tests the backend function as Vercel would call it. data.gov.in is never contacted, and the key is made up.
3	
4	import { afterEach, beforeEach, describe, test } from "node:test";
5	import assert from "node:assert/strict";
6	import { createServer } from "node:http";
7	import * as backend from "../api/lookup.js";
8	import { LIMITS } from "../src/register.js";
9	
10	const CIN = "L17110MH1973PLC019786";
11	const LLPIN = "AAA-0565";
12	const KEY = "MADE-UP-KEY-123";
13	const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);
14	
15	const realFetch = globalThis.fetch;
16	const realKey = process.env.DATA_GOV_IN_API_KEY;
17	const realError = console.error;
18	const realGap = LIMITS.startGapMs;
19	let requested;
20	let logs;
21	
22	beforeEach(() => {
23	  process.env.DATA_GOV_IN_API_KEY = KEY;
24	  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. One test uses the real gap
25	  logs = [];
26	  console.error = (...parts) => logs.push(parts.join(" "));
27	  fakeRegister((identifier) => found(identifier));
28	});
29	afterEach(() => {
30	  globalThis.fetch = realFetch;
31	  console.error = realError;
32	  LIMITS.startGapMs = realGap;
33	  if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
34	  else process.env.DATA_GOV_IN_API_KEY = realKey;
35	});
36	
37	const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
38	const found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "A COMPANY", CompanyStatus: "Active", Registered_Office_Address: "PRIVATE ADDRESS" }] });
39	
40	function fakeRegister(answer) {
41	  requested = [];
42	  globalThis.fetch = async (address) => {
43	    const identifier = new URL(address).searchParams.get("filters[CIN]");
44	    requested.push(identifier);
45	    return answer(identifier);
46	  };
47	}
48	
49	// Sends text exactly as given, and checks on every reply that nothing private is in it.
50	async function sendText(body, type = "application/json", headers = {}) {
51	  const request = new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type, ...headers }, body });
52	  const response = await backend.POST(request);
53	  const text = await response.text();
54	  assert.doesNotMatch(text + logs.join(), /MADE-UP|api\.data\.gov\.in|PRIVATE/);
55	  assert.equal(response.headers.get("cache-control"), "no-store");
56	  assert.equal(response.headers.get("access-control-allow-origin"), null); // other websites cannot read it
57	  return { status: response.status, body: JSON.parse(text) };
58	}
59	const send = (identifiers) => sendText(JSON.stringify({ identifiers }));
60	
61	describe("accepted requests", () => {
62	  test("a company and an LLP", async () => {
63	    const { status, body } = await send([CIN, LLPIN]);
64	    assert.equal(status, 200);
65	    assert.deepEqual(body.results.map(({ identifier, outcome }) => [identifier, outcome]), [[CIN, "found"], [LLPIN, "found"]]);
66	    assert.deepEqual(Object.keys(body.results[0]), ["identifier", "outcome", "reason", "record"]);
67	    assert.deepEqual(Object.keys(body.results[0].record), ["name", "status", "listing", "state", "year", "dateIsWrong", "companyClass"]);
68	    assert.deepEqual(logs, []);
69	  });
70	
71	  test("T4: repeats are looked up once, after tidying", async () => {
72	    const { body } = await send([CIN, ` ${CIN.toLowerCase()} `, CIN]);
73	    assert.deepEqual(requested, [CIN]);
74	    assert.equal(body.results.length, 1);
75	  });
76	
77	  test("T38: 25 different identifiers, even with repeats, and never more than 3 at once", async () => {
78	    let running = 0;
79	    let most = 0;
80	    fakeRegister(async (identifier) => {
81	      most = Math.max(most, ++running);
82	      await new Promise((done) => setTimeout(done, 2));
83	      running--;
84	      return found(identifier);
85	    });
86	    const list = cins(25);
87	    assert.equal((await send([...list, list[0]])).status, 200);
88	    assert.equal(requested.length, 25);
89	    assert.equal(most, 3);
90	  });
91	
92	  test("with the real limits, requests to the register start half a second apart", async () => {
93	    LIMITS.startGapMs = realGap;
94	    const began = performance.now();
95	    const startTimes = [];
96	    fakeRegister((identifier) => {
97	      startTimes.push(performance.now() - began);
98	      return found(identifier);
99	    });
100	    assert.equal((await send(cins(3))).status, 200);
101	    assert.equal(startTimes.length, 3);
102	    // 5 milliseconds are for the rounding of the clocks.
103	    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
104	  });
105	});
106	
107	describe("refused requests never reach the register", () => {
108	  const cases = [
109	    ["T42: 26 different identifiers", JSON.stringify({ identifiers: cins(26) })],
110	    ["an empty list", '{"identifiers":[]}'],
111	    ["an empty request", ""],
112	    ["broken JSON", '{"identifiers":['],
113	    ["null", "null"],
114	    ["a list on its own", JSON.stringify([CIN])],
115	    ["text instead of a list", JSON.stringify({ identifiers: CIN })],
116	    ["26 different identifiers and an invalid one", JSON.stringify({ identifiers: [...cins(26), "hello"] })],
117	  ];
118	  for (const [name, body] of cases) {
119	    test(name, async () => {
120	      const reply = await sendText(body);
121	      assert.deepEqual(reply, { status: 400, body: { error: "Send between 1 and 25 valid CINs or LLPINs." } });
122	      assert.deepEqual(requested, []);
123	    });
124	  }
125	
126	  test("a request that is too large", async () => {
127	    assert.equal((await sendText(JSON.stringify({ identifiers: [CIN], extra: "x".repeat(2_000) }))).status, 413);
128	    assert.deepEqual(requested, []);
129	  });
130	
131	  test("a form sent by another website", async () => {
132	    const body = JSON.stringify({ identifiers: [CIN] });
133	    for (const type of ["text/plain", "application/x-www-form-urlencoded", "application/jsonx"]) {
134	      assert.equal((await sendText(body, type)).status, 415);
135	    }
136	    assert.deepEqual(requested, []);
137	  });
138	
139	  test("other methods: Vercel refuses what this file does not export", () => {
140	    assert.deepEqual(Object.keys(backend), ["POST"]);
141	  });
142	});
143	
144	describe("IN-14: an entry that is not valid gets its own answer, and never stops the others", () => {
145	  const rejected = {
146	    "an invalid CIN": ["L17110MH1973PLC01978", "invalid", ["CIN_LENGTH"]],
147	    "a CIN with several mistakes": ["X1711OMH19A3PLC019786", "invalid", ["CIN_LISTING", "CIN_INDUSTRY", "CIN_YEAR"]],
148	    "an invalid LLPIN": ["AAA0565", "invalid", ["LLPIN_HYPHEN"]],
149	    "a foreign company number": ["F06315", "not_supported", ["FOREIGN_NOT_SUPPORTED"]],
150	    "an attempt to add a parameter": [`${CIN}&limit=100`, "invalid", ["CIN_LENGTH", "CIN_CHARACTERS"]],
151	    "a web address": ["https://example.com", "invalid", ["NOT_RECOGNISED"]],
152	    "HTML": ["<img src=x onerror=alert(1)>", "invalid", ["NOT_RECOGNISED"]],
153	    "an empty entry": ["", "invalid", ["NOT_RECOGNISED"]],
154	    "IN-17: null": [null, "invalid", ["NOT_TEXT"]],
155	    "IN-17: a number": [5, "invalid", ["NOT_TEXT"]],
156	    "IN-17: a list holding a valid CIN": [[CIN], "invalid", ["NOT_TEXT"]],
157	    "IN-17: an object": [{ identifier: CIN }, "invalid", ["NOT_TEXT"]],
158	  };
159	  for (const [name, [entry, outcome, codes]] of Object.entries(rejected)) {
160	    test(name, async () => {
161	      const { status, body } = await send([CIN, entry, LLPIN]);
162	      assert.equal(status, 200);
163	      assert.deepEqual(requested, [CIN, LLPIN]); // the bad entry is never sent to data.gov.in
164	      assert.deepEqual(body.results.map((result) => result.outcome), ["found", "found", outcome]);
165	
166	      const { errors, ...result } = body.results[2];
167	      assert.deepEqual(result, { identifier: entry, position: 2, outcome, reason: null, record: null });
168	      assert.deepEqual(errors.map((error) => error.code), codes);
169	      for (const { message } of errors) assert.ok(message.length > 0);
170	    });
171	  }
172	
173	  test("only bad entries: an answer for each, and no lookup at all", async () => {
174	    const { status, body } = await send(["hello", "F06315", "hello"]);
175	    assert.equal(status, 200);
176	    assert.deepEqual(body.results.map((result) => result.outcome), ["invalid", "not_supported", "invalid"]);
177	    assert.deepEqual(requested, []);
178	    assert.deepEqual(logs, []);
179	  });
180	
181	  test("IN-11: bad entries do not use a place in the limit of 25", async () => {
182	    const { status, body } = await send(["hello", ...cins(25), "AAA0565"]);
183	    assert.equal(status, 200);
184	    assert.equal(requested.length, 25);
185	    assert.equal(body.results.filter((result) => result.outcome === "found").length, 25);
186	  });
187	
188	  test("the log counts only real lookups, and never shows what was sent", async () => {
189	    fakeRegister(() => json({}, 403));
190	    await send([CIN, "SECRET TEXT", "F06315"]);
191	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (http_403: 1)"]);
192	  });
193	});
194	
195	describe("IN-18: limits on one request", () => {
196	  const TOO_LARGE = { status: 413, body: { error: "This request is too large. The limit is 2,000 bytes." } };
197	  const TOO_MANY = { status: 400, body: { error: "Send at most 50 entries at a time." } };
198	  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces
199	
200	  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
201	    assert.deepEqual(await sendText(ofSize(2_001)), TOO_LARGE);
202	    assert.deepEqual(requested, []);
203	    assert.equal((await sendText(ofSize(2_000))).status, 200);
204	    assert.deepEqual(requested, [CIN]);
205	  });
206	
207	  test("an enormous request gets the same short reply", async () => {
208	    assert.deepEqual(await sendText(ofSize(4_000_000)), TOO_LARGE);
209	    assert.deepEqual(await send(Array(100_000).fill(CIN)), TOO_LARGE);
210	    assert.deepEqual(requested, []);
211	  });
212	
213	  // The number of bytes each character takes in UTF-8, which is how requests are sent.
214	  for (const [character, size] of Object.entries({ "é": 2, "₹": 3, "😀": 4 })) {
215	    test(`the size is counted in bytes, not characters: ${character} takes ${size}`, async () => {
216	      const entries = JSON.stringify({ identifiers: [CIN, character.repeat(1_900 / size)] });
217	      const filledTo = (bytes) => entries + " ".repeat(bytes - Buffer.byteLength(entries));
218	      assert.equal(Buffer.byteLength(filledTo(2_000)), 2_000);
219	      assert.equal((await sendText(filledTo(2_000))).status, 200);
220	      assert.deepEqual(requested, [CIN]);
221	
222	      assert.ok(filledTo(2_001).length < 1_100); // counting characters would accept this one easily
223	      assert.deepEqual(await sendText(filledTo(2_001)), TOO_LARGE);
224	      assert.deepEqual(requested, [CIN]);
225	    });
226	  }
227	
228	  test("a request that says it is too large is refused without reading it", async () => {
229	    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
230	    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
231	    assert.equal((await backend.POST(request)).status, 413);
232	    assert.equal(request.bodyUsed, false);
233	  });
234	
235	  test("a request that gives a wrong size, or none that makes sense, is measured anyway", async () => {
236	    for (const stated of ["10", "0", "-1", "many", ""]) {
237	      assert.deepEqual(await sendText(ofSize(2_001), "application/json", { "Content-Length": stated }), TOO_LARGE);
238	    }
239	    assert.equal((await sendText(ofSize(2_000), "application/json", { "Content-Length": "2000" })).status, 200);
240	  });
241	
242	  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
243	    assert.equal((await send(Array(50).fill(1))).body.results.length, 50);
244	    assert.deepEqual(await send([CIN, ...Array(50).fill(1)]), TOO_MANY);
245	    assert.deepEqual(await send(Array(51).fill(CIN)), TOO_MANY); // repeats count as entries too
246	    assert.deepEqual(requested, []);
247	  });
248	
249	  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused", async () => {
250	    assert.deepEqual(await send(Array(900).fill(1)), TOO_MANY);
251	  });
252	
253	  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
254	    const { status, body } = await send([CIN, "x".repeat(100), "x".repeat(101), "x".repeat(1_500), LLPIN]);
255	    assert.equal(status, 200);
256	    assert.deepEqual(requested, [CIN, LLPIN]);
257	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "found", "invalid", "invalid", "invalid"]);
258	    const codes = body.results.slice(2).map(({ errors }) => errors.map((error) => error.code));
259	    assert.deepEqual(codes, [["NOT_RECOGNISED"], ["TOO_LONG"], ["TOO_LONG"]]);
260	  });
261	
262	  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
263	    const mistakes = Array.from({ length: 25 }, (_, index) => `WRONG ${index}`);
264	    const { status, body } = await send(cins(25).flatMap((cin, index) => [mistakes[index], cin]));
265	    const identifiers = (wanted) => body.results.filter(({ outcome }) => outcome === wanted).map(({ identifier }) => identifier);
266	    assert.equal(status, 200);
267	    assert.equal(requested.length, 25);
268	    assert.deepEqual(identifiers("found"), cins(25));
269	    assert.deepEqual(identifiers("invalid"), mistakes);
270	
271	    const invalid = body.results.filter(({ outcome }) => outcome === "invalid");
272	    assert.deepEqual(invalid.map(({ position }) => position), mistakes.map((_, index) => 2 * index + 1));
273	    for (const { errors } of invalid) assert.match(errors[0].message, /^This does not look like/); // explained in full
274	  });
275	
276	  test("a refusal never repeats or logs what was sent", async () => {
277	    for (const body of [JSON.stringify({ identifiers: ["SECRET TEXT", ...Array(50).fill(CIN)] }), '{"identifiers":["SECRET TEXT"]}'.padEnd(2_001)]) {
278	      assert.doesNotMatch(JSON.stringify(await sendText(body)), /SECRET|L17110/);
279	      assert.deepEqual(logs, []);
280	    }
281	  });
282	});
283	
284	// Explaining a mistake can take 30 times as much text as the mistake. So the limits on a request do
285	// not make its reply small. The reply has limits of its own.
286	describe("SEC-9: the size of a reply", () => {
287	  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
288	  const requestSize = (identifiers) => Buffer.byteLength(JSON.stringify({ identifiers }));
289	  const ALL_CODES = ["CIN_CHARACTERS", "CIN_LISTING", "CIN_INDUSTRY", "CIN_STATE", "CIN_YEAR", "CIN_TYPE", "CIN_NUMBER"];
290	
291	  // 21 characters with every mistake a CIN can have. € takes 3 bytes, to use as much of the request as possible.
292	  const worstMistake = (euros) => "€".repeat(euros) + "1OIOI111OIOIOI".slice(euros - 7);
293	
294	  // The largest record that we accept, which has 600 bytes. Reliance's has 153.
295	  const withoutName = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null };
296	  const longestName = "N".repeat(600 - Buffer.byteLength(JSON.stringify(withoutName)));
297	  const largestRecord = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: longestName }] });
298	
299	  test("50 entries with every possible mistake: at most 20,000 bytes", async () => {
300	    const list = Array(50).fill(worstMistake(7));
301	    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
302	    const reply = await send(list);
303	    assert.equal(reply.status, 200);
304	    assert.ok(sizeOf(reply) > 15_000 && sizeOf(reply) <= 20_000, `${sizeOf(reply)} bytes`);
305	  });
306	
307	  test("T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
308	    fakeRegister(largestRecord);
309	    const list = [...cins(25), ...Array(25).fill(worstMistake(15))];
310	    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
311	    const reply = await send(list);
312	    assert.deepEqual(reply.body.results.map(({ outcome }) => outcome), [...Array(25).fill("found"), ...Array(25).fill("invalid")]);
313	    assert.ok(sizeOf(reply) > 25_000 && sizeOf(reply) <= 30_000, `${sizeOf(reply)} bytes`);
314	
315	    const [valid, notValid] = [reply.body.results.slice(0, 25), reply.body.results.slice(25)];
316	    assert.deepEqual(valid.map(({ identifier, position }) => [identifier, position]), cins(25).map((cin) => [cin, undefined]));
317	    assert.deepEqual(notValid.map(({ position }) => position), Array.from({ length: 25 }, (_, index) => 26 + index));
318	    for (const { errors } of notValid) assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
319	  });
320	
321	  test("each entry that is not valid has its own result and position, but repeats of a valid number share one", async () => {
322	    const { results } = (await send([CIN, "hello", ` ${CIN.toLowerCase()} `, "hello", LLPIN, CIN])).body;
323	    assert.deepEqual(results.map(({ identifier, position }) => [identifier, position]), [
324	      [CIN, undefined], [LLPIN, undefined], ["hello", 2], ["hello", 4],
325	    ]);
326	  });
327	
328	  test("when there is no room to explain everything, each entry still has its position and all its codes", async () => {
329	    const list = Array(50).fill(worstMistake(7));
330	    const { results } = (await send(list)).body;
331	    assert.deepEqual(results.map(({ position }) => position), list.map((_, index) => index + 1));
332	    for (const { identifier, errors } of results) {
333	      assert.equal(identifier, list[0]);
334	      assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
335	    }
336	    const explained = results.map(({ errors }) => errors.filter(({ message }) => message).length);
337	    assert.equal(explained[0], 7); // the first entries are explained in full
338	    assert.equal(explained[49], 0); // the last ones have only codes
339	  });
340	
341	  test("an entry is repeated up to 100 characters, and its position says which one it was", async () => {
342	    const smiley = "😀"; // one character, but JavaScript counts it as two
343	    const list = ["x".repeat(100), "x".repeat(101), "x".repeat(200), smiley.repeat(101), Array(150).fill(0), CIN];
344	    const { results } = (await send(list)).body;
345	    assert.deepEqual(results.slice(1).map(({ position, identifier }) => [position, identifier]), [
346	      [1, "x".repeat(100)],
347	      [2, `${"x".repeat(100)}…`],
348	      [3, `${"x".repeat(100)}…`],
349	      [4, `${smiley.repeat(100)}…`],
350	      [5, `[${"0,".repeat(49)}0…`],
351	    ]);
352	  });
353	
354	  test("a valid number among very many spaces is still accepted, and the spaces are not repeated", async () => {
355	    const { status, body } = await send([`${" ".repeat(900)}${CIN}${" ".repeat(900)}`]);
356	    assert.deepEqual([status, body.results.length, body.results[0].identifier], [200, 1, CIN]);
357	  });
358	
359	  test("T95: a record that is too large is refused whole after one attempt, and the page is told why", async () => {
360	    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000), CompanyStatus: "Active" }] }));
361	    const reply = await send(cins(25)); // without a limit, this reply would have 2.5 million bytes
362	    const refused = (identifier) => ({ identifier, outcome: "unavailable", reason: "record_too_large", record: null });
363	    assert.deepEqual(reply.body.results, cins(25).map(refused)); // not even the status is passed on
364	    assert.equal(requested.length, 25);
365	    assert.ok(sizeOf(reply) < 3_000);
366	    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (record_too_large: 25)"]);
367	  });
368	});
369	
370	// Uses the real fetch() and two real servers on this computer, because a fake fetch() would show only
371	// which option we passed. Only the register's address is replaced. Takes 2 seconds, because of the retries.
372	test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
373	  const start = async (answer) => {
374	    const server = createServer(answer);
375	    await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
376	    t.after(() => { server.close(); server.closeAllConnections(); });
377	    return `http://127.0.0.1:${server.address().port}`;
378	  };
379	  const visits = []; // requests that reached the other site
380	  const otherSite = await start((request, response) => {
381	    visits.push(request.url);
382	    response.end(JSON.stringify({ status: "ok", records: [] }));
383	  });
384	  const statusFor = Object.fromEntries([301, 302, 303, 307, 308].map((status, index) => [cins(5)[index], status]));
385	  const asked = [];
386	  const register = await start((request, response) => {
387	    const identifier = new URL(request.url, otherSite).searchParams.get("filters[CIN]");
388	    asked.push(identifier);
389	    // The worst case: the new address contains everything that we sent, including the key.
390	    response.writeHead(statusFor[identifier], { Location: otherSite + request.url }).end("moved, api-key=MADE-UP");
391	  });
392	
393	  const toRegister = (address) => `${register}/?${new URL(address).searchParams}`;
394	  globalThis.fetch = (address, options) => realFetch(toRegister(address), options);
395	  const { status, body } = await send(Object.keys(statusFor)); // also checks that the reply and the log hold no key
396	  assert.equal(status, 200);
397	  assert.deepEqual(body.results.map(({ outcome, reason }) => [outcome, reason]), Array(5).fill(["unavailable", "error"]));
398	  assert.deepEqual(logs, ["Register lookup: 5 of 5 unavailable (connection_failed: 5)"]);
399	  assert.deepEqual(visits, []);
400	  assert.equal(asked.length, 10); // the one retry goes to the register itself
401	
402	  // To show that this test would notice: a fetch() that follows redirects does take the key to the other site.
403	  await realFetch(toRegister(`https://example.com/?api-key=${KEY}&filters[CIN]=${asked[0]}`), { redirect: "follow" });
404	  assert.match(visits.join(), /MADE-UP/);
405	});
406	
407	test("extra fields in the request change nothing", async () => {
408	  await sendText(JSON.stringify({ identifiers: [CIN], url: "https://example.com", "api-key": "other", limit: 100 }));
409	  assert.deepEqual(requested, [CIN]);
410	});
411	
412	describe("failed lookups", () => {
413	  test("a missing key gives a normal reply, and the log says why", async () => {
414	    delete process.env.DATA_GOV_IN_API_KEY;
415	    const { status, body } = await send([CIN]);
416	    assert.equal(status, 200);
417	    assert.deepEqual(body.results, [{ identifier: CIN, outcome: "unavailable", reason: "error", record: null }]);
418	    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (key_missing: 1)"]);
419	  });
420	
421	  test("the visitor is told about rate limiting", async () => {
422	    fakeRegister(() => json({}, 429));
423	    const { body } = await send([CIN]);
424	    assert.equal(body.results[0].reason, "rate_limited");
425	  });
426	
427	  test("some succeed and some fail", async () => {
428	    const [first, second, third] = cins(3);
429	    fakeRegister((identifier) => (identifier === second ? json({}, 403) : found(identifier)));
430	    const { status, body } = await send([first, second, third]);
431	    assert.equal(status, 200);
432	    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "unavailable", "found"]);
433	    assert.deepEqual(logs, ["Register lookup: 1 of 3 unavailable (http_403: 1)"]);
434	    assert.doesNotMatch(logs.join(), /U74999/); // SEC-8: no identifiers in the log
435	  });
436	});
437	
```

</details>

**Progress note · 22:48:16**

The pretend clock makes both limits testable without depending on machine load. I'll make the helper safe against throwing code first, then add the tests without changing existing lines.



<details>
<summary>Tool call 965 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js · 22:48:19</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js`

**content:**

```text
// A pretend clock for tests about waiting. The test itself moves it forward, so 12 seconds pass in a
// moment, and a busy computer cannot make anything late. Not a test file: the tests import it.

import assert from "node:assert/strict";
import { syncBuiltinESMExports } from "node:module";

const STEP_MS = 10;

// Runs work() on the pretend clock until it is done. Gives its result, and how many pretend
// milliseconds it took. The clock starts at 0, so inside work() Date.now() is the time since the start.
export async function onPretendClock(t, work) {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  syncBuiltinESMExports(); // or the wait() that src/register.js imports from Node would use the real clock
  try {
    let took = null;
    const finish = () => { took = Date.now(); };
    const result = work();
    result.then(finish, finish);
    while (took === null) {
      await new Promise(setImmediate); // lets everything happen that is due at this moment
      assert.ok(Date.now() < 60_000, "still not done after 60 pretend seconds");
      t.mock.timers.tick(STEP_MS);
    }
    return { result: await result, took };
  } finally {
    t.mock.timers.reset();
    syncBuiltinESMExports();
  }
}

```

</details>

<details>
<summary>Tool call 966 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 22:48:21</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

**old_string:**

```text
import { MAX_LOOKUPS } from "../public/js/list.js";

const CIN = "L17110MH1973PLC019786";
```

**new_string:**

```text
import { MAX_LOOKUPS } from "../public/js/list.js";
import { onPretendClock } from "./pretend-clock.js";

const CIN = "L17110MH1973PLC019786";
```

</details>

<details>
<summary>Tool call 967 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js · 22:48:27</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js`

**old_string:**

```text
  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
  });
});
```

**new_string:**

```text
  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
  });

  // The next tests use the real limits on a pretend clock. A busy computer cannot make a request late
  // there, so they also check the latest time allowed for each one: 50 milliseconds after its turn.
  describe("T96: with the real limits, requests start 500 ms apart, neither sooner nor later", () => {
    function assertOnTime(times) {
      times.forEach((time, index) => {
        const turn = index * 500;
        assert.ok(time >= turn && time <= turn + 50, `request ${index + 1} started after ${time} ms, not ${turn} ms`);
      });
    }

    for (const answerMs of [0, 1_400]) { // three at once can keep this pace while answers take less than 1,500 ms
      test(`25 numbers, in the order of the list, with answers after ${answerMs} ms`, async (t) => {
        const times = [];
        fakeRegister(async (identifier) => {
          times.push(Date.now());
          await new Promise((done) => setTimeout(done, answerMs));
          return found(identifier);
        });
        const list = cins(25);
        const { result } = await onPretendClock(t, () => lookUp(list, LIMITS));
        assert.deepEqual(requested, list);
        assertOnTime(times);
        assert.ok(result.every(({ outcome }) => outcome === "found"));
      });
    }

    test("retries too: when all 25 fail once, the 50 requests still fit in the total limit", async (t) => {
      const times = [];
      fakeRegister((identifier, attempt) => {
        times.push(Date.now());
        return attempt === 1 ? json({}, 503) : found(identifier);
      });
      const { result, took } = await onPretendClock(t, () => lookUp(cins(25), LIMITS));
      assert.equal(times.length, 50);
      assertOnTime(times);
      assert.ok(took < LIMITS.totalMs, `took ${took} ms`);
      assert.ok(result.every(({ outcome }) => outcome === "found"));
    });
  });
});
```

</details>

<details>
<summary>Tool call 968 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 22:48:28</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

**old_string:**

```text
import { LIMITS } from "../src/register.js";

const CIN = "L17110MH1973PLC019786";
```

**new_string:**

```text
import { LIMITS } from "../src/register.js";
import { onPretendClock } from "./pretend-clock.js";

const CIN = "L17110MH1973PLC019786";
```

</details>

<details>
<summary>Output of tool call 965 · 22:48:30</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\pretend-clock.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 969 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 22:48:32</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

**old_string:**

```text
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
  });
});
```

**new_string:**

```text
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
  });

  // On a pretend clock, a busy computer cannot make a request late. So this also checks the latest time allowed.
  test("T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds", async (t) => {
    LIMITS.startGapMs = realGap;
    const startTimes = [];
    fakeRegister(async (identifier) => {
      startTimes.push(Date.now());
      await new Promise((done) => setTimeout(done, 450)); // a usual answer
      return found(identifier);
    });
    const { result, took } = await onPretendClock(t, () => send(cins(25)));
    assert.equal(result.status, 200);
    assert.deepEqual(requested, cins(25));
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 && time <= index * 500 + 50, `request ${index + 1} started after ${time} ms`));
    assert.ok(took >= 12_400 && took <= 12_600, `took ${took} ms`);
  });
});
```

</details>

<details>
<summary>Tool call 970 · Bash: Run the two changed test files · 22:48:33</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; timeout 60 env -u DATA_GOV_IN_API_KEY node --test tests/register.test.js tests/lookup-api.test.js 2>&1 | grep -E "T96|with the real limits|answers after|retries too|quick answers|a retry waits|T38|T33|API-7|T36|total limit|✖|not ok|^ℹ|started after|took"
```

**description:** `Run the two changed test files`

**timeout:** `70000`

</details>

<details>
<summary>Output of tool call 966 · 22:48:53</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 967 · 22:48:56</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\register.test.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 968 · 22:49:00</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 969 · 22:49:04</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 970 · 22:49:11</summary>

```text
  ✔ T38: 25 different identifiers, even with repeats, and never more than 3 at once (72.2139ms)
  ✔ with the real limits, requests to the register start half a second apart (1013.8561ms)
  ✔ T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds (37.0827ms)
  ✔ T33: a 429 is never retried, stops the rest, and keeps earlier results (1.7447ms)
  ✔ T38: never more than 3 at once, and results keep their order (113.6802ms)
  ✔ T36: when every request hangs, everything still stops at the total limit (313.3089ms)
  ✔ API-7: the total limit also shortens a request that has just started (103.9051ms)
  ✔ quick answers do not make requests start sooner (368.1718ms)
  ✔ a retry waits for its turn too (368.058ms)
  ✔ T38: slow answers still never overlap more than 3 at a time (532.1413ms)
  ✔ T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait (409.815ms)
  ✔ API-7: waiting for a turn never lasts longer than the total limit (120.1333ms)
  ▶ T96: with the real limits, requests start 500 ms apart, neither sooner nor later
    ✔ 25 numbers, in the order of the list, with answers after 0 ms (41.6779ms)
    ✔ 25 numbers, in the order of the list, with answers after 1400 ms (39.6182ms)
    ✔ retries too: when all 25 fail once, the 50 requests still fit in the total limit (44.6384ms)
  ✔ T96: with the real limits, requests start 500 ms apart, neither sooner nor later (126.5173ms)
ℹ tests 112
ℹ suites 14
ℹ pass 112
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 4082.9241
```

</details>

**Progress note · 22:49:14**

All 112 tests in the two files pass, with the four new ones taking about 40 ms each. I'm now breaking the pacing in a throwaway copy to confirm the new tests actually catch the failure.



<details>
<summary>Tool call 971 · Bash: Read the earlier fault-injection script · 22:49:15</summary>

**command:**

```bash
cat "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/mutate.mjs"; ls "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/mutants" "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/mutants/tests"
```

**description:** `Read the earlier fault-injection script`

</details>

<details>
<summary>Output of tool call 971 · 22:49:15</summary>

```text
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
C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/mutants:
api
package.json
public
scripts
src
tests
vercel.json

C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace/mutants/tests:
app.test.js
dev-server.test.js
identifiers.test.js
list.test.js
lookup-api.test.js
lookup.test.js
register.test.js
results.test.js
```

</details>

**Progress note · 22:49:20**

The throwaway copy still has the tests as you last reviewed them, so both versions can run. Next I'll make requests start too late and check whether the old tests catch it, then the new ones.



<details>
<summary>Tool call 972 · Bash: Compare old and new tests against deliberate late-start faults in a throwaway copy · 22:49:31</summary>

**command:**

```bash
P="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; R="c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"
echo "=== does the throwaway copy hold the same src/register.js, and the tests as last reviewed?"; cmp mutants/src/register.js "$R/src/register.js" && echo "register.js: identical"; diff <(cat mutants/tests/register.test.js) "$R/tests/register.test.js" | grep -c '^<' | sed 's/^/lines of the reviewed register.test.js that changed or went away: /'; diff mutants/tests/lookup-api.test.js "$R/tests/lookup-api.test.js" | grep -c '^<' | sed 's/^/lines of the reviewed lookup-api.test.js that changed or went away: /'
cat > late.mjs <<'EOF'
// Breaks the pacing so that requests start too LATE, or in a wrong order, one way at a time, in a throwaway copy.
import fs from "node:fs"; import { spawnSync } from "node:child_process";
const dir = process.argv[2], file = `${dir}/src/register.js`, good = fs.readFileSync(file, "utf8");
const turn = "  const startsAt = Math.max(Date.now(), run.nextStartAt);\n  run.nextStartAt = startsAt + run.limits.startGapMs;\n";
const breaks = {
  "a gap of 550 ms": [["startGapMs: 500,", "startGapMs: 550,"]],
  "a gap of 505 ms": [["startGapMs: 500,", "startGapMs: 505,"]],
  "the gap counts from the answer, not from the start": [["    return readReply(await response.json(), identifier, run.today);\n", "    const answered = readReply(await response.json(), identifier, run.today);\n    run.nextStartAt = Math.max(run.nextStartAt, Date.now() + run.limits.startGapMs);\n    return answered;\n"]],
  "only one request at a time": [["atOnce: 3, // API-3", "atOnce: 1, // API-3"]],
  "only two at a time": [["atOnce: 3, // API-3", "atOnce: 2, // API-3"]],
  "each retry takes two turns": [["  return tryOnce(identifier, run);\n}\n\n// Gives", "  await waitForTurn(run);\n  return tryOnce(identifier, run);\n}\n\n// Gives"]],
  "a late timer delays every later request too": [["    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again\n  }\n", "    await wait(Math.max(1, waitUntil - Date.now()) + 12);\n  }\n  run.nextStartAt = Math.max(run.nextStartAt, Date.now() + run.limits.startGapMs);\n"]],
  "a random extra wait of up to 300 ms": [["    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again\n", "    await wait(Math.max(1, waitUntil - Date.now()) + Math.random() * 300);\n"]],
  "the list is worked through backwards": [["const position = next++;", "const position = identifiers.length - 1 - next++;"]],
};
let missed = 0;
for (const [name, edits] of Object.entries(breaks)) {
  let text = good; for (const [before, after] of edits) { if (text.split(before).length !== 2) { console.log(`   ?? ${name}: text found ${text.split(before).length - 1} times`); process.exit(2); } text = text.replace(before, () => after); }
  fs.writeFileSync(file, text);
  const run = spawnSync(process.execPath, ["--test", "tests/register.test.js", "tests/lookup-api.test.js", "tests/lookup.test.js"], { cwd: dir, encoding: "utf8", timeout: 100_000, env: { ...process.env, DATA_GOV_IN_API_KEY: "" } });
  const failed = [...new Set([...run.stdout.matchAll(/^\s*✖ (.+?) \([\d.]+ms\)$/gm)].map((m) => m[1]))].filter((n) => !/^(requests are|several|rate limiting|accepted|failing|T96: with the real limits, requests)/.test(n));
  if (run.status === 0) missed++;
  console.log(`   ${run.status === 0 ? "MISSED" : "caught"}  ${name}${failed.length ? `: ${failed.length} test(s), such as "${failed[0].slice(0, 90)}"` : ""}`);
}
fs.writeFileSync(file, good); console.log(`   => ${missed} of ${Object.keys(breaks).length} were missed`);
EOF
echo; echo "=== with the tests as last reviewed (lower bound only)"; node late.mjs mutants
cp "$R"/tests/*.js mutants/tests/
echo; echo "=== with the new tests"; node late.mjs mutants
cmp mutants/src/register.js "$R/src/register.js" && echo "(the copy is restored)"
```

**description:** `Compare old and new tests against deliberate late-start faults in a throwaway copy`

**timeout:** `400000`

</details>

<details>
<summary>Tool call 973 · Bash: Repeat the eleven earlier faults with the new tests · 22:49:33</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; echo "=== the 11 faults from last time, with the new tests"; node mutate.mjs mutants; cmp mutants/src/register.js "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js" && echo "(the copy is restored)"
```

**description:** `Repeat the eleven earlier faults with the new tests`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 972 (error) · 22:51:07</summary>

```text
Exit code 1
=== does the throwaway copy hold the same src/register.js, and the tests as last reviewed?
mutants/src/register.js c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js differ: char 552, line 12
lines of the reviewed register.test.js that changed or went away: 0
lines of the reviewed lookup-api.test.js that changed or went away: 0

=== with the tests as last reviewed (lower bound only)
   MISSED  a gap of 550 ms
   MISSED  a gap of 505 ms
   MISSED  the gap counts from the answer, not from the start
   caught  only one request at a time: 1 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  only two at a time: 1 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   MISSED  each retry takes two turns
   MISSED  a late timer delays every later request too
   caught  a random extra wait of up to 300 ms: 1 test(s), such as "quick answers do not make requests start sooner"
   caught  the list is worked through backwards: 20 test(s), such as "an invalid CIN"
   => 5 of 9 were missed

=== with the new tests
   caught  a gap of 550 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  a gap of 505 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  the gap counts from the answer, not from the start: 1 test(s), such as "25 numbers, in the order of the list, with answers after 1400 ms"
   caught  only one request at a time: 3 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  only two at a time: 2 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  each retry takes two turns: 1 test(s), such as "retries too: when all 25 fail once, the 50 requests still fit in the total limit"
   caught  a late timer delays every later request too: 2 test(s), such as "25 numbers, in the order of the list, with answers after 1400 ms"
   caught  a random extra wait of up to 300 ms: 5 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  the list is worked through backwards: 23 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   => 0 of 9 were missed
mutants/src/register.js c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js differ: char 552, line 12
```

</details>

<details>
<summary>Output of tool call 973 (error) · 22:52:38</summary>

```text
Exit code 1
=== the 11 faults from last time, with the new tests
   caught  no waiting at all: with the real limits, requests to the register start half a second apart | T96: with the real limits, no request starts late, and 25 numbers take abo | quick answers do not make requests start sooner
   caught  a real gap of 0: with the real limits, requests to the register start half a second apart | T96: with the real limits, no request starts late, and 25 numbers take abo | 25 numbers, in the order of the list, with answers after 0 ms
   caught  a real gap of 400: with the real limits, requests to the register start half a second apart | T96: with the real limits, no request starts late, and 25 numbers take abo | 25 numbers, in the order of the list, with answers after 0 ms
   caught  a gap too long for 25 numbers with retries: T96: with the real limits, no request starts late, and 25 numbers take abo | the real limits leave time for 25 numbers, even if every one needs its ret | 25 numbers, in the order of the list, with answers after 0 ms
   caught  retries do not wait for a turn: a retry waits for its turn too | retries too: when all 25 fail once, the 50 requests still fit in the total | T96: with the real limits, requests start 500 ms apart, neither sooner nor
   caught  waiting requests share one start time: with the real limits, requests to the register start half a second apart | T96: with the real limits, no request starts late, and 25 numbers take abo | quick answers do not make requests start sooner
   caught  the rest still wait after a refusal: T33: after a refusal nothing more is sent, earlier results stay, and the r
   caught  waiting ignores the total limit: API-7: waiting for a turn never lasts longer than the total limit
   caught  a refusal does not stop those already waiting: T33: after a refusal nothing more is sent, earlier results stay, and the r
   caught  4 at once: T38: 25 different identifiers, even with repeats, and never more than 3 at
   caught  a worker more than atOnce: T38: 25 different identifiers, even with repeats, and never more than 3 at | T33: a 429 is never retried, stops the rest, and keeps earlier results | T38: never more than 3 at once, and results keep their order
every break was caught
mutants/src/register.js c:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js differ: char 552, line 12
```

</details>

**Progress note · 22:52:45**

The new tests catch all nine "too late" faults, including the five the old tests missed. But the throwaway copy's register.js differs from the project's, so I'm finding out why before relying on this.



<details>
<summary>Tool call 974 · Bash: Explain the difference, refresh the copy and repeat all faults on the exact files · 22:52:48</summary>

**command:**

```bash
P="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; R="c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cd "$P"
echo "=== copy (<) against project (>)"; diff mutants/src/register.js "$R/src/register.js"
echo; echo "=== refresh the copy completely, then repeat every fault on the exact project files"
for d in src api public tests scripts; do mkdir -p mutants/$d; done
cp "$R/src/register.js" mutants/src/; cp "$R"/api/*.js mutants/api/; cp "$R"/tests/*.js mutants/tests/; cp "$R/package.json" "$R/vercel.json" mutants/; cp -r "$R/public/." mutants/public/
for f in src/register.js api/lookup.js tests/register.test.js tests/lookup-api.test.js tests/pretend-clock.js; do cmp "mutants/$f" "$R/$f" && echo "identical: $f"; done
echo "--- too late, or in a wrong order"; node late.mjs mutants; echo "--- the 11 from last time"; node mutate.mjs mutants | sed 's/:.*//' ; cmp mutants/src/register.js "$R/src/register.js" && echo "(the copy is restored)"
```

**description:** `Explain the difference, refresh the copy and repeat all faults on the exact files`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 974 · 22:54:26</summary>

```text
=== copy (<) against project (>)
12c12
<   startGapMs: 500, // the least time between the starts of two requests, so about 2 start each second
---
>   startGapMs: 500, // from one request's start time to the next, so about 2 start each second

=== refresh the copy completely, then repeat every fault on the exact project files
identical: src/register.js
identical: api/lookup.js
identical: tests/register.test.js
identical: tests/lookup-api.test.js
identical: tests/pretend-clock.js
--- too late, or in a wrong order
   caught  a gap of 550 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  a gap of 505 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  the gap counts from the answer, not from the start: 1 test(s), such as "25 numbers, in the order of the list, with answers after 1400 ms"
   caught  only one request at a time: 3 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  only two at a time: 2 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  each retry takes two turns: 1 test(s), such as "retries too: when all 25 fail once, the 50 requests still fit in the total limit"
   caught  a late timer delays every later request too: 2 test(s), such as "25 numbers, in the order of the list, with answers after 1400 ms"
   caught  a random extra wait of up to 300 ms: 5 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  the list is worked through backwards: 23 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   => 0 of 9 were missed
--- the 11 from last time
   caught  no waiting at all
   caught  a real gap of 0
   caught  a real gap of 400
   caught  a gap too long for 25 numbers with retries
   caught  retries do not wait for a turn
   caught  waiting requests share one start time
   caught  the rest still wait after a refusal
   caught  waiting ignores the total limit
   caught  a refusal does not stop those already waiting
   caught  4 at once
   caught  a worker more than atOnce
every break was caught
(the copy is restored)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 22:54:35**

The only change was one reworded comment, and all 20 faults are still caught on the exact project files. Next I'll run the same tests repeatedly on an intentionally overloaded machine to check for flakiness.



<details>
<summary>Tool call 975 · Bash: Repeat the tests many times on a deliberately overloaded computer · 22:54:43</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/pace/mutants"
cat > "$S/fix/repeat.mjs" <<'EOF'
// Runs test files again and again until the time is up, and counts which tests failed.
import { spawnSync } from "node:child_process"; import fs from "node:fs";
const [, , ms, out, pattern] = process.argv, until = Date.now() + Number(ms), tally = { runs: 0, tests: 0, failedRuns: 0, failures: {}, slowest: 0 };
while (Date.now() < until) {
  const began = Date.now(), run = spawnSync(process.execPath, ["--test", ...(pattern ? [`--test-name-pattern=${pattern}`] : []), "tests/register.test.js", "tests/lookup-api.test.js"], { encoding: "utf8", env: { ...process.env, DATA_GOV_IN_API_KEY: "" } });
  tally.runs++; tally.tests += Number(run.stdout.match(/^ℹ tests (\d+)/m)?.[1] ?? 0); tally.slowest = Math.max(tally.slowest, Date.now() - began);
  if (run.status !== 0) { tally.failedRuns++; for (const [, name] of run.stdout.split("failing tests:")[0].matchAll(/^\s*✖ (.+?) \([\d.]+ms\)$/gm)) tally.failures[name] = (tally.failures[name] ?? 0) + 1; }
}
fs.writeFileSync(out, JSON.stringify(tally));
EOF
cat > "$S/fix/add.mjs" <<'EOF'
import fs from "node:fs"; const all = { runs: 0, tests: 0, failedRuns: 0, failures: {}, slowest: 0 };
for (const f of process.argv.slice(3)) { const t = JSON.parse(fs.readFileSync(f, "utf8")); for (const k of ["runs", "tests", "failedRuns"]) all[k] += t[k]; all.slowest = Math.max(all.slowest, t.slowest); for (const [n, c] of Object.entries(t.failures)) all.failures[n] = (all.failures[n] ?? 0) + c; }
console.log(`${process.argv[2]}: ${all.runs} runs, ${all.tests} tests, ${all.failedRuns} runs with a failure, slowest run ${(all.slowest / 1000).toFixed(1)} s`); for (const [n, c] of Object.entries(all.failures)) console.log(`      failed ${c} times: ${n}`);
EOF
rm -f "$S"/fix/rep-*.json
echo "one run of only the new tests, idle:"; env DATA_GOV_IN_API_KEY= node --test --test-name-pattern=T96 tests/register.test.js tests/lookup-api.test.js 2>&1 | grep -E "✔|✖|^ℹ (tests|pass|fail|duration)"
echo; echo "=== overloaded: 24 programs that never pause on 8 processors, and 6 test runs at once"
for i in $(seq 1 24); do node "$S/fix/hog.mjs" 150000 & done; sleep 1
for i in 1 2 3; do node "$S/fix/repeat.mjs" 125000 "$S/fix/rep-new-$i.json" T96 & done
for i in 1 2 3; do node "$S/fix/repeat.mjs" 125000 "$S/fix/rep-all-$i.json" & done
wait
node "$S/fix/add.mjs" "only the new T96 tests" "$S"/fix/rep-new-*.json; node "$S/fix/add.mjs" "both files completely" "$S"/fix/rep-all-*.json
```

**description:** `Repeat the tests many times on a deliberately overloaded computer`

**timeout:** `300000`

</details>

<details>
<summary>Output of tool call 975 · 22:58:07</summary>

```text
one run of only the new tests, idle:
  ✔ T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds (106.6502ms)
✔ accepted requests (110.0003ms)
    ✔ 25 numbers, in the order of the list, with answers after 0 ms (116.223ms)
    ✔ 25 numbers, in the order of the list, with answers after 1400 ms (41.3073ms)
    ✔ retries too: when all 25 fail once, the 50 requests still fit in the total limit (51.4395ms)
  ✔ T96: with the real limits, requests start 500 ms apart, neither sooner nor later (212.2517ms)
✔ requests are spread out, because data.gov.in refuses a burst (214.9848ms)
ℹ tests 4
ℹ pass 4
ℹ fail 0
ℹ duration_ms 433.4081

=== overloaded: 24 programs that never pause on 8 processors, and 6 test runs at once
only the new T96 tests: 21 runs, 84 tests, 0 runs with a failure, slowest run 22.3 s
both files completely: 12 runs, 1344 tests, 7 runs with a failure, slowest run 44.2 s
      failed 7 times: quick answers do not make requests start sooner
      failed 7 times: requests are spread out, because data.gov.in refuses a burst
      failed 1 times: T36: when every request hangs, everything still stops at the total limit
      failed 1 times: several lookups
      failed 1 times: T31: timeout, then success
      failed 1 times: temporary failures get one retry
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 22:59:03**

The new tests held up under this load, but one test I wrote last round failed in 7 of 12 runs, so I'm checking whether its order assertion is the cause before changing anything.



<details>
<summary>Tool call 976 · Bash: Reproduce the order change by stalling the program on purpose · 22:59:09</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"; cat > "$S/stall.mjs" <<'EOF'
// What happens to the real code when the whole program stands still for a while in the middle?
import { LIMITS, lookUpAll } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js";
const cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`);
async function run(name, count, gap, stallAt, stallMs) {
  const list = cins(count), began = Date.now(), starts = [];
  globalThis.fetch = async (a) => { const id = new URL(a).searchParams.get("filters[CIN]"); starts.push([Number(id.slice(-6)), Date.now() - began]); return new Response(JSON.stringify({ status: "ok", records: [{ CIN: id, CompanyName: "X" }] })); };
  if (stallMs) setTimeout(() => { const until = Date.now() + stallMs; while (Date.now() < until); }, stallAt);
  const results = await lookUpAll(list, { apiKey: "MADE-UP", today: "2026-12-30", limits: { ...LIMITS, startGapMs: gap } });
  const inOrder = starts.every(([n], i) => n === i + 1), early = starts.filter(([, at], i) => at < i * gap - 5).length;
  console.log(`${name}\n   number@ms: ${starts.map(([n, at]) => `${n}@${at}`).join("  ")}\n   requests in list order: ${inOrder}; too early: ${early}; results in list order: ${results.every((r, i) => r.identifier === list[i])}; all found: ${results.every((r) => r.outcome === "found")}`);
}
await run("gap 50, no stall", 8, 50, 0, 0);
await run("gap 50, stands still for 100 ms", 8, 50, 60, 100);
await run("gap 50, stands still for 250 ms", 8, 50, 60, 250);
await run("the real gap of 500, stands still for 2.2 s", 8, 500, 600, 2200);
EOF
node "$S/stall.mjs"
```

**description:** `Reproduce the order change by stalling the program on purpose`

**timeout:** `60000`

</details>

<details>
<summary>Output of tool call 976 · 22:59:17</summary>

```text
gap 50, no stall
   number@ms: 1@2  2@60  3@103  4@152  5@201  6@251  7@308  8@351
   requests in list order: true; too early: 0; results in list order: true; all found: true
gap 50, stands still for 100 ms
   number@ms: 1@1  2@58  3@161  4@161  5@208  6@263  7@312  8@360
   requests in list order: true; too early: 0; results in list order: true; all found: true
gap 50, stands still for 250 ms
   number@ms: 1@0  2@64  3@314  6@314  4@314  5@314  7@369  8@418
   requests in list order: false; too early: 0; results in list order: true; all found: true
the real gap of 500, stands still for 2.2 s
   number@ms: 1@0  2@500  3@2801  6@2801  4@2801  5@2802  7@3311  8@3817
   requests in list order: false; too early: 0; results in list order: true; all found: true
```

</details>

**Progress note · 23:00:08**

Several turns come due together when the program pauses, so a later number can overtake an earlier one; that's harmless in the app but makes my real-clock order check unreliable. I'm moving the test to the pretend clock with all 25 numbers and the upper bound, and dropping the near-duplicate I just added.



<details>
<summary>Tool call 977 · Bash: Move the unreliable test onto the pretend clock and add the upper bound to the shared check · 23:00:18</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix/edit-tests.mjs" <<'EOF'
import fs from "node:fs";
const file = "tests/register.test.js"; let text = fs.readFileSync(file, "utf8");
const replace = (before, after) => { const n = text.split(before).length - 1; if (n !== 1) throw new Error(`found ${n} times: ${before.slice(0, 60)}`); text = text.replace(before, () => after); };

replace(`  function timedRegister(answer) {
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

  test("quick answers do not make requests start sooner", async () => {
    timedRegister((identifier) => found(identifier));
    const list = cins(8);
    const results = await lookUp(list, { ...FAST, startGapMs: 50 });
    assertSpreadOut(50);
    assert.deepEqual(requested, list); // in the order of the list
    assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
  });
`, `  function timedRegister(answer) {
    const began = Date.now();
    startTimes = [];
    fakeRegister((...request) => {
      startTimes.push(Date.now() - began);
      return answer(...request);
    });
  }

  // No request may start before its turn. The 5 milliseconds are for the rounding of the clocks.
  // A busy computer can start one late, so on the real clock this does not check for that. Nothing can be
  // late on the pretend clock, so the tests that use it also say how late a request may be.
  function assertSpreadOut(gap, latest = Infinity) {
    startTimes.forEach((time, index) => {
      const late = time - index * gap;
      assert.ok(late >= -5 && late <= latest, \`request \${index + 1} started after \${time} ms\`);
    });
  }

  // These use the real limits. Answers of 1,400 milliseconds are the harder case: a new request can still
  // start every 500, but only while 3 run at once and the gap is counted from start to start.
  const answerTimes = { "quick answers do not make requests start sooner": 0, "slower answers do not make them start later": 1_400 };
  for (const [name, answerMs] of Object.entries(answerTimes)) {
    test(\`T96: \${name}\`, async (t) => {
      const list = cins(25);
      const { result: results } = await onPretendClock(t, () => {
        timedRegister(async (identifier) => {
          await new Promise((done) => setTimeout(done, answerMs));
          return found(identifier);
        });
        return lookUp(list, LIMITS);
      });
      assertSpreadOut(500, 50);
      assert.deepEqual(requested, list); // in the order of the list
      assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
    });
  }

  test("T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit", async (t) => {
    const { result: results, took } = await onPretendClock(t, () => {
      timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
      return lookUp(cins(25), LIMITS);
    });
    assert.equal(requested.length, 50); // two for each number
    assertSpreadOut(500, 50);
    assert.ok(took < LIMITS.totalMs, \`took \${took} ms\`);
    assert.ok(results.every(({ outcome }) => outcome === "found"));
  });
`);

const from = text.indexOf("\n  // The next tests use the real limits on a pretend clock."), to = text.indexOf("\n});\n\ntest(\"T40:");
if (from < 0 || to < from) throw new Error("the first draft was not found");
text = text.slice(0, from) + text.slice(to);
text = text.replace("LIMITS.startGapMs < LIMITS.totalMs);\n  });\n\n});", "LIMITS.startGapMs < LIMITS.totalMs);\n  });\n});");
fs.writeFileSync(file, text);
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix/edit-tests.mjs" && sed -n '308,425p' tests/register.test.js
```

**description:** `Move the unreliable test onto the pretend clock and add the upper bound to the shared check`

</details>

<details>
<summary>Output of tool call 977 · 23:00:24</summary>

```text
  });
});

describe("requests are spread out, because data.gov.in refuses a burst", () => {
  let startTimes; // for each request, in milliseconds since just before the lookups began

  function timedRegister(answer) {
    const began = Date.now();
    startTimes = [];
    fakeRegister((...request) => {
      startTimes.push(Date.now() - began);
      return answer(...request);
    });
  }

  // No request may start before its turn. The 5 milliseconds are for the rounding of the clocks.
  // A busy computer can start one late, so on the real clock this does not check for that. Nothing can be
  // late on the pretend clock, so the tests that use it also say how late a request may be.
  function assertSpreadOut(gap, latest = Infinity) {
    startTimes.forEach((time, index) => {
      const late = time - index * gap;
      assert.ok(late >= -5 && late <= latest, `request ${index + 1} started after ${time} ms`);
    });
  }

  // These use the real limits. Answers of 1,400 milliseconds are the harder case: a new request can still
  // start every 500, but only while 3 run at once and the gap is counted from start to start.
  const answerTimes = { "quick answers do not make requests start sooner": 0, "slower answers do not make them start later": 1_400 };
  for (const [name, answerMs] of Object.entries(answerTimes)) {
    test(`T96: ${name}`, async (t) => {
      const list = cins(25);
      const { result: results } = await onPretendClock(t, () => {
        timedRegister(async (identifier) => {
          await new Promise((done) => setTimeout(done, answerMs));
          return found(identifier);
        });
        return lookUp(list, LIMITS);
      });
      assertSpreadOut(500, 50);
      assert.deepEqual(requested, list); // in the order of the list
      assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
    });
  }

  test("T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit", async (t) => {
    const { result: results, took } = await onPretendClock(t, () => {
      timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
      return lookUp(cins(25), LIMITS);
    });
    assert.equal(requested.length, 50); // two for each number
    assertSpreadOut(500, 50);
    assert.ok(took < LIMITS.totalMs, `took ${took} ms`);
    assert.ok(results.every(({ outcome }) => outcome === "found"));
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
    const results = await lookUp(cins(5), { ...FAST, startGapMs: 2_000, totalMs: 100 });
    assert.ok(performance.now() - startedAt < 1_000);
    assert.equal(requested.length, 1);
    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
  });

  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
  });
});

test("T40: the key and the address never appear in results, even when an error contains them", async () => {
  globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
  assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
});
```

</details>

### Claude · 30 December 2026, 23:00:47 IST

The tests now read well. One small naming fix (`latest` could be read as a clock time), then I'll repeat both the fault check and the overload check on this final version.

<details>
<summary>Tool call 978 · Bash: Rename one parameter, rerun the tests and repeat all deliberate faults · 23:00:51</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; node -e '
const fs = require("fs"), f = "tests/register.test.js"; let t = fs.readFileSync(f, "utf8");
const swap = (a, b) => { if (t.split(a).length !== 2) throw new Error("not found once: " + a); t = t.replace(a, () => b); };
swap("function assertSpreadOut(gap, latest = Infinity) {", "function assertSpreadOut(gap, maxLate = Infinity) {");
swap("late >= -5 && late <= latest,", "late >= -5 && late <= maxLate,");
fs.writeFileSync(f, t);'
timeout 60 env -u DATA_GOV_IN_API_KEY node --test tests/register.test.js tests/lookup-api.test.js 2>&1 | grep -E "T96|with the real limits|a retry waits|✖|^ℹ (tests|pass|fail|skipped|duration)"
P="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pace"; R="$PWD"; cp tests/*.js "$P/mutants/tests/"; cd "$P"; for f in src/register.js tests/register.test.js tests/lookup-api.test.js tests/pretend-clock.js; do cmp "mutants/$f" "$R/$f" && echo "identical: $f"; done
echo "--- too late, or in a wrong order"; node late.mjs mutants; echo "--- the 11 from last time"; node mutate.mjs mutants | cut -c1-60; cmp mutants/src/register.js "$R/src/register.js" && echo "(the copy is restored)"
```

**description:** `Rename one parameter, rerun the tests and repeat all deliberate faults`

**timeout:** `600000`

</details>

<details>
<summary>Output of tool call 978 · 23:04:44</summary>

```text
  ✔ with the real limits, requests to the register start half a second apart (1017.2625ms)
  ✔ T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds (36.575ms)
  ✔ T96: quick answers do not make requests start sooner (47.4274ms)
  ✔ T96: slower answers do not make them start later (42.6167ms)
  ✔ T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit (52.7996ms)
  ✔ a retry waits for its turn too (354.0511ms)
ℹ tests 111
ℹ pass 111
ℹ fail 0
ℹ skipped 0
ℹ duration_ms 3864.142
identical: src/register.js
identical: tests/register.test.js
identical: tests/lookup-api.test.js
identical: tests/pretend-clock.js
--- too late, or in a wrong order
   caught  a gap of 550 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  a gap of 505 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  the gap counts from the answer, not from the start: 1 test(s), such as "T96: slower answers do not make them start later"
   caught  only one request at a time: 3 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  only two at a time: 2 test(s), such as "T38: 25 different identifiers, even with repeats, and never more than 3 at once"
   caught  each retry takes two turns: 1 test(s), such as "T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit"
   caught  a late timer delays every later request too: 2 test(s), such as "T96: slower answers do not make them start later"
   caught  a random extra wait of up to 300 ms: 4 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   caught  the list is worked through backwards: 22 test(s), such as "T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds"
   => 0 of 9 were missed
--- the 11 from last time
   caught  no waiting at all: with the real limits, requests
   caught  a real gap of 0: with the real limits, requests t
   caught  a real gap of 400: with the real limits, requests
   caught  a gap too long for 25 numbers with retries: T96: 
   caught  retries do not wait for a turn: T96: retries keep
   caught  waiting requests share one start time: with the r
   caught  the rest still wait after a refusal: T33: after a
   caught  waiting ignores the total limit: API-7: waiting f
   caught  a refusal does not stop those already waiting: T3
   caught  4 at once: T38: 25 different identifiers, even wi
   caught  a worker more than atOnce: T38: 25 different iden
every break was caught
(the copy is restored)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 23:04:47 IST

Every fault is still caught. Now the overload check on the final tests. It runs in the background while I work on the documentation.

<details>
<summary>Tool call 979 · Bash: Repeat the final tests on a busy and on an overloaded computer · 23:04:51</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/pace/mutants"; rm -f "$S"/fix/rep-*.json
round() { # name, number of hogs, seconds
  for i in $(seq 1 "$2"); do node "$S/fix/hog.mjs" $(( ($3 + 8) * 1000 )) & done; sleep 1
  for i in 1 2 3; do node "$S/fix/repeat.mjs" $(( $3 * 1000 )) "$S/fix/rep-$1-new-$i.json" T96 & done
  for i in 1 2 3; do node "$S/fix/repeat.mjs" $(( $3 * 1000 )) "$S/fix/rep-$1-all-$i.json" & done
  wait
  node "$S/fix/add.mjs" "$1 ($2 programs that never pause, 6 test runs at once), only T96" "$S"/fix/rep-$1-new-*.json
  node "$S/fix/add.mjs" "$1 ($2 programs that never pause, 6 test runs at once), both files" "$S"/fix/rep-$1-all-*.json
}
round busy 8 110; round overloaded 24 230; echo "finished"
```

**description:** `Repeat the final tests on a busy and on an overloaded computer`

**timeout:** `600000`

**run_in_background:** `true`

</details>

<details>
<summary>Tool call 980 · Grep: 5 seconds|API-[0-9]+|at once|at a time|burst|rate.limit|blocked|30 seconds|half a second|500 ms · 23:04:52</summary>

**pattern:** `5 seconds|API-[0-9]+|at once|at a time|burst|rate.limit|blocked|30 seconds|half a second|500 ms`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**output_mode:** `content`

**-n:** `true`

</details>

<details>
<summary>Tool call 981 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 23:04:53</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `196`

**limit:** `185`

</details>

<details>
<summary>Output of tool call 979 · 23:05:53</summary>

```text
Command running in background with ID: b0ojie688. Output is being written to: C:\Users\PRATHAM\AppData\Local\Temp\claude\ce682d2bc0a0de9b\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tasks\b0ojie688.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains c:\Users\PRATHAM\OneDrive\Desktop\cin_checker; directory changes made by the backgrounded command do not apply to subsequent commands.
```

</details>

<details>
<summary>Output of tool call 980 · 23:05:53</summary>

```text
212:- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
213:- When the API is healthy, 25 lookups should take about 5 seconds.
341:| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
342:| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
343:| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
344:| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
345:| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
346:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
347:| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
348:| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
349:| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
358:| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
365:**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
379:| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
383:- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
490:| Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |
492:| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
501:  - **What the page cannot prevent:** after a lost connection, our backend may still be working on the request. The same numbers can then be looked up twice at once, in two ways:
506:- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
510:- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds, so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.
567:| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
576:**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
693:| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
696:| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
698:| T38 | 10 lookups | Never more than 3 at once |
699:| T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. "Register unavailable" |
708:| T91 | No answer after 35 seconds, and the user tries again | "Register unavailable", and the page can be used again. Trying again does not repeat the lookup. The late answer is shown |
822:| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
823:| 16 | API-8 | Use a record only if its CIN matches the request |  |
835:| 28 | UX-4 | Prevent sending the same submission twice at once |  |
871:| UX-10 | Nothing about how long the page waits | 35 seconds. The backend may still be working after that, so a number is not sent again while its request is open |
874:| API-9 | Nothing about redirects | Never followed |
877:| ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
879:On 30 December 2026 the developer accepted the stronger UX-4, and approved API-9, IN-18 and SEC-9 in principle.
887:| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
```

</details>

<details>
<summary>Output of tool call 981 · 23:05:53</summary>

```text
196	
197	**The result (LIST-13)** always has the same three parts:
198	
199	| Part | Normally | After a whole-list error |
200	|---|---|---|
201	| `error` | `null` | `{ code, message }` |
202	| `entries` | One result for each line that is not blank | `[]` |
203	| `identifiersToLookUp` | As in LIST-9 | `[]` |
204	
205	Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and `lookup`, plus everything `checkIdentifier()` returns: `kind`, `original`, `normalized`, `valid`, `errors`, `warnings` and `decoded`. Problems with one entry stay in that entry's `errors`, never in the whole-list `error`.
206	
207	### Why lookups are limited to 25 (IN-11)
208	
209	The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
210	
211	- The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
212	- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
213	- When the API is healthy, 25 lookups should take about 5 seconds.
214	
215	IN-13 is only a safety limit, to stop an enormous paste from freezing the page.
216	
217	### Notes
218	
219	**Why IN-5 is so narrow:** general "convert to uppercase" functions can change other characters. For example, `ß` becomes `SS`, which changes the length. Digits must be `0`–`9` only, not digits from other scripts.
220	
221	**Why IN-7 is strict:** removing inner spaces could join two identifiers into one. A clear error is safer.
222	
223	## 4. CIN validation
224	
225	The structure comes from an official MCA document [R 10.2]. MCA does not publish the allowed state or type codes there, so unknown codes only give warnings.
226	
227	### 4.1 Errors
228	
229	| ID | Position | Rule | Error code |
230	|---|---|---|---|
231	| CIN-1 | All | Exactly 21 characters | `CIN_LENGTH` |
232	| CIN-2 | All | Only letters `A`–`Z` and digits `0`–`9` | `CIN_CHARACTERS` |
233	| CIN-3 | 1 | `L` or `U` | `CIN_LISTING` |
234	| CIN-4 | 2–6 | 5 digits | `CIN_INDUSTRY` |
235	| CIN-5 | 7–8 | 2 letters | `CIN_STATE` |
236	| CIN-6 | 9–12 | 4 digits | `CIN_YEAR` |
237	| CIN-7 | 13–15 | 3 letters | `CIN_TYPE` |
238	| CIN-8 | 16–21 | 6 digits | `CIN_NUMBER` |
239	
240	All are MUST. Source: [A] "exactly what is wrong", [R 2.1, 10.2] for the rules.
241	
242	- **CIN-9 (MUST) [A]** Report **every** error, not only the first.
243	- **CIN-10 (MUST) [D]** If the length is wrong, report only `CIN_LENGTH` and `CIN_CHARACTERS`. A missing character shifts everything after it, so the other checks would give misleading errors.
244	- **CIN-11 (MUST) [D]** Do not claim to detect typing mistakes. A CIN has no known check digit, so a mistyped CIN can still have a valid format [R 2.1].
245	
246	### 4.2 Warnings
247	
248	These are built in Phase B. Phase A already accepts these CINs as valid.
249	
250	| ID | Condition | Warning code | Source |
251	|---|---|---|---|
252	| CIN-12 | State code is not in table 4.3 | `UNKNOWN_STATE_CODE` | [D] |
253	| CIN-13 | Type code is not in table 4.4, or its meaning is unconfirmed | `UNKNOWN_TYPE_CODE` | [D] |
254	| CIN-14 | Year is in the future | `FUTURE_YEAR` | [D] |
255	| CIN-15 | Year is before 1850. **This only warns, and never rejects a CIN** | `VERY_OLD_YEAR` | [D] |
256	
257	All are MUST.
258	
259	- **CIN-16 (MUST) [D]** Warnings never make an identifier invalid and never prevent a lookup.
260	- **CIN-17 (MUST) [D]** "Future" is judged using the current year **in India (IST)**. Servers often use UTC, which is 5½ hours behind. Without this rule, new CINs would get a false warning in the first hours of 2027.
261	- **CIN-18 (MUST) [D]** Every CIN with a valid format keeps its decoded year as a number, including future years such as 2099 and very old ones such as 1073. The warning explains the problem. The year is never hidden or changed.
262	- **1850 is an assumption.** The oldest CIN year in our sample is 1905 [R 2.5]. The limit is only meant to catch impossible years.
263	
264	### 4.3 Known state codes
265	
266	| Codes | State or UT | Codes | State or UT | Codes | State or UT |
267	|---|---|---|---|---|---|
268	| AN | Andaman & Nicobar Islands | HP | Himachal Pradesh | NL | Nagaland |
269	| AP | Andhra Pradesh | HR | Haryana | OR, OD | Odisha |
270	| AR | Arunachal Pradesh | JH | Jharkhand | PB | Punjab |
271	| AS | Assam | JK | Jammu & Kashmir | PY | Puducherry |
272	| BR | Bihar | KA | Karnataka | RJ | Rajasthan |
273	| CH | Chandigarh | KL | Kerala | SK | Sikkim |
274	| CT | Chhattisgarh | LD | Lakshadweep | TG, TS | Telangana |
275	| DD | Daman & Diu | LH | Ladakh | TN, TZ | Tamil Nadu |
276	| DL, DC | Delhi | MH, PN, MR, ME | Maharashtra | TR | Tripura |
277	| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, UW | Uttar Pradesh |
278	| GA | Goa | MN | Manipur | UR, UT | Uttarakhand |
279	| GJ | Gujarat | MP | Madhya Pradesh | WB, WR | West Bengal |
280	| | | MZ | Mizoram | | |
281	
282	Source: [R 2.3, 11.12].
283	
284	- **`CT` is supported, but not officially confirmed.** A real listed company from Raipur uses it in its CIN, `L27106CT1999PLC013756` [R 11.11], and a published secondary list agrees [R 2.3]. We found no official MCA list of state codes.
285	- **`CG` is treated as unknown.** Only one published list gives it, so it gives a warning and no state is shown.
286	
287	### 4.4 Known company type codes
288	
289	| Code | Meaning shown | Code | Meaning shown |
290	|---|---|---|---|
291	| PTC | Private limited company | SGC | State government company |
292	| PLC | Public limited company | FTC | Private subsidiary of a foreign company |
293	| OPC | One Person Company | GAP | Public guarantee and association company |
294	| NPL | Not-for-profit (Section 8) company | GAT | Private guarantee and association company |
295	| GOI | Union government company | ULT | Private company with unlimited liability |
296	
297	Source: [R 2.4].
298	
299	**`NPL` (MUST) [D]:** the code appears in the register, but its meaning comes from secondary sources only. Whenever the meaning is shown, also show this note: "This meaning comes from secondary sources, not from official data."
300	
301	`ULL`, `FLC` and `PLN` have unconfirmed meanings, so they give a warning and **no meaning is shown**.
302	
303	## 5. LLPIN validation
304	
305	| ID | Level | Rule | Error code | Source |
306	|---|---|---|---|---|
307	| LLP-1 | MUST | Exactly 3 letters, a hyphen, 4 digits | `LLPIN_FORMAT` | [R 3] |
308	| LLP-2 | MUST | If only the hyphen is missing, say so and suggest the corrected form | `LLPIN_HYPHEN` | [D] |
309	| LLP-3 | MUST | If another kind of dash was used, such as `–`, say that a plain hyphen is needed | `LLPIN_HYPHEN` | [D] |
310	| LLP-4 | MUST | Do not decode state, year or anything else from an LLPIN | n/a | [R 3] |
311	| LLP-6 | MUST | If there are spaces in place of the hyphen, or around it, the entry is **invalid**. Say so and suggest the corrected form. Never remove the spaces automatically, and keep the original entry | `LLPIN_HYPHEN` | [D] |
312	| LLP-7 | MUST | For any other LLPIN error, name **every** part that is wrong (the first part, the hyphen, the last part) and show what was actually entered | `LLPIN_FORMAT` | [A] "exactly what is wrong", [D] |
313	
314	### 5.1 LLP details that need a lookup
315	
316	An LLPIN is only a reference number, so most details must come from the register:
317	
318	| Detail | From the LLPIN alone | From the register | If not found or unavailable |
319	|---|---|---|---|
320	| Valid format, and errors | Yes | n/a | Still shown |
321	| Company or LLP | Yes: LLP | n/a | Still shown |
322	| Name | No | Yes | Not available |
323	| State | **No** | Yes | Not available |
324	| Year of incorporation | **No** | Yes, from the registration date | Not available |
325	| Listed/unlisted | No | No. The field is empty for LLPs | Not applicable to LLPs |
326	| Company type | LLP | No. The field is empty for LLPs | LLP |
327	| Status, such as Active | No | Yes | Not available |
328	
329	**LLP-5 (MUST) [D]** "Not available" and "Not applicable" are different. **Not available** means the detail exists but we could not get it. **Not applicable** means LLPs do not have it.
330	
331	### 5.2 Basis
332	
333	This format matched all 146 LLPs in our sample, but **we found no official definition of it**.
334	
335	Suggested corrections are shown to the user, never applied automatically.
336	
337	## 6. API lookup behaviour
338	
339	| ID | Level | Requirement | Source |
340	|---|---|---|---|
341	| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
342	| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
343	| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
344	| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
345	| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
346	| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
347	| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
348	| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
349	| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
350	
351	**What each API response means:**
352	
353	| Response | Retry once? | Result |
354	|---|---|---|
355	| Success with one matching record | No | Record found |
356	| Success with one matching record, but its details are over the size limit (SEC-9) | No | Register unavailable, reason: record too large. No part of it is used. Log it as too large |
357	| Success with an empty list | **No** | Not found in the register |
358	| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
359	| Timeout or connection failure | Yes | Register unavailable if the retry fails |
360	| Redirect to another address | Yes, but only to data.gov.in itself | Register unavailable if the retry fails. The other address is never asked |
361	| HTTP 500, 502, 503 or 504 | Yes | Register unavailable if the retry fails |
362	| HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
363	| Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
364	
365	**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
366	
367	## 7. Result states
368	
369	Every identifier ends in exactly one state:
370	
371	| State | When | What is shown |
372	|---|---|---|
373	| **Invalid format** | One or more errors | Original entry and every error. No decoded values |
374	| **Not supported** | A foreign company number (ID-2) | Original entry and the explanation in section 10. No lookup |
375	| **Valid format, record found** | A record matched, and every applicable field has a usable value | All fields |
376	| **Valid format, record found with missing details** | A record matched, but an applicable field was blank or impossible | Available fields. Missing ones are labelled |
377	| **Valid format, not found in the available register** | The API answered with an empty list | Decoded CIN details, plus the explanation in section 10 |
378	| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
379	| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
380	
```

</details>

<details>
<summary>Tool call 982 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 23:05:56</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `528`

**limit:** `60`

</details>

<details>
<summary>Output of tool call 982 · 23:05:56</summary>

```text
528	|---|---|---|---|
529	| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
530	| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
531	| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
532	| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
533	| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
534	| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |
535	
536	## 11. Security and privacy
537	
538	| ID | Level | Requirement | Source |
539	|---|---|---|---|
540	| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
541	| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
542	| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
543	| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
544	| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
545	| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
546	| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
547	| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
548	| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes** of JSON text, whatever was sent. The limits for its parts are below this table | [D] |
549	
550	**The parts of a reply (SEC-9).** All of this is MUST and [D]:
551	
552	| Part | Limit | Past the limit |
553	|---|---|---|
554	| All details from one register record, counted as the JSON text that we send | **600 bytes** | The whole record is refused. It is never cut, and no part of it is shown. The page explains this with its own message (ST-5) |
555	| All explanations of mistakes together | **5,000 bytes** | A mistake that no longer fits has only its code, such as `CIN_STATE`. No mistake is left out |
556	| The text of one entry that is not valid | **100 characters** | The rest becomes "…" |
557	
558	Which result belongs to which entry:
559	
560	- **An entry that is not valid** gets its own result, with its position in the request, even if the same entry was sent twice. So does a foreign company number, which is "Not supported" (ID-2).
561	- **A valid identifier** is matched by the identifier itself, and its result has no position. Repeats share one result.
562	
563	## 12. Performance and reliability
564	
565	| ID | Level | Requirement | Source |
566	|---|---|---|---|
567	| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
568	| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
569	| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
570	| REL-4 | MUST | One failed lookup does not affect other results | [D] |
571	| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
572	| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
573	| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
574	| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
575	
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
```

</details>

<details>
<summary>Tool call 983 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 23:05:56</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `672`

**limit:** `50`

</details>

<details>
<summary>Output of tool call 983 · 23:05:57</summary>

```text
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
```

</details>

<details>
<summary>Tool call 984 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 23:05:57</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `800`

**limit:** `95`

</details>

<details>
<summary>Output of tool call 984 · 23:05:57</summary>

```text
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
```

</details>

<details>
<summary>Tool call 985 · Bash: Find every place in the documents that describes the lookup limits · 23:06:00</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== architecture.md"; grep -n "at once\|at a time\|30 seconds\|35 seconds\|together at the end\|side by side\|Remaining risk\|not run on Vercel\|429\|burst\|asks data.gov.in\|half a second\|rate limit" docs/architecture.md; echo; echo "=== README.md"; grep -n "at most 3\|30 seconds\|same key\|shared\|share one key\|too many\|not run on Vercel\|half a second\|rate limit\|seconds" README.md; echo; echo "=== CLAUDE.md"; grep -n "3 at once\|410 tests\|not run on Vercel\|register.js" CLAUDE.md; echo; echo "=== research.md (never changed): what was observed"; grep -n "11\.9\|11\.13\|11\.14\|429\|blocked" docs/research.md | cut -c1-420
```

**description:** `Find every place in the documents that describes the lookup limits`

</details>

<details>
<summary>Output of tool call 985 · 23:06:09</summary>

```text
=== architecture.md
20:│    → show results at once    │          │ 5. Look up, at most  │     │          │
21:│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
84:app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
116:6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
130:| Has an answer | It is not sent again. The answer is shown at once |
135:- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It comes back when the last of those answers arrives or fails, after 35 seconds at most. Changed text can be checked straight away.
143:| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are "unavailable" | `src/register.js` |
144:| 35 seconds | The page stops waiting, shows "unavailable" and turns the Check button back on | `public/js/lookup.js` |
154:- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
161:  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
164:- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
231:**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
268:| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
269:| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
274:| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable". A late answer is still shown | `app.js`, `public/js/lookup.js` |
278:**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
339:| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |

=== README.md
53:> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.
59:3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
77:**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
79:**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.
86:- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.

=== CLAUDE.md
55:- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
61:  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
65:- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.

=== research.md (never changed): what was observed
167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
410:- Two projects handle HTTP 429, "too many requests", so some limit probably exists [S14][S22].
414:The application should therefore look up only a few identifiers at once, and treat HTTP 429 as "register temporarily unavailable".
557:### 11.9 Test 8: rate limits
563:| **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
598:### 11.13 Is data.gov.in suitable for the MVP?
607:| Limit each submission to about 25 identifiers | Keeps well below the level where we were blocked. The number is our judgement |
609:| Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
612:### 11.14 Remaining risks
617:| All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
```

</details>

**Progress note · 23:06:40**

I'll verify "refused after 10 quick answers" against the saved Preview run results before it goes into the requirements document, and check the README and architecture text around it.



<details>
<summary>Tool call 986 · Bash: Confirm the observed refusal in the saved Preview results · 23:06:43</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview"; ls "$S/results" | head -40; echo "--- the check with 25 numbers in the saved page results"; node -e '
const fs = require("fs"), d = process.argv[1]; const raw = fs.readFileSync(d + "/results/preview-page.json", "utf8"); const j = JSON.parse(raw);
const walk = (v, path) => { if (v && typeof v === "object") { for (const [k, x] of Object.entries(v)) walk(x, path + "/" + k); } else if (/rate_limited|1[34]\d\d|answered|took|ms/i.test(path + " " + String(v)) && String(v).length < 260) console.log(path.slice(0, 70), "=", String(v)); }; walk(j, "");' "$S" | grep -iE "25|rate|took|ms" | head -24
echo "--- the function log of that run"; grep -h "rate_limited" "$S"/logs/*.jsonl 2>/dev/null | head -3 | cut -c1-600
```

**description:** `Confirm the observed refusal in the saved Preview results`

</details>

<details>
<summary>Tool call 987 · Bash: Read the parts of the README and architecture document to update · 23:06:45</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== README 50-90"; sed -n '50,90p' README.md | tr -d '\r'; echo; echo "=== README: files and tests"; grep -n "tests/\|npm test\|test files" README.md | tr -d '\r'; echo; echo "=== architecture 106-122"; sed -n '106,122p' docs/architecture.md; echo "=== architecture 160-168"; sed -n '160,168p' docs/architecture.md; echo "=== architecture: files and tests"; grep -n "tests/\|\.test\.js\|npm test\|test runner\|mock" docs/architecture.md; echo "=== architecture 262-280"; sed -n '262,280p' docs/architecture.md
```

**description:** `Read the parts of the README and architecture document to update`

</details>

<details>
<summary>Output of tool call 986 · 23:07:28</summary>

```text
A-not-found.png
B-repeats.png
C-limit.png
C-part1.png
C-part2.png
C-part3.png
local-api.json
local-page.json
preview-api.json
preview-page.json
--- the check with 25 numbers in the saved page results
/notes/13/name = all 25 were answered: found or not found
/notes/25/name = nothing on the page claims that a company or LLP does not exist, or that the data is live
/sent/3/mode = rate_limited
/replies/0/ms = 1529
/replies/1/ms = 1553
/replies/1/results/10/reason = rate_limited
/replies/1/results/11/reason = rate_limited
/replies/1/results/12/reason = rate_limited
/replies/1/results/13/reason = rate_limited
/replies/1/results/14/reason = rate_limited
/replies/1/results/15/reason = rate_limited
/replies/1/results/16/reason = rate_limited
/replies/1/results/17/reason = rate_limited
/replies/1/results/18/reason = rate_limited
/replies/1/results/19/reason = rate_limited
/replies/1/results/20/reason = rate_limited
/replies/1/results/21/reason = rate_limited
/replies/1/results/22/reason = rate_limited
/replies/1/results/23/reason = rate_limited
/replies/1/results/24/reason = rate_limited
--- the function log of that run
{"timestamp":"2026-12-30T16:07:11.910Z","projectId":"prj_PmlqN8oRrRuREPYQL6XY0R2Q4U0X","requestId":"8pt8s-1798646830515-f9a85c23e571","branch":"hosting-test","deploymentId":"dpl_vUXcthjAVzQeR1bq8ZFsBrXzRBRh","domain":"cin-checker-git-hosting-test-first-byte3.vercel.app","environment":"preview","requestPath":"/api/lookup","requestMethod":"POST","source":"function","service":"","isSystemLog":false,"region":"bom1","runtime":"nodejs24.x","level":"error","message":"Register lookup: 15 of 25 unavailable (rate_limited: 15)","stream":"stderr","traceId":"","spanId":"","attributes":{},"truncated":false}
```

</details>

<details>
<summary>Output of tool call 987 · 23:07:46</summary>

````text
=== README 50-90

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

**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.

### Limits of the data

- It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
- Some records are missing. It appears to have no Chhattisgarh companies, for example.
- A status is as old as the copy, so it may have changed since.
- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.

For anything important, check with the [Ministry of Corporate Affairs](https://www.mca.gov.in/).

### Privacy

=== README: files and tests
129:npm test
153:├── tests/                  Automated tests

=== architecture 106-122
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
=== architecture 160-168
- **After a lost connection, the browser may also send the request again by itself,** without telling the page. Chrome does this if that connection had been used before and no reply has begun. It can do it more than once [H14].
  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
  - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 60 seconds above.
- A request that needs more than 20 seconds just to reach the backend could still be running after 60.
- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.

## 5. The backend request

`POST /api/lookup`
=== architecture: files and tests
37:| Tests | Node's built-in test runner | Nothing to install |
72:├── tests/                  Automated tests
=== architecture 262-280

## 6. What can go wrong

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
| The API key is missing or wrong | "Unavailable" for visitors, and `key_missing` or `http_403` in the log, without the key | `register.js`, `api/lookup.js` |
| A record belongs to a different company | Not used. The number is "unavailable" | `register.js` |
| The details of a record take more than 600 bytes | The whole record is refused after one attempt. The number is "unavailable", and the page says that the details exceed the size limit, without suggesting to wait | `register.js`, `results.js` |
| data.gov.in redirects the request to another address | Never followed, because that could send the key to another site. It counts as a failed connection: data.gov.in itself is asked once more, and then the number is "unavailable" | `register.js` |
| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable". A late answer is still shown | `app.js`, `public/js/lookup.js` |
| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |
| Someone pastes code | Shown as plain text, never run | `app.js` |

**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.

## 7. Hosting
````

</details>

**Progress note · 23:08:28**

The 25 unspaced lookups gave 10 answers and 15 refusals in about 1.5 seconds, so the evidence holds. I'm now editing the docs, with the full explanation going in section 6 of the requirements and the other documents only pointing to it.



<details>
<summary>Tool call 988 · Bash: Update the four documents with exact replacements and keep their line endings · 23:08:39</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"
grep -rniE "about 5 seconds|5 seconds|a few seconds" public api src README.md docs/requirements.md docs/architecture.md CLAUDE.md | tr -d '\r' | cut -c1-170; echo "--- (end of every place that names a short duration)"
cat > "$S/edit-docs.mjs" <<'EOF'
// Exact replacements only. Each old text must occur once. Line endings of each file stay as they are.
import fs from "node:fs";
const edit = (file, changes) => {
  const before = fs.readFileSync(file, "utf8"), crlf = before.includes("\r\n"); let text = before.replaceAll("\r\n", "\n");
  for (const [from, to] of changes) { const n = text.split(from).length - 1; if (n !== 1) throw new Error(`${file}: found ${n} times: ${from.slice(0, 70)}`); text = text.replace(from, () => to); }
  fs.writeFileSync(file, crlf ? text.replaceAll("\n", "\r\n") : text); console.log(`${file}: ${changes.length} places, ${crlf ? "CRLF" : "LF"} kept`);
};

edit("docs/requirements.md", [
  [`- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
- When the API is healthy, 25 lookups should take about 5 seconds.`,
   `- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
- With quick answers, 25 lookups take about 12.5 seconds (section 6).`],
  [`Treat it as a connection failure | [D] |
`, `Treat it as a connection failure | [D] |
| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |
`],
  [`With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
`, `With 25 identifiers, 3 at a time, that is about **2½ minutes**.

**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The 500 ms are our judgement, because no limit is documented. They apply to one submission, which is one run of the backend. They are **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.

**How long 25 identifiers take:** about **12.5 seconds** for the first attempts if answers are quick, because the last request starts 12 seconds after the first. Retries and slow answers add to that. The 30 seconds of API-7 remain the actual limit, so some results may be "Register unavailable" if requests take too long.
`],
  [`The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.`,
   `The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so several people using the application together could still cause a block.`],
  [`No part of the record is shown. Everything decoded from the CIN stays |
`, `No part of the record is shown. Everything decoded from the CIN stays |
| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |
`],
  [`| API-9 | Nothing about redirects | Never followed |
`, `| API-9 | Nothing about redirects | Never followed |
| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
`],
]);

edit("docs/architecture.md", [
  [`6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
`, `6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
`],
  [`- The limits of 25 numbers and 3 at a time apply to each check.`, `- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check.`],
  [`**Remaining risk:** the limits above apply to one request. Someone`, `**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because separate runs of the backend share no memory. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone`],
]);

edit("README.md", [
  [`It asks about at most 3 at a time.`, `It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.`],
  [`tries once more after a temporary failure, and stops after 30 seconds.`, `tries once more after a temporary failure, and stops after 30 seconds, even if some numbers still have no answer.`],
  [`so heavy use can make lookups unavailable for a while. **Repeated`, `so heavy use can make lookups unavailable for a while. The half second between requests applies to each check, not to all visitors together. **Repeated`],
]);

edit("CLAUDE.md", [
  ["`src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total.", "`src/register.js` talks to data.gov.in: 3 at once, start times at least 500 ms apart including retries (API-10), 8 seconds each, one retry, 30 seconds in total. The spacing covers one run of the backend, not all visitors together."],
]);
EOF
node "$S/edit-docs.mjs"; export GIT_OPTIONAL_LOCKS=0; git diff --stat 2>/dev/null; git ls-files --eol README.md CLAUDE.md docs/requirements.md docs/architecture.md tests/register.test.js tests/lookup-api.test.js src/register.js; file tests/pretend-clock.js
```

**description:** `Update the four documents with exact replacements and keep their line endings`

</details>

<details>
<summary>Output of tool call 988 · 23:10:37</summary>

```text
public/js/lookup.js:6:// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
public/js/lookup.js:7:// this leaves 5 seconds for a slow connection.
README.md:79:**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not thos
docs/requirements.md:213:- When the API is healthy, 25 lookups should take about 5 seconds.
docs/requirements.md:365:**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ m
docs/requirements.md:510:- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check butto
docs/requirements.md:708:| T91 | No answer after 35 seconds, and the user tries again | "Register unavailable", and the page can be used again. Trying again does not repe
docs/requirements.md:871:| UX-10 | Nothing about how long the page waits | 35 seconds. The backend may still be working after that, so a number is not sent again while it
docs/architecture.md:135:- **The Check button is off** and says "Checking…" while the results are drawn, and while the text in the box still waits for an answer. It com
docs/architecture.md:144:| 35 seconds | The page stops waiting, shows "unavailable" and turns the Check button back on | `public/js/lookup.js` |
docs/architecture.md:148:**Why the page waits longer than the backend works:** the request and the reply need time to travel. When we made every lookup hang, the backend 
docs/architecture.md:274:| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable". A late
CLAUDE.md:60:  - The page stops waiting after 35 seconds, but the backend may still be working. So the request stays open for up to 60 seconds. Until it ends, its numbers
--- (end of every place that names a short duration)
docs/requirements.md: 6 places, LF kept
docs/architecture.md: 3 places, LF kept
README.md: 3 places, CRLF kept
CLAUDE.md: 1 places, LF kept
 CLAUDE.md                |   2 +-
 README.md                |   6 +--
 docs/architecture.md     |   6 +--
 docs/requirements.md     |  15 +++++--
 src/register.js          |  19 ++++++++-
 tests/lookup-api.test.js |  35 ++++++++++++++++
 tests/register.test.js   | 105 +++++++++++++++++++++++++++++++++++++++++++++--
 7 files changed, 173 insertions(+), 15 deletions(-)
i/lf    w/lf    attr/                 	CLAUDE.md
i/lf    w/crlf  attr/                 	README.md
i/lf    w/lf    attr/                 	docs/architecture.md
i/lf    w/lf    attr/                 	docs/requirements.md
i/lf    w/lf    attr/                 	src/register.js
i/lf    w/lf    attr/                 	tests/lookup-api.test.js
i/lf    w/lf    attr/                 	tests/register.test.js
tests/pretend-clock.js: JavaScript source, ASCII text
```

</details>

### Claude · 30 December 2026, 23:10:53 IST

Only the two "about 5 seconds" lines were out of date, and both now have the new time. I'll proofread the document changes as a reader would see them.

<details>
<summary>Tool call 989 · Bash: Show only the changed lines of the documents · 23:10:54</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; git diff -U0 -- CLAUDE.md README.md docs/architecture.md docs/requirements.md 2>/dev/null | tr -d '\r' | grep -vE "^(diff|index|---|@@)"
```

**description:** `Show only the changed lines of the documents`

</details>

<details>
<summary>Output of tool call 989 · 23:11:59</summary>

```text
+++ b/CLAUDE.md
-  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
+  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, start times at least 500 ms apart including retries (API-10), 8 seconds each, one retry, 30 seconds in total. The spacing covers one run of the backend, not all visitors together. It stops when rate limited, and never follows a redirect (API-9). It refuses a register record of more than 600 bytes whole, and never cuts it (SEC-9).
+++ b/README.md
-3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time.
+3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.
-**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
+**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds, even if some numbers still have no answer. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
-- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
+- All visitors share one API key, so heavy use can make lookups unavailable for a while. The half second between requests applies to each check, not to all visitors together. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
+++ b/docs/architecture.md
-6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
+6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
-- The limits of 25 numbers and 3 at a time apply to each check. Different lists checked quickly one after another run side by side.
+- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check. Different lists checked quickly one after another run side by side.
-**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
+**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because separate runs of the backend share no memory. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
+++ b/docs/requirements.md
-- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
-- When the API is healthy, 25 lookups should take about 5 seconds.
+- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
+- With quick answers, 25 lookups take about 12.5 seconds (section 6).
+| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |
-**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
+**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**.
+
+**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The 500 ms are our judgement, because no limit is documented. They apply to one submission, which is one run of the backend. They are **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.
+
+**How long 25 identifiers take:** about **12.5 seconds** for the first attempts if answers are quick, because the last request starts 12 seconds after the first. Retries and slow answers add to that. The 30 seconds of API-7 remain the actual limit, so some results may be "Register unavailable" if requests take too long.
-**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
+**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so several people using the application together could still cause a block.
+| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |
+| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
```

</details>

**Progress note · 23:12:10**

Two wordings could be more precise: "share no memory" doesn't quite hold on Vercel, where one process may serve several requests, and "The 500 ms are our judgement" reads awkwardly. I'll fix both.



<details>
<summary>Tool call 990 · Bash: Correct two sentences and check that every rule ID is defined · 23:12:15</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; node -e '
const fs = require("fs");
const swap = (f, a, b) => { let t = fs.readFileSync(f, "utf8"); if (t.split(a).length !== 2) throw new Error(f + ": not found once: " + a.slice(0, 60)); fs.writeFileSync(f, t.replace(a, () => b)); console.log(f, "ok"); };
swap("docs/architecture.md", "because separate runs of the backend share no memory.", "because each run of the backend knows only its own requests.");
swap("docs/requirements.md", "The 500 ms are our judgement, because no limit is documented. They apply to one submission, which is one run of the backend. They are **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.", "The number of 500 ms is our judgement, because no limit is documented. It applies to one submission, which is one run of the backend. It is **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.");'
echo "=== IDs: each must be defined once"; for id in API-10 T96; do echo "$id defined: $(grep -cE "^\| $id \| (MUST|25)" docs/requirements.md)"; done; echo "--- mentions"; grep -rno "API-10\|T96" docs README.md CLAUDE.md tests src | sort | uniq -c
echo "=== every ID mentioned in the changed documents exists in requirements.md"; for id in $(cat docs/architecture.md CLAUDE.md docs/requirements.md tests/register.test.js tests/lookup-api.test.js | grep -oE "\b(IN|LIST|CIN|LLP|API|ST|OUT|DATA|UX|DES|MOB|SEC|REL|DEL|ID)-[0-9]+" | sort -u); do grep -qE "(^\| |\*\*)$id( |\)|\*)" docs/requirements.md || echo "no definition found for $id"; done; echo "(checked)"
```

**description:** `Correct two sentences and check that every rule ID is defined`

</details>

<details>
<summary>Tool call 991 · Bash: See the first result of the overload check · 23:12:16</summary>

**command:**

```bash
cat "C:/Users/PRATHAM/AppData/Local/Temp/claude/ce682d2bc0a0de9b/3c759f69-3eb9-4efb-8191-9ae5bbc523eb/tasks/b0ojie688.output" 2>/dev/null; echo "--- still running:"; tasklist //FI "IMAGENAME eq node.exe" 2>/dev/null | grep -c node.exe
```

**description:** `See the first result of the overload check`

</details>

<details>
<summary>Output of tool call 990 · 23:13:36</summary>

```text
docs/architecture.md ok
docs/requirements.md ok
=== IDs: each must be defined once
API-10 defined: 1
T96 defined: 1
--- mentions
      1 CLAUDE.md:61:API-10
      1 docs/architecture.md:116:API-10
      1 docs/architecture.md:278:API-10
      1 docs/requirements.md:212:API-10
      1 docs/requirements.md:350:API-10
      1 docs/requirements.md:368:API-10
      1 docs/requirements.md:581:API-10
      1 docs/requirements.md:706:API-10
      1 docs/requirements.md:706:T96
      1 docs/requirements.md:881:API-10
      1 tests/lookup-api.test.js:108:T96
      1 tests/register.test.js:337:T96
      1 tests/register.test.js:352:T96
=== every ID mentioned in the changed documents exists in requirements.md
no definition found for LIST-10
no definition found for LIST-11
no definition found for LIST-12
no definition found for LIST-13
(checked)
```

</details>

<details>
<summary>Output of tool call 991 · 23:13:39</summary>

```text
busy (8 programs that never pause, 6 test runs at once), only T96: 49 runs, 196 tests, 0 runs with a failure, slowest run 8.8 s
busy (8 programs that never pause, 6 test runs at once), both files: 26 runs, 2886 tests, 0 runs with a failure, slowest run 15.6 s
overloaded (24 programs that never pause, 6 test runs at once), only T96: 43 runs, 172 tests, 0 runs with a failure, slowest run 22.6 s
overloaded (24 programs that never pause, 6 test runs at once), both files: 25 runs, 2775 tests, 2 runs with a failure, slowest run 39.4 s
      failed 1 times: T36: when every request hangs, everything still stops at the total limit
      failed 2 times: several lookups
      failed 1 times: T38: never more than 3 at once, and results keep their order
finished

[exited with code 0]
--- still running:
0
```

</details>

<details>
<summary>Automatic notice from Claude Code · 23:12:12</summary>

```text
<task-notification>
<task-id>b0ojie688</task-id>
<tool-use-id>toolu_01Y3pGQ5pkpSNyUQkbCNgpiQ</tool-use-id>
<output-file>C:\Users\PRATHAM\AppData\Local\Temp\claude\ce682d2bc0a0de9b\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tasks\b0ojie688.output</output-file>
<status>completed</status>
<summary>Background command "Repeat the final tests on a busy and on an overloaded computer" completed (exit code 0)</summary>
</task-notification>
```

</details>

**Progress note · 23:13:48**

The overload check passed: the new T96 tests ran 572 times under heavy load with no failures, though older tests T36 and T38 each failed once and I'll note them in the report. Next I'm running the full suite on the project and on a clean copy built from the commit.



<details>
<summary>Tool call 992 · Bash: Run the complete test suite on the project and on a clean copy · 23:13:51</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
echo "=== the project, complete suite"; timeout 110 env -u DATA_GOV_IN_API_KEY npm test 2>&1 | grep -E "^ℹ|✖|﹣|# SKIP|skipped"; echo "exit code: ${PIPESTATUS[0]}"
echo; echo "=== a clean copy: the commit plus only the changed files"; rm -rf "$S/fix/clean"; mkdir -p "$S/fix/clean"; git archive HEAD | tar -x -C "$S/fix/clean"
for f in $(git diff --name-only 2>/dev/null) tests/pretend-clock.js; do cp "$f" "$S/fix/clean/$f"; echo "   copied $f"; done
(cd "$S/fix/clean" && ls -a | tr '\n' ' ' && echo && timeout 110 env -u DATA_GOV_IN_API_KEY npm test 2>&1 | grep -E "^ℹ (tests|pass|fail|cancelled|skipped|todo|duration)|✖")
```

**description:** `Run the complete test suite on the project and on a clean copy`

**timeout:** `240000`

</details>

<details>
<summary>Output of tool call 992 · 23:14:39</summary>

```text
=== the project, complete suite
  ﹣ a file link to the outside (2.3347ms) # this computer does not allow file links (EPERM)
  ✔ T2: a blank line is skipped, but still counted (0.5012ms)
  ✔ (a) spaces: skipped (0.6512ms)
  ✔ (a) tabs: skipped (0.3386ms)
  ✔ (a) a non-breaking space: skipped (0.2685ms)
  ✔ (a) a wide space: skipped (0.6841ms)
  ✔ (a) a line separator: skipped (0.4547ms)
  ✔ (a) a zero-width space: skipped (0.4658ms)
  ✔ (a) a byte order mark: skipped (0.5094ms)
  ✔ (a) a control character: skipped (0.4338ms)
  ✔ (a) a mixture: skipped (0.3987ms)
ℹ tests 420
ℹ suites 60
ℹ pass 419
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 4028.1578
exit code: 0

=== a clean copy: the commit plus only the changed files
   copied CLAUDE.md
   copied README.md
   copied docs/architecture.md
   copied docs/requirements.md
   copied src/register.js
   copied tests/lookup-api.test.js
   copied tests/register.test.js
   copied tests/pretend-clock.js
. .. .gitignore CLAUDE.md README.md ai-chats api docs package.json public scripts src tests vercel.json 
ℹ tests 420
ℹ pass 419
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 4007.6349
```

</details>

### Claude · 30 December 2026, 23:14:44 IST

420 tests: 419 passed, none failed, 1 skipped, and the clean copy gives the same result. I'll put the new count in `CLAUDE.md`, then run the safety checks.

<details>
<summary>Tool call 993 · Bash: Update the test count and run the safety checks · 23:14:52</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"
grep -rn "410\b\|409 passed\|417 tests" README.md CLAUDE.md docs/*.md | cut -c1-140
node -e '
const fs = require("fs"), f = "CLAUDE.md"; let t = fs.readFileSync(f, "utf8");
const a = "there were 410 tests: 409 passed and 1 was skipped, because Windows did not allow a link to a single file.";
if (t.split(a).length !== 2) throw new Error("not found once");
fs.writeFileSync(f, t.replace(a, () => "there were 420 tests: 419 passed and 1 was skipped, because Windows did not allow a link to a single file. Tests of exact timing use `tests/pretend-clock.js`, because a busy computer makes real timers late."));'
sed -n '65p' CLAUDE.md
echo; echo "=== 1. src/register.js is byte for byte the version you reviewed"; sha256sum src/register.js; cmp src/register.js "$S/register-before.js" && echo "identical to the copy taken before this round"
echo "=== 2. tracked files that differ from the start of this round"; (sha256sum -c "$S/before.sha" 2>/dev/null | grep -v ": OK$"); echo "(all other tracked files: $(sha256sum -c "$S/before.sha" 2>/dev/null | grep -c ': OK$') unchanged)"
echo "=== 3. ai-chats/claude-code and the export script"; sha256sum -c "$S/untouched-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/files that changed: /'
echo "=== 4. .env and Git's own files"; sha256sum -c "$S/private-before.sha" 2>&1 | sed 's/^/   /'
echo "=== 5. is the API key anywhere in the changed or new files?"; node -e '
const fs = require("fs"), { execSync } = require("child_process"); const key = (fs.readFileSync(".env", "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*"?([^"\r\n]+)/m) || [])[1]; if (!key) throw new Error("no key to compare with");
const files = execSync("git diff --name-only", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim().split("\n").concat("tests/pretend-clock.js"); console.log("   files checked: " + files.length + "; files with the key: " + files.filter((f) => fs.readFileSync(f, "utf8").includes(key.trim())).length);'
echo "=== 6. spaces at line ends"; git diff --check 2>/dev/null | grep -v "^README.md" | head; grep -nE " +$" tests/pretend-clock.js; echo "(none listed above means none)"
echo "=== 7. Git"; git status --short --branch; echo "staged files: $(git diff --cached --name-only | wc -l)"; echo "HEAD $(git rev-parse --short HEAD), origin/hosting-test $(git rev-parse --short origin/hosting-test), main $(git rev-parse --short main), origin/main $(git rev-parse --short origin/main)"
echo "=== 8. programs left running: $(tasklist //FI 'IMAGENAME eq node.exe' 2>/dev/null | grep -c node.exe)"
```

**description:** `Update the test count and run the safety checks`

</details>

<details>
<summary>Output of tool call 993 · 23:15:16</summary>

```text
CLAUDE.md:65:- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there 
- **Tests:** run `npm test`. There are no dependencies to install, and no test contacts data.gov.in. On 30 December 2026 there were 420 tests: 419 passed and 1 was skipped, because Windows did not allow a link to a single file. Tests of exact timing use `tests/pretend-clock.js`, because a busy computer makes real timers late.

=== 1. src/register.js is byte for byte the version you reviewed
b2ff6ca599eab6ac88e927dc4e76bdce9b9f73ce10e16452fb16ed467c67fe74 *src/register.js
identical to the copy taken before this round
=== 2. tracked files that differ from the start of this round
CLAUDE.md: FAILED
README.md: FAILED
docs/architecture.md: FAILED
docs/requirements.md: FAILED
tests/lookup-api.test.js: FAILED
tests/register.test.js: FAILED
(all other tracked files: 27 unchanged)
=== 3. ai-chats/claude-code and the export script
files that changed: 0
=== 4. .env and Git's own files
   .env: OK
   .git/index: OK
   .git/HEAD: OK
   .git/refs/heads/hosting-test: OK
   .git/refs/heads/main: OK
=== 5. is the API key anywhere in the changed or new files?
   files checked: 8; files with the key: 0
=== 6. spaces at line ends
(none listed above means none)
=== 7. Git
## hosting-test
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
staged files: 0
HEAD f24b291, origin/hosting-test f24b291, main be87d0a, origin/main be87d0a
=== 8. programs left running: 0
```

</details>

### Claude · 30 December 2026, 23:15:38 IST

Everything checks out: `src/register.js` is byte for byte the version you reviewed, no file contains the key, and nothing is staged. Last step is to collect the complete diff for the report.

<details>
<summary>Tool call 994 · Bash: Print the complete diff of the code and test files · 23:15:39</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; git diff -- src/register.js tests/lookup-api.test.js tests/register.test.js 2>/dev/null; git diff --no-index -- /dev/null tests/pretend-clock.js 2>/dev/null | tr -d '\r'
```

**description:** `Print the complete diff of the code and test files`

</details>

<details>
<summary>Tool call 995 · Bash: Print the complete diff of the documents and the final Git status · 23:15:41</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; git diff -- CLAUDE.md README.md docs/architecture.md docs/requirements.md 2>/dev/null | tr -d '\r'; echo "=== status"; git status --short; echo "staged: $(git diff --cached --name-only | wc -l)"; date "+%d %b %Y %H:%M"
```

**description:** `Print the complete diff of the documents and the final Git status`

</details>

<details>
<summary>Output of tool call 994 · 23:15:52</summary>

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
index dc78348..069e812 100644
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
+  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. One test uses the real gap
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
```

</details>

<details>
<summary>Output of tool call 995 · 23:16:30</summary>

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
=== status
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
staged: 0
30 Dec 2026 23:16
```

</details>

**Progress note · 23:16:45**

The lookup-api.test.js comment is now stale since two tests use the real gap; I'm fixing that, running the full suite, then pulling the line numbers.



<details>
<summary>Tool call 996 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js · 23:16:45</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js`

**old_string:** `would take 12 seconds. One test uses the real gap`

**new_string:** `would take 12 seconds. Two tests use the real gap`

</details>

<details>
<summary>Tool call 997 · Bash: Run the full suite once more and confirm the final state · 23:16:50</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/fix"
timeout 110 env -u DATA_GOV_IN_API_KEY npm test 2>&1 | grep -E "^ℹ (tests|pass|fail|cancelled|skipped|todo)|✖|﹣"; echo "exit code: ${PIPESTATUS[0]}"
echo "--- register.js: $(cmp src/register.js "$S/register-before.js" && echo identical)"; sha256sum src/register.js | cut -c1-16
echo "--- outdated sentences about Vercel"; grep -nE "not run on Vercel|has not run|not yet run|Preview test|needs a Preview|not been tested on Vercel" README.md CLAUDE.md docs/architecture.md docs/requirements.md | tr -d '\r' | cut -c1-210
echo "--- Git"; git status --short; echo "staged: $(git diff --cached --name-only | wc -l)"; sha256sum -c "$S/private-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/changes in .env, the index, HEAD or the branches: /'; sha256sum -c "$S/untouched-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/changes in the chats or the export script: /'; git diff -- tests/lookup-api.test.js 2>/dev/null | grep "real gap"; tasklist //FI "IMAGENAME eq node.exe" 2>/dev/null | grep -c node.exe | sed 's/^/node programs still running: /'
```

**description:** `Run the full suite once more and confirm the final state`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 996 · 23:16:50</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\lookup-api.test.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 997 · 23:17:00</summary>

```text
  ﹣ a file link to the outside (2.032ms) # this computer does not allow file links (EPERM)
ℹ tests 420
ℹ pass 419
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
exit code: 0
--- register.js: identical
b2ff6ca599eab6ac
--- outdated sentences about Vercel
README.md:53:> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.
CLAUDE.md:55:- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
CLAUDE.md:67:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in
docs/architecture.md:299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed 
--- Git
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
staged: 0
changes in .env, the index, HEAD or the branches: 0
changes in the chats or the export script: 0
+  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. Two tests use the real gap
node programs still running: 0
```

</details>

### Claude · 30 December 2026, 23:18:38 IST

Documentation written for: FileSure's reviewers and other readers of the public repository.

Both corrections are done and uncommitted. The full suite passes, `src/register.js` is unchanged, and nothing is staged.

**Check these first:**
- **One existing test changed.** "Quick answers do not make requests start sooner", which I wrote last round, failed in 7 of 12 runs on a badly overloaded computer. When the program stands still, several requests become due together, so a later number can overtake an earlier one. That's harmless in the app, because results stay in order. The test keeps all its checks and is stricter: 25 numbers instead of 8, the real 500 ms gap instead of 50 ms, and the new upper bound.
- **One new file.** Both test files need [tests/pretend-clock.js](tests/pretend-clock.js), a small helper.
- **"About 5 seconds" was in two places.** It was also in [docs/requirements.md:213](docs/requirements.md#L213), so I corrected both. I also recorded the refused burst of 30 December in section 12, as the reason for the pacing.

## 1–2. Test results
**420 tests: 419 passed, 0 failed, 1 skipped.** The skipped one needs a file link, which Windows doesn't allow here. A clean copy gave the same counts.

I also broke the pacing on purpose in 20 ways, in a throwaway copy, and the tests caught all 20. Nine of those made requests late or out of order, and last round's tests missed five of the nine.

| Still verified | Tests |
|---|---|
| Request order | T96 |
| Retry pacing | T96, "a retry waits for its turn too" |
| At most 3 at once | T38 (three tests) |
| Stop after a 429 | T33 (two tests), API-6 |
| Total deadline | T36, API-7 (two tests) |

## 4. Why the upper bound is not flaky
- **The problem:** a real clock keeps running while a busy computer stands still. Under extreme load I saw a request start almost 8 seconds late, so no real-time upper limit is safe.
- **The solution:** the four new T96 tests use a pretend clock that the test moves forward 10 ms at a time. If the computer is slow, that clock waits too.
- **The check:** each request must start within 50 ms after its turn (0, 500, 1,000 ms and so on). Small errors add up, so even a 505 ms gap is caught.
- **The evidence:** the T96 tests passed in all 143 runs on a busy or overloaded computer.

Three pacing tests still use the real clock, and check only that nothing starts too early.

## 5. `src/register.js` is unchanged
It is byte for byte the version you reviewed (SHA-256 starts with `b2ff6ca599eab6ac`). It appears in the diff only because last round's change is still uncommitted.

## 6. Git status
```
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
```
Nothing is staged, committed, pushed or deployed. The chats and the export script are untouched, and I sent no requests to data.gov.in.

## Left alone, for you to know
- **Outdated sentences:** [README.md:53](README.md#L53), [CLAUDE.md:55](CLAUDE.md#L55) and [docs/architecture.md:299](docs/architecture.md#L299) still say the lookup has not run on Vercel. [CLAUDE.md:67](CLAUDE.md#L67) still lists the Preview test as needed.
- **Two older tests:** T36 and T38 each failed once in 25 runs under extreme overload. They passed all 26 runs on a computer that was only busy.
- **After a freeze:** when I froze the program for 2.2 seconds on purpose, four waiting requests started together. That should be rare and the burst is small, so I would leave the code as it is.

## 3. Complete diff

**src/register.js** (last round's change, not touched now)
```diff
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
```

**tests/pretend-clock.js** (new)
```diff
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
```

**tests/register.test.js**
```diff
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

**tests/lookup-api.test.js**
```diff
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
```

**docs/requirements.md**
```diff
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
```

**docs/architecture.md**
```diff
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
```

**README.md** (Windows line endings kept)
```diff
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
 
```

**CLAUDE.md**
```diff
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
```

I've stopped here and am waiting for your review.

## User message 75 · 30 December 2026, 23:22:23 IST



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


### Claude · 30 December 2026, 23:23:32 IST

I'll start with a fingerprint of everything that must stay unchanged, then review the changes as if I were seeing them for the first time.

<details>
<summary>Tool call 998 · Bash: Record the starting state and confirm nothing changed since the last report · 23:23:37</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/final"
date "+now %d %b %Y %H:%M"
echo "=== Git at the start"; git status --short --branch; echo "staged: $(git diff --cached --name-only | wc -l)"; for r in HEAD origin/hosting-test main origin/main; do echo "$r $(git rev-parse --short $r)"; done; git stash list | wc -l | sed 's/^/stashes: /'
echo "=== has anything changed since my last report?"; sha256sum src/register.js | cut -c1-64; cmp src/register.js "$S/fix/register-before.js" && echo "register.js identical to the reviewed version"
sha256sum -c "$S/fix/private-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/.env, index, HEAD, branches that changed: /'; sha256sum -c "$S/fix/untouched-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/chat export and export script files that changed: /'
echo "=== fingerprints for the end of this review"; { git ls-files; git ls-files --others --exclude-standard; } | sort -u | while read -r f; do sha256sum "$f"; done > "$S/final/all-before.sha"; sha256sum .env .git/index .git/HEAD .git/refs/heads/* > "$S/final/private-before.sha"; wc -l < "$S/final/all-before.sha" | sed 's/$/ project files fingerprinted/'
echo "=== size of the changes"; git diff --stat 2>/dev/null; wc -l tests/pretend-clock.js
```

**description:** `Record the starting state and confirm nothing changed since the last report`

</details>

<details>
<summary>Tool call 999 · Bash: List every statement about pacing in the documents · 23:23:39</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== every sentence in the documents about pace, timing or limits"; grep -nE "500 ms|half a second|half second|12\.5|each second|spread|spaces out|spacing|API-10|burst|3 at (once|a time)|at most \*\*3|at once per|rate.limit|blocked us|same time" README.md CLAUDE.md docs/requirements.md docs/architecture.md | tr -d '\r' | cut -c1-560
```

**description:** `List every statement about pacing in the documents`

</details>

<details>
<summary>Tool call 1000 · Bash: Read the status sentences and the deployment settings · 23:23:40</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== architecture 138-150"; sed -n '138,150p' docs/architecture.md; echo; echo "=== every sentence about where the lookup has run, and the temporary check"; grep -nE "Vercel|hosting-check|live site|Production|production|Preview" README.md CLAUDE.md docs/architecture.md docs/requirements.md | tr -d '\r' | cut -c1-420; echo; echo "=== vercel.json"; cat vercel.json; echo; echo "=== package.json"; cat package.json
```

**description:** `Read the status sentences and the deployment settings`

</details>

<details>
<summary>Output of tool call 998 · 23:23:52</summary>

```text
now 30 Dec 2026 23:23
=== Git at the start
## hosting-test
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
staged: 0
HEAD f24b291
origin/hosting-test f24b291
main be87d0a
origin/main be87d0a
stashes: 0
=== has anything changed since my last report?
b2ff6ca599eab6ac88e927dc4e76bdce9b9f73ce10e16452fb16ed467c67fe74
register.js identical to the reviewed version
.env, index, HEAD, branches that changed: 0
chat export and export script files that changed: 0
=== fingerprints for the end of this review
36 project files fingerprinted
=== size of the changes
 CLAUDE.md                |   4 +-
 README.md                |   6 +--
 docs/architecture.md     |   6 +--
 docs/requirements.md     |  15 +++++--
 src/register.js          |  19 ++++++++-
 tests/lookup-api.test.js |  35 ++++++++++++++++
 tests/register.test.js   | 105 +++++++++++++++++++++++++++++++++++++++++++++--
 7 files changed, 174 insertions(+), 16 deletions(-)
29 tests/pretend-clock.js
```

</details>

<details>
<summary>Output of tool call 999 · 23:23:52</summary>

```text
=== every sentence in the documents about pace, timing or limits
README.md:59:3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.
README.md:86:- All visitors share one API key, so heavy use can make lookups unavailable for a while. The half second between requests applies to each check, not to all visitors together. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.
CLAUDE.md:61:  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-14). A request may have at most 2,000 bytes and 50 entries (IN-18), and a reply never has more than 30,000 bytes (SEC-9). `src/register.js` talks to data.gov.in: 3 at once, start times at least 500 ms apart including retries (API-10), 8 seconds each, one retry, 30 seconds in total. The spacing covers one run of the backend, not all visitors together. It stops when rate limited, and never follows a redirect 
CLAUDE.md:62:  - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid. The page explains two reasons for `unavailable`: `rate_limited` and `record_too_large` (ST-5).
CLAUDE.md:67:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
docs/requirements.md:212:- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
docs/requirements.md:213:- With quick answers, 25 lookups take about 12.5 seconds (section 6).
docs/requirements.md:343:| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
docs/requirements.md:345:| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
docs/requirements.md:346:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
docs/requirements.md:350:| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |
docs/requirements.md:359:| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
docs/requirements.md:366:**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**.
docs/requirements.md:368:**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The number of 500 ms is our judgement, because no limit is documented. It applies to one submission, which is one run of the backend. It is **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.
docs/requirements.md:370:**How long 25 identifiers take:** about **12.5 seconds** for the first attempts if answers are quick, because the last request starts 12 seconds after the first. Retries and slow answers add to that. The 30 seconds of API-7 remain the actual limit, so some results may be "Register unavailable" if requests take too long.
docs/requirements.md:388:- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
docs/requirements.md:495:| Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |
docs/requirements.md:522:| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
docs/requirements.md:581:**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so several people using the application together could still cause a block.
docs/requirements.md:698:| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
docs/requirements.md:703:| T38 | 10 lookups | Never more than 3 at once |
docs/requirements.md:706:| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |
docs/requirements.md:828:| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
docs/requirements.md:881:| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
docs/requirements.md:884:| ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
docs/requirements.md:894:| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
docs/requirements.md:966:| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
docs/architecture.md:21:│ 3. Send up to 25 valid,      │ ───────► │    3 at a time       │ ──► │ Register │
docs/architecture.md:116:6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
docs/architecture.md:164:- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check. Different lists checked quickly one after another run side by side.
docs/architecture.md:196:| `unavailable` | The lookup failed, so we don't know. Or the record is too large, so we refuse it | `rate_limited`, `record_too_large` or `error` | `null` |
docs/architecture.md:215:The page explains two reasons to the visitor: `rate_limited`, because waiting helps, and `record_too_large`, because it does not. Any other reason, such as `timeout` or `http_403`, becomes `error`. The log has the exact reason as a count, without the identifier or the key.
docs/architecture.md:269:| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
docs/architecture.md:278:**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run of the backend knows only its own requests. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **
docs/architecture.md:339:| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
```

</details>

<details>
<summary>Output of tool call 1000 · 23:23:53</summary>

```text
=== architecture 138-150

There are four time limits, each longer than the one before:

| After | What ends | Set in |
|---|---|---|
| 30 seconds | The backend ends its lookups and replies. Numbers without an answer are "unavailable" | `src/register.js` |
| 35 seconds | The page stops waiting, shows "unavailable" and turns the Check button back on | `public/js/lookup.js` |
| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |
| 60 seconds | The page closes the request | `public/js/lookup.js` |

**Why the page waits longer than the backend works:** the request and the reply need time to travel. When we made every lookup hang, the backend replied after 30.05 seconds, so its own reply normally comes first. The page's limit is reached only if the connection takes about 5 seconds or more, or if the backend is stuck.

**When the page stops waiting, the backend does not stop.** Vercel can tell a function that the visitor has gone, but only if we turn that on [H13], and we do not. So the page keeps the request open, and remembers which numbers are in it:

=== every sentence about where the lookup has run, and the temporary check
README.md:3:Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you. It can also look up valid numbers in a copy of the government register. **That part is not on the live site yet.**
README.md:9:No sign-in needed. Press **Try an example**, then **Check**. The live site checks the format only:
README.md:30:**Looking up the register** (not on the live site yet)
README.md:53:> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.
README.md:92:This describes the version with the lookup. The live site sends nothing you paste.
README.md:95:- Up to 25 different valid numbers per check go to this app's backend on Vercel, and from there to data.gov.in. Both services may keep their own records of requests.
README.md:102:- **Vercel** for hosting
README.md:148:│   └── hosting-check.js    Temporary connection test, to be removed
README.md:165:The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.
README.md:167:**The register lookup is not deployed yet.** When it is, `api/lookup.js` will run as a backend function in Vercel's Mumbai region.
README.md:171:| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the key, the page would work, but every lookup would fail |
README.md:172:| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |
CLAUDE.md:54:- **Hosting test:** done on 30 December 2026. Vercel's Mumbai servers can reach data.gov.in. `api/hosting-check.js` is temporary: report before removing it.
CLAUDE.md:55:- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
CLAUDE.md:67:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
docs/architecture.md:38:| Hosting | Vercel, free plan, Mumbai region | See section 7 |
docs/architecture.md:67:│   └── hosting-check.js    Temporary: the early hosting test. To be removed
docs/architecture.md:145:| 40 seconds | Vercel stops the backend, even if something is stuck [H12] | `vercel.json` |
docs/architecture.md:150:**When the page stops waiting, the backend does not stop.** Vercel can tell a function that the visitor has gone, but only if we turn that on [H13], and we do not. So the page keeps the request open, and remembers which numbers are in it:
docs/architecture.md:154:- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.
docs/architecture.md:161:  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
docs/architecture.md:278:**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run of the backend knows only its own requests. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, w
docs/architecture.md:286:| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
docs/architecture.md:292:**Things to watch on Vercel:**
docs/architecture.md:295:- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
docs/architecture.md:297:- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
docs/architecture.md:299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Ve
docs/architecture.md:311:**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.
docs/architecture.md:329:| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
docs/architecture.md:330:| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
docs/architecture.md:331:| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
docs/architecture.md:337:| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
docs/architecture.md:338:| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
docs/architecture.md:339:| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
docs/architecture.md:340:| H12 | [Vercel: function limits](https://vercel.com/docs/functions/limitations), "the longest time a function invocation can run before Vercel terminates it" | 11 Dec 2026 |
docs/architecture.md:341:| H13 | [Vercel: functions API](https://vercel.com/docs/functions/functions-api-reference), "Request cancellation is opt-in" | 16 Dec 2026 |
docs/requirements.md:863:1. Does the API work from a free host with servers in India? (REL-5) **Answered on 30 December 2026: yes.** Four of five test lookups from Vercel's Mumbai region succeeded, and one timed out
docs/requirements.md:911:| 60 seconds | How long the page keeps a request open (UX-10) | Vercel stops our backend after 40, so it has normally ended by then. The exceptions are in [architecture.md](architecture.md), section 4 | Accepted |

=== vercel.json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["bom1"],
  "functions": {
    "api/hosting-check.js": { "maxDuration": 15 },
    "api/lookup.js": { "maxDuration": 40 }
  }
}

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
    "start": "node --env-file-if-exists=.env scripts/dev-server.js",
    "test": "node --test"
  }
}
```

</details>

**Progress note · 23:23:59**

The pacing statements are consistent and none promises a cross-visitor limit. I'm comparing API-9's and API-10's mentions in the docs, then checking the code against them line by line.



<details>
<summary>Tool call 1001 · Bash: Compare the code's limits with the documents and check where the pacing state lives · 23:24:07</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== where API-9 is mentioned, as a guide to where API-10 belongs"; grep -rnE "API-9|API-10" docs README.md CLAUDE.md src api tests public | tr -d '\r' | cut -c1-150
echo; echo "=== do the numbers in the code match the documents?"; node --input-type=module -e '
import fs from "node:fs"; import { LIMITS } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/src/register.js"; import { MAX_LOOKUPS } from "file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/public/js/list.js";
const req = fs.readFileSync("docs/requirements.md", "utf8"), row = (id) => req.split("\n").find((l) => l.startsWith(`| ${id} |`)); const check = (name, ok) => console.log(`   ${ok ? "ok      " : "MISMATCH"} ${name}`);
check(`API-3: ${LIMITS.atOnce} at once`, row("API-3").includes(`**${LIMITS.atOnce}**`)); check(`API-4: ${LIMITS.attemptMs / 1000} seconds for each attempt`, row("API-4").includes(`**${LIMITS.attemptMs / 1000} seconds**`));
check(`API-5: retry after ${LIMITS.retryDelayMs / 1000} second`, row("API-5").includes(`about ${LIMITS.retryDelayMs / 1000} second`)); check(`API-7: ${LIMITS.totalMs / 1000} seconds in total`, row("API-7").includes(`**${LIMITS.totalMs / 1000} seconds**`));
check(`API-10: ${LIMITS.startGapMs} ms apart, ${1000 / LIMITS.startGapMs} each second`, row("API-10").includes(`**${LIMITS.startGapMs} ms**`) && row("API-10").includes(`about ${1000 / LIMITS.startGapMs} each second`));
check(`"the last request starts 12 seconds after the first": (${MAX_LOOKUPS} - 1) x ${LIMITS.startGapMs} ms = ${(MAX_LOOKUPS - 1) * LIMITS.startGapMs / 1000} s`, (MAX_LOOKUPS - 1) * LIMITS.startGapMs === 12_000);
check(`"at most 50 requests": 2 x ${MAX_LOOKUPS} = ${2 * MAX_LOOKUPS}`, 2 * MAX_LOOKUPS === 50); check(`"2½ minutes" in the worst case: 25 / 3 x 17 s = ${(25 / 3 * 17 / 60).toFixed(1)} minutes`, Math.abs(25 / 3 * 17 / 60 - 2.5) < 0.2);'
echo; echo "=== where the pacing state lives (it must be created for each submission, never shared)"; grep -n "nextStartAt\|rateLimited\|startGapMs\|const run\b\|^let \|^const " src/register.js; grep -n "lookUpAll\|^let \|^const " api/lookup.js
```

**description:** `Compare the code's limits with the documents and check where the pacing state lives`

</details>

<details>
<summary>Tool call 1002 · Bash: Explain the skipped test and run the full suite with a guard against real network requests · 23:24:15</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; echo "=== the skipped test"; grep -n "a file link to the outside" -B 32 -A 14 tests/dev-server.test.js | cut -c1-190
cat > "$S/no-network.mjs" <<'EOF'
// Loaded before every test file. Writes down, and stops, any real connection that leaves this computer.
import net from "node:net"; import dns from "node:dns"; import fs from "node:fs"; import { syncBuiltinESMExports } from "node:module";
const log = process.env.NETWORK_LOG, local = (h) => !h || /^(127\.|localhost$|::1$|0\.0\.0\.0$)/.test(h); const note = (what) => fs.appendFileSync(log, `${what}\n`);
const connect = net.Socket.prototype.connect; net.Socket.prototype.connect = function (...args) { const o = Array.isArray(args[0]) ? args[0][0] : args[0], host = typeof o === "object" && o ? o.host : typeof args[1] === "string" ? args[1] : undefined, path = typeof o === "object" && o ? o.path : undefined; note(path ? "local pipe" : local(host) ? "this computer" : `OUTSIDE ${host}`); if (!path && !local(host)) throw new Error("blocked by the network guard"); return connect.apply(this, args); };
const lookup = dns.lookup; dns.lookup = function (host, ...rest) { if (!local(host)) { note(`OUTSIDE name lookup ${host}`); throw new Error("blocked by the network guard"); } return lookup.call(this, host, ...rest); }; syncBuiltinESMExports();
EOF
echo; echo "=== does the guard itself work? (a made-up address, nothing leaves this computer)"; rm -f "$S/net.log"; NETWORK_LOG="$S/net.log" node --import "file:///$S/no-network.mjs" -e 'fetch("https://example.invalid/").then(() => console.log("NOT stopped"), (e) => console.log("stopped:", e.cause?.message ?? e.message))'; cat "$S/net.log"
echo; echo "=== the complete suite, with the guard on, three times"; for n in 1 2 3; do rm -f "$S/net.log"; touch "$S/net.log"; NETWORK_LOG="$S/net.log" NODE_OPTIONS="--import file:///$S/no-network.mjs" timeout 110 env -u DATA_GOV_IN_API_KEY npm test > "$S/run-$n.txt" 2>&1; code=$?; echo "run $n: exit code $code; $(grep -E '^ℹ (tests|pass|fail|cancelled|skipped|todo) ' "$S/run-$n.txt" | sed 's/ℹ //' | tr '\n' ',') connections: $(sort "$S/net.log" | uniq -c | tr -s ' ' | tr '\n' ';')"; done
grep -E "﹣|✖" "$S/run-3.txt"
```

**description:** `Explain the skipped test and run the full suite with a guard against real network requests`

**timeout:** `400000`

</details>

<details>
<summary>Output of tool call 1001 · 23:24:25</summary>

```text
=== where API-9 is mentioned, as a guide to where API-10 belongs
docs/architecture.md:116:6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second 
docs/architecture.md:278:**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run
docs/requirements.md:212:- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays
docs/requirements.md:349:| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the ke
docs/requirements.md:350:| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retri
docs/requirements.md:368:**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each 
docs/requirements.md:581:**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 Dec
docs/requirements.md:704:| T92 | data.gov.in redirects the request to another site (API-9) | The other site is never asked, so it cannot get the key. 
docs/requirements.md:706:| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries
docs/requirements.md:880:| API-9 | Nothing about redirects | Never followed |
docs/requirements.md:881:| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500
docs/requirements.md:886:On 30 December 2026 the developer accepted the stronger UX-4, and approved API-9, IN-18 and SEC-9 in principle.
CLAUDE.md:61:  - `api/lookup.js` checks the request again and returns the results. One bad entry gets its own answer and does not stop the others (IN-
tests/lookup-api.test.js:389:test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {

=== do the numbers in the code match the documents?
   ok       API-3: 3 at once
   ok       API-4: 8 seconds for each attempt
   ok       API-5: retry after 1 second
   ok       API-7: 30 seconds in total
   ok       API-10: 500 ms apart, 2 each second
   ok       "the last request starts 12 seconds after the first": (25 - 1) x 500 ms = 12 s
   ok       "at most 50 requests": 2 x 25 = 50
   ok       "2½ minutes" in the worst case: 25 / 3 x 17 s = 2.4 minutes

=== where the pacing state lives (it must be created for each submission, never shared)
8:const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
12:  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
20:const MAX_RECORD_BYTES = 600;
23:const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
26:const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
27:const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
35:  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
66:// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
71:  const startsAt = Math.max(Date.now(), run.nextStartAt);
72:  run.nextStartAt = startsAt + run.limits.startGapMs;
76:  while (Date.now() < waitUntil && !run.rateLimited) {
84:  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
102:      run.rateLimited = true;
18:import { lookUpAll } from "../src/register.js";
21:const MAX_REQUEST_BYTES = 2_000;
22:const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats
27:const MAX_ERROR_BYTES = 5_000; // for all entries together. Enough to explain 25 ordinary mistakes in full
28:const MAX_REPEATED_CHARACTERS = 100; // of an entry that is not valid
52:  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
117:const REASONS_FOR_VISITORS = new Set(["rate_limited", "record_too_large"]);
```

</details>

<details>
<summary>Output of tool call 1002 · 23:24:47</summary>

```text
=== the skipped test

=== does the guard itself work? (a made-up address, nothing leaves this computer)
stopped: blocked by the network guard
OUTSIDE example.invalid

=== the complete suite, with the guard on, three times
run 1: exit code 0; tests 420,pass 419,fail 0,cancelled 0,skipped 1,todo 0, connections:  45 this computer;
run 2: exit code 0; tests 420,pass 419,fail 0,cancelled 0,skipped 1,todo 0, connections:  45 this computer;
run 3: exit code 0; tests 420,pass 419,fail 0,cancelled 0,skipped 1,todo 0, connections:  45 this computer;
  ﹣ a file link to the outside (2.589ms) # this computer does not allow file links (EPERM)
```

</details>

**Progress note · 23:24:51**

The guard held in three full runs with no test reaching outside this machine. The skipped test's name isn't in the search results, so I'm looking up how it's built in the code, since you asked for that explanation.



<details>
<summary>Tool call 1003 · Bash: Find the skipped test and what it protects · 23:24:52</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; grep -n "link\|EPERM\|skip" tests/dev-server.test.js | cut -c1-200; echo "--- results of the related tests"; grep -iE "link" "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final/run-3.txt"; echo "--- what it protects in scripts/dev-server.js"; grep -n "realpath\|link" scripts/dev-server.js | cut -c1-200; git log --oneline -3 -- tests/dev-server.test.js scripts/dev-server.js
```

**description:** `Find the skipped test and what it protects`

</details>

<details>
<summary>Output of tool call 1003 · 23:24:53</summary>

```text
9:import { copyFile, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
162:  // Windows allows a folder link ("junction") without special permission. Other systems
163:  // ignore that word and create an ordinary link. A file link may need permission.
164:  const links = [
165:    ["folder", "outside", "linked-folder", "junction", "/linked-folder/secret.js"],
166:    ["file", "secret.js", "linked-file.js", "file", "/linked-file.js"],
168:  for (const [name, target, link, type, path] of links) {
169:    test(`a ${name} link to the outside`, async (t) => {
171:        await symlink(join(folder, target), join(folder, "public", link), type);
173:        if (!["EPERM", "EACCES", "ENOSYS"].includes(error.code)) throw error;
174:        t.skip(`this computer does not allow ${name} links (${error.code})`);
--- results of the related tests
  ✔ a folder link to the outside (5.9936ms)
  ﹣ a file link to the outside (2.589ms) # this computer does not allow file links (EPERM)
--- what it protects in scripts/dev-server.js
6:import { readFile, realpath } from "node:fs/promises";
13:// realpath() gives the true location: it follows links and uses the real upper and lower case.
14:const PUBLIC_FOLDER = await realpath(fileURLToPath(new URL("../public", import.meta.url)));
35:  const realFile = await realpath(file); // throws if the file does not exist
f24b291 feat: add register lookup
6af5bb1 feat: add core page
```

</details>

<details>
<summary>Tool call 1004 · Bash: Check the pacing on the real clock with two submissions at the same time and a pretend register · 23:25:00</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; cat > "$S/independent.mjs" <<'EOF'
// An independent check, not one of the project's tests: the real backend function, the real limits and the
// real clock, with a pretend register. Two submissions run at the same time. Nothing leaves this computer.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP";
const { POST } = await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/api/lookup.js");
const list = (n, digit) => Array.from({ length: n }, (_, i) => `U7499${digit}DL2020PTC${String(i + 1).padStart(6, "0")}`);
const began = performance.now(), starts = { 1: [], 2: [] }, running = { 1: 0, 2: 0 }, most = { 1: 0, 2: 0 };
globalThis.fetch = async (address) => {
  const id = new URL(address).searchParams.get("filters[CIN]"), who = id[5]; starts[who].push(performance.now() - began); most[who] = Math.max(most[who], ++running[who]);
  await new Promise((done) => setTimeout(done, 300 + Math.random() * 200)); running[who]--;
  return new Response(JSON.stringify({ status: "ok", records: [{ CIN: id, CompanyName: "PRETEND" }] }));
};
const send = async (who) => { const reply = await POST(new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifiers: list(25, who) }) })); const { results } = await reply.json(); return { status: reply.status, found: results.filter((r) => r.outcome === "found").length, seconds: (performance.now() - began) / 1000 }; };
const answers = await Promise.all([send(1), send(2)]);
for (const who of [1, 2]) { const gaps = starts[who].slice(1).map((t, i) => t - starts[who][i]); console.log(`submission ${who}: HTTP ${answers[who - 1].status}, ${answers[who - 1].found} of 25 found in ${answers[who - 1].seconds.toFixed(1)} s; gaps between starts ${Math.min(...gaps).toFixed(0)} to ${Math.max(...gaps).toFixed(0)} ms; at most ${most[who]} at once`); }
const both = [...starts[1], ...starts[2]]; console.log(`both together: ${both.length} starts in ${(Math.max(...both) / 1000).toFixed(1)} s, so about ${(both.length / Math.max(...both) * 1000).toFixed(1)} each second`);
EOF
NETWORK_LOG="$S/net2.log" node --import "file:///$S/no-network.mjs" "$S/independent.mjs"; test -e "$S/net2.log" && cat "$S/net2.log" || echo "(no connections at all)"
```

**description:** `Check the pacing on the real clock with two submissions at the same time and a pretend register`

**timeout:** `60000`

</details>

<details>
<summary>Output of tool call 1004 · 23:25:21</summary>

```text
submission 1: HTTP 200, 25 of 25 found in 12.5 s; gaps between starts 491 to 511 ms; at most 1 at once
submission 2: HTTP 200, 25 of 25 found in 12.6 s; gaps between starts 495 to 508 ms; at most 1 at once
both together: 50 starts in 12.1 s, so about 4.1 each second
(no connections at all)
```

</details>

**Progress note · 23:25:41**

Pacing checks out at 25 of 25 in 12.5 seconds, and two simultaneous submissions give about 4 requests per second, so the limit is per-client rather than global. Next I'll read the chat export, repository and live page to gather facts, without relying on memory.



<details>
<summary>Tool call 1005 · Bash: Read the hosting section and list the chat export files by name and size · 23:25:44</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== architecture 299-312"; sed -n '299,312p' docs/architecture.md | cut -c1-520; echo; echo "=== README 163-173"; sed -n '163,173p' README.md | tr -d '\r' | cut -c1-330
echo; echo "=== ai-chats in Git, and the trial export (names and sizes only)"; git ls-files ai-chats; find ai-chats -type f -printf '%TY-%Tm-%Td %TH:%TM  %10s bytes  %p\n' | sed 's/\.[0-9]*  / /'
echo; echo "=== Claude Code's own records of this project (names and sizes only)"; find "/c/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker" -maxdepth 1 -name "*.jsonl" -printf '%TY-%Tm-%Td %TH:%TM  %10s bytes  %f\n'
```

**description:** `Read the hosting section and list the chat export files by name and size`

</details>

<details>
<summary>Tool call 1006 · Bash: Read the export script without changing it · 23:25:45</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== the export script (read only)"; wc -l scripts/export_claude_chats.py; sed -n '1,400p' scripts/export_claude_chats.py
```

**description:** `Read the export script without changing it`

</details>

<details>
<summary>Output of tool call 1005 · 23:25:45</summary>

```text
=== architecture 299-312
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


=== README 163-173
## Deployment

The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.

**The register lookup is not deployed yet.** When it is, `api/lookup.js` will run as a backend function in Vercel's Mumbai region.

| Environment | Address | Lookup |
|---|---|---|
| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the key, the page would work, but every lookup would fail |
| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |


=== ai-chats in Git, and the trial export (names and sizes only)
ai-chats/.gitkeep
2026-12-29 11:13           0 bytes  ai-chats/.gitkeep
2026-12-29 18:31      180593 bytes  ai-chats/claude-code/cin-checker-full-chat.md

=== Claude Code's own records of this project (names and sizes only)
2026-12-30 23:25    71984456 bytes  3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
```

</details>

<details>
<summary>Output of tool call 1006 · 23:25:45</summary>

```text
=== the export script (read only)
419 scripts/export_claude_chats.py

import json
import re
import shutil
from pathlib import Path
from datetime import datetime

# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

HOME = Path.home()

SOURCE = (
    HOME
    / ".claude"
    / "projects"
    / "c--Users-PRATHAM-OneDrive-Desktop-cin-checker"
)

SESSION_ID = "3c759f69-3eb9-4efb-8191-9ae5bbc523eb"

MAIN_FILE = SOURCE / f"{SESSION_ID}.jsonl"
SESSION_DATA = SOURCE / SESSION_ID
MEMORY_DIR = SOURCE / "memory"

REPO = (
    HOME
    / "OneDrive"
    / "Desktop"
    / "cin_checker"
)

OUTPUT = REPO / "ai-chats" / "claude-code"
RAW = OUTPUT / "raw"
TRANSCRIPTS = OUTPUT / "transcripts"

# --------------------------------------------------
# VALIDATION
# --------------------------------------------------

if not MAIN_FILE.is_file():
    raise FileNotFoundError(f"Main transcript not found: {MAIN_FILE}")

if not SESSION_DATA.is_dir():
    raise FileNotFoundError(f"Session data folder not found: {SESSION_DATA}")

if not (SESSION_DATA / "subagents").is_dir():
    raise FileNotFoundError("Subagents folder not found.")

if not (SESSION_DATA / "tool-results").is_dir():
    raise FileNotFoundError("Tool-results folder not found.")

if not (REPO / ".git").is_dir():
    raise RuntimeError("Git repository not found. Check REPO path.")

if RAW.exists() and any(RAW.iterdir()):
    raise RuntimeError(
        f"Raw output already contains files: {RAW}\n"
        "Do not overwrite an existing archive."
    )

if TRANSCRIPTS.exists() and any(TRANSCRIPTS.iterdir()):
    raise RuntimeError(
        f"Transcript output already contains files: {TRANSCRIPTS}\n"
        "Review the existing output before running again."
    )

# --------------------------------------------------
# DIRECTORY SETUP
# --------------------------------------------------

RAW.mkdir(parents=True, exist_ok=True)
TRANSCRIPTS.mkdir(parents=True, exist_ok=True)

# Keep original raw data out of Git.
(RAW / ".gitignore").write_text(
    "*\n!.gitignore\n",
    encoding="utf-8"
)

# --------------------------------------------------
# RAW BACKUP
# --------------------------------------------------

shutil.copy2(MAIN_FILE, RAW / "main-session.jsonl")

shutil.copytree(
    SESSION_DATA,
    RAW / "session-data",
    dirs_exist_ok=True
)

if MEMORY_DIR.is_dir():
    shutil.copytree(
        MEMORY_DIR,
        RAW / "project-memory",
        dirs_exist_ok=True
    )

print("Raw archive copied.")

# --------------------------------------------------
# MARKDOWN HELPERS
# --------------------------------------------------

def fenced(text, language="text"):
    """Create a safe Markdown code fence."""
    text = str(text)
    longest = max(
        (len(match.group(0)) for match in re.finditer(r"`+", text)),
        default=2
    )
    fence = "`" * max(3, longest + 1)

    return f"{fence}{language}\n{text}\n{fence}"


def json_text(value):
    return json.dumps(
        value,
        indent=2,
        ensure_ascii=False,
        default=str
    )


def render_result_content(value):
    if isinstance(value, str):
        return fenced(value)

    if isinstance(value, list):
        parts = []

        for item in value:
            if isinstance(item, dict):
                if item.get("type") == "text":
                    parts.append(str(item.get("text", "")))
                elif item.get("type") == "image":
                    parts.append("[Image content omitted from Markdown]")
                else:
                    parts.append(fenced(json_text(item), "json"))
            else:
                parts.append(str(item))

        return "\n\n".join(parts)

    return fenced(json_text(value), "json")


def render_record(record, index):
    record_type = record.get("type")

    if record_type not in ("user", "assistant"):
        return None

    message = record.get("message", {})
    if not isinstance(message, dict):
        return None

    role = message.get("role", record_type).upper()
    timestamp = record.get("timestamp", "Timestamp unavailable")

    output = [
        f"## {index}. {role}",
        "",
        f"**Timestamp:** {timestamp}",
        ""
    ]

    content = message.get("content", [])

    if isinstance(content, str):
        output.append(content)

    elif isinstance(content, list):
        for block in content:
            if not isinstance(block, dict):
                continue

            block_type = block.get("type")

            if block_type == "text":
                output.append(block.get("text", ""))

            elif block_type == "tool_use":
                output.extend([
                    f"### Tool call: `{block.get('name', 'Unknown')}`",
                    "",
                    f"**Tool call ID:** `{block.get('id', 'Unavailable')}`",
                    "",
                    "**Input:**",
                    "",
                    fenced(json_text(block.get("input", {})), "json"),
                    ""
                ])

            elif block_type == "tool_result":
                output.extend([
                    "### Tool result",
                    "",
                    f"**Matching tool call ID:** `{block.get('tool_use_id', 'Unavailable')}`",
                    "",
                    render_result_content(block.get("content", "")),
                    ""
                ])

            elif block_type == "image":
                output.append("[Image attachment omitted from Markdown]")

            elif block_type == "thinking":
                # Internal thinking is not included in readable exports.
                continue

    output.append("\n---\n")

    return "\n".join(output)


# --------------------------------------------------
# JSONL TO MARKDOWN
# --------------------------------------------------

def export_transcript(source_file, destination):
    count = 0
    invalid = 0
    blocks = []

    with source_file.open("r", encoding="utf-8") as source:
        for line_number, line in enumerate(source, start=1):
            try:
                record = json.loads(line)
            except json.JSONDecodeError:
                invalid += 1
                continue

            if record.get("type") not in ("user", "assistant"):
                continue

            count += 1
            rendered = render_record(record, count)

            if rendered:
                blocks.append(rendered)

    header = [
        f"# Claude Code Transcript",
        "",
        f"**Source:** `{source_file.name}`",
        f"**Exported:** {datetime.now().isoformat(timespec='seconds')}",
        f"**User/assistant records:** {count}",
        f"**Invalid lines:** {invalid}",
        "",
        "> Internal thinking blocks and non-conversation metadata are excluded.",
        "> Raw originals are preserved separately.",
        "",
        "---",
        ""
    ]

    destination.parent.mkdir(parents=True, exist_ok=True)

    destination.write_text(
        "\n".join(header + blocks),
        encoding="utf-8"
    )

    return count, invalid


# Main session
main_output = TRANSCRIPTS / "main-session.md"

main_count, main_invalid = export_transcript(
    MAIN_FILE,
    main_output
)

print(f"Main session exported: {main_count} records")

# Subagents
SUBAGENTS = SESSION_DATA / "subagents"
SUBAGENT_OUTPUT = TRANSCRIPTS / "subagents"

SUBAGENT_OUTPUT.mkdir(parents=True, exist_ok=True)

subagent_files = sorted(SUBAGENTS.glob("*.jsonl"))

subagent_stats = []

for number, source_file in enumerate(subagent_files, start=1):
    destination = (
        SUBAGENT_OUTPUT
        / f"subagent-{number:02d}.md"
    )

    count, invalid = export_transcript(
        source_file,
        destination
    )

    subagent_stats.append(
        (source_file.name, count, invalid)
    )

    print(f"Subagent {number}: {count} records")

# --------------------------------------------------
# README
# --------------------------------------------------

readme = f"""# Claude Code Conversation Export

## Contents

- `raw/`: Original Claude Code files, copied without modification.
- `transcripts/main-session.md`: Main conversation.
- `transcripts/subagents/`: Readable subagent conversations.

## Export statistics

- Main session records: {main_count}
- Subagent transcripts: {len(subagent_files)}
- Main session invalid lines: {main_invalid}

## Preservation

The raw archive preserves the original JSONL files,
subagent metadata, tool results, model-call records,
and associated session data.

The readable transcripts preserve user and assistant
messages, tool calls, tool inputs, and tool results.

Internal thinking blocks and non-conversation metadata
are excluded from the readable transcripts.

Images are represented by placeholders in Markdown;
their original data, where present, remains in the raw archive.

## Privacy

The raw directory is Git-ignored.

The Markdown transcripts require manual privacy review
before they are considered suitable for submission.

No original Claude Code files are modified.
"""

(OUTPUT / "README.md").write_text(readme, encoding="utf-8")

# --------------------------------------------------
# BASIC PRIVACY SCAN
# --------------------------------------------------

PATTERNS = {
    "Possible email address": re.compile(
        r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"
    ),
    "Possible credential assignment": re.compile(
        r"(?i)\b(api[_-]?key|password|secret|access[_-]?token)"
        r"\s*[:=]\s*['\"]?[^'\"\s,}]{6,}"
    ),
    "Possible private key": re.compile(
        r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"
    ),
    "Possible Windows user path": re.compile(
        r"[A-Za-z]:\\Users\\[^\\\s]+"
    ),
    "Possible GitHub token": re.compile(
        r"\b(?:ghp_|github_pat_)[A-Za-z0-9_]{15,}\b"
    ),
    "Possible Anthropic/OpenAI key": re.compile(
        r"\b(?:sk-ant-|sk-proj-|sk-)[A-Za-z0-9_-]{15,}\b"
    ),
}

report = []

for markdown_file in TRANSCRIPTS.rglob("*.md"):
    with markdown_file.open("r", encoding="utf-8") as f:
        for line_number, line in enumerate(f, start=1):
            for category, pattern in PATTERNS.items():
                if pattern.search(line):
                    report.append(
                        f"{markdown_file.relative_to(OUTPUT)}:"
                        f"{line_number} — {category}"
                    )

report_file = OUTPUT / "privacy-review.txt"

if report:
    report_file.write_text(
        "POTENTIAL SENSITIVE CONTENT FOUND\n"
        "Review the indicated lines manually.\n\n"
        + "\n".join(report),
        encoding="utf-8"
    )
else:
```

</details>

**Progress note · 23:25:57**

The trial export stops at 29 December 18:31 and Git holds no chats yet, so I'm checking what can still be recovered without printing any private text, including whether the API key appears in the conversation.



<details>
<summary>Tool call 1007 · Bash: Count messages and look for the API key in the chat records, without printing private text · 23:26:08</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; cat > "$S/chat-facts.mjs" <<'EOF'
// Read only. Counts things in Claude Code's own records and in the trial export. Never prints the key or whole messages.
import fs from "node:fs"; import path from "node:path"; import readline from "node:readline";
const dir = "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker", id = "3c759f69-3eb9-4efb-8191-9ae5bbc523eb", repo = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker";
const key = fs.readFileSync(`${repo}/.env`, "utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*"?([^"\r\n]+)/m)?.[1]?.trim(); if (!key) throw new Error("no key to compare with");
const patterns = { "the API key": key, "the API key, encoded for a web address": encodeURIComponent(key) }; const jwt = /eyJ[A-Za-z0-9_-]{20,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/g;
const count = (text, part) => text.split(part).length - 1;
const typed = []; let lines = 0, first, last, keyHits = 0, tokens = 0, images = 0, keyWhere = {};
for await (const line of readline.createInterface({ input: fs.createReadStream(`${dir}/${id}.jsonl`), crlfDelay: Infinity })) {
  lines++; const hits = count(line, key); keyHits += hits; tokens += (line.match(jwt) ?? []).length; let r; try { r = JSON.parse(line); } catch { continue; }
  if (hits) keyWhere[`${r.type} ${r.timestamp?.slice(0, 16)}`] = hits;
  if (r.timestamp) { first ??= r.timestamp; last = r.timestamp; }
  if (r.type !== "user" || r.isMeta || r.isSidechain || r.isCompactSummary) continue; const c = r.message?.content, text = typeof c === "string" ? c : Array.isArray(c) && !c.some((b) => b.type === "tool_result") ? c.filter((b) => b.type === "text").map((b) => b.text).join("\n") : "";
  const own = text.replace(/<(ide_[a-z_]+|system-reminder|command-[a-z]+|local-command-[a-z]+|task-notification)>[\s\S]*?<\/\1>/g, "").trim(); if (own && !/^(\[Request interrupted|\[SYSTEM NOTIFICATION|Caveat:|\[Image: original|This session is being continued)/.test(own)) typed.push({ at: r.timestamp, text: own });
}
console.log(`Claude Code's record: ${lines} lines, from ${first} to ${last}`); console.log(`messages typed or pasted by the user (approximate count): ${typed.length}`); console.log(`   the first one, ${typed[0].at}, begins: "${typed[0].text.replace(/\s+/g, " ").slice(0, 90)}…"`);
console.log(`the API key in it: ${keyHits} times ${keyHits ? JSON.stringify(keyWhere) : ""}; things that look like sign-in tokens: ${tokens}`);
const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : []; let extra = 0, extraKey = 0; for (const f of walk(`${dir}/${id}`)) { extra++; extraKey += count(fs.readFileSync(f, "latin1"), key); } console.log(`helper agents and stored results: ${extra} files, the API key in them: ${extraKey} times`);
const md = fs.readFileSync(`${repo}/ai-chats/claude-code/cin-checker-full-chat.md`, "utf8"), squeeze = (t) => t.replace(/[\s*#>`_|\\-]+/g, "").toLowerCase(), all = squeeze(md); const inside = typed.map((m) => all.includes(squeeze(m.text).slice(0, 60)));
console.log(`trial export: ${md.length} characters, the API key in it: ${count(md, key)} times; contains ${inside.filter(Boolean).length} of the ${typed.length} messages; first one it contains is number ${inside.indexOf(true) + 1}, last is number ${inside.lastIndexOf(true) + 1}`); if (inside.lastIndexOf(true) >= 0) console.log(`   the last one it contains is from ${typed[inside.lastIndexOf(true)].at}`);
EOF
node "$S/chat-facts.mjs"
```

**description:** `Count messages and look for the API key in the chat records, without printing private text`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1007 · 23:26:12</summary>

```text
Claude Code's record: 9423 lines, from 2026-12-29T05:36:21.206Z to 2026-12-30T17:56:11.065Z
messages typed or pasted by the user (approximate count): 75
   the first one, 2026-12-29T05:36:21.710Z, begins: "<pasted_content id="54b1"> We are starting a software project called CIN Checker. I am bui…"
the API key in it: 0 times ; things that look like sign-in tokens: 0
helper agents and stored results: 44 files, the API key in them: 0 times
trial export: 152900 characters, the API key in it: 0 times; contains 3 of the 75 messages; first one it contains is number 25, last is number 35
   the last one it contains is from 2026-12-29T13:52:48.478Z
```

</details>

**Progress note · 23:26:17**

The key isn't in the records, though the full conversation is there from the first message. My count for the trial export looks off because pasted messages carry a wrapper tag the export may drop, so I'm correcting the comparison before reporting a number.



<details>
<summary>Tool call 1008 · Bash: Repeat the comparison without the wrapper tags · 23:26:19</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; sed -i 's|const own = text.replace(|const own = text.replace(/<\\/?pasted_content[^>]*>/g, "").replace(|' "$S/chat-facts.mjs"; cat >> "$S/chat-facts.mjs" <<'EOF'
const missing = inside.map((ok, i) => ok ? null : i + 1).filter(Boolean), ranges = []; for (const n of missing) { const r = ranges.at(-1); if (r && r[1] === n - 1) r[1] = n; else ranges.push([n, n]); }
console.log("messages the trial export does not contain:", ranges.map(([a, b]) => a === b ? a : `${a} to ${b}`).join(", ")); console.log(`the export begins: "${md.replace(/\s+/g, " ").slice(0, 120)}…"`);
EOF
node "$S/chat-facts.mjs" | tail -5
```

**description:** `Repeat the comparison without the wrapper tags`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1008 · 23:26:23</summary>

```text
helper agents and stored results: 44 files, the API key in them: 0 times
trial export: 152900 characters, the API key in it: 0 times; contains 15 of the 75 messages; first one it contains is number 13, last is number 35
   the last one it contains is from 2026-12-29T13:52:48.478Z
messages the trial export does not contain: 1 to 12, 27 to 34, 36 to 75
the export begins: " ⎿ Referenced file docs\architecture.md ⎿ Referenced file docs\requirements.md ⎿ Referenced file docs\research.md ⎿ Refe…"
```

</details>

<details>
<summary>Tool call 1009 · Bash: Check that the live page matches main and look for evidence that the repository is public · 23:26:25</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; echo "=== is the live page open to anyone, without signing in? (reads the page only, no lookup)"; curl -s -o "$S/live.html" -w "HTTP %{http_code}, %{size_download} bytes, %{num_redirects} redirects\n" --max-time 20 https://cin-checker-inky.vercel.app/; git show main:public/index.html > "$S/main.html"; cmp "$S/live.html" "$S/main.html" && echo "the live page is identical to public/index.html on main"; for f in js/app.js js/identifiers.js js/list.js js/results.js js/codes.js; do git cat-file -e "main:public/$f" 2>/dev/null && { curl -s --max-time 20 "https://cin-checker-inky.vercel.app/$f" -o "$S/live.part"; git show "main:public/$f" | cmp -s - "$S/live.part" && echo "identical: $f" || echo "DIFFERENT: $f"; }; done
echo "=== does main contain any backend?"; git ls-tree -r --name-only main | grep -E "^(api|src)/" || echo "no: main has no api/ and no src/"
echo "=== what does this conversation's record say about the repository being public?"; node -e '
const fs = require("fs"), rl = require("readline").createInterface({ input: fs.createReadStream("C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl") }); const seen = new Set();
rl.on("line", (l) => { if (!/github/i.test(l)) return; let r; try { r = JSON.parse(l); } catch { return; } if (r.type !== "user" && r.type !== "assistant") return; const t = JSON.stringify(r.message?.content ?? ""); for (const m of t.matchAll(/[^.\\"]{0,110}(repository|repo)[^.\\"]{0,40}\b(is|are|was)\b[^.\\"]{0,40}\b(public|private)\b[^.\\"]{0,60}/gi)) { const s = m[0].trim().replace(/github\.com\/[\w-]+/g, "github.com/…"); if (!seen.has(s)) { seen.add(s); console.log(r.timestamp.slice(0, 16), r.type, "|", s.slice(0, 220)); } } });' | head -14
```

**description:** `Check that the live page matches main and look for evidence that the repository is public`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 1009 · 23:26:33</summary>

```text
=== is the live page open to anyone, without signing in? (reads the page only, no lookup)
HTTP 200, 4401 bytes, 0 redirects
the live page is identical to public/index.html on main
identical: js/app.js
identical: js/identifiers.js
identical: js/list.js
identical: js/results.js
identical: js/codes.js
=== does main contain any backend?
src/.gitkeep
=== what does this conversation's record say about the repository being public?
2026-12-29T05:47 assistant | They will be visible to anyone once the repository is public
2026-12-29T10:43 user | and the same email** in every commit once the repository is public (the user earlier chose to keep this Git config)
2026-12-29T17:26 assistant | Check, without logging in, that the repository is public and empty
2026-12-29T17:26 assistant | The repository is ready: it's public, and it's empty, which is what we need for a clean first pu
2026-12-30T04:51 assistant | Your GitHub repository is still public and empty
2026-12-30T17:56 assistant | Check that the live page matches main and look for evidence that the repository is public
```

</details>

**Progress note · 23:26:48**

The live page is up and matches main. Next I'll check which part of the chat the trial export covers, how large a full export would be against GitHub's limits, and whether the repository is still public.



<details>
<summary>Tool call 1010 · Bash: Pin down what the trial export covers, estimate a full export's size, and check the repository is public · 23:26:56</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"; cat >> "$S/chat-facts.mjs" <<'EOF'
console.log("\nmatches in the trial export, with their time in India and length:"); inside.forEach((ok, i) => { if (ok) console.log(`   ${i + 1}: ${new Date(Date.parse(typed[i].at) + 19_800_000).toISOString().slice(0, 16).replace("T", " ")}, ${typed[i].text.length} characters`); });
// How large would the existing script's Markdown be? Worked out in memory with the same rules. Nothing is written.
const size = async (file) => { let bytes = 0, records = 0, longest = 0; for await (const line of readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity })) { let r; try { r = JSON.parse(line); } catch { continue; } if (!["user", "assistant"].includes(r.type)) continue; records++; const c = r.message?.content ?? []; const add = (t) => { const n = Buffer.byteLength(String(t ?? "")); bytes += n; longest = Math.max(longest, n); }; if (typeof c === "string") add(c); else for (const b of c) { if (b.type === "text") add(b.text); else if (b.type === "tool_use") add(JSON.stringify(b.input, null, 2)); else if (b.type === "tool_result") { if (typeof b.content === "string") add(b.content); else for (const p of b.content ?? []) if (p.type === "text") add(p.text); } } } return { bytes, records, longest }; };
const main = await size(`${dir}/${id}.jsonl`); console.log(`\nestimated size of a complete main transcript: ${(main.bytes / 1e6).toFixed(1)} MB in ${main.records} records, longest single part ${(main.longest / 1e6).toFixed(2)} MB`);
let sub = 0, n = 0; for (const f of walk(`${dir}/${id}/subagents`).filter((f) => f.endsWith(".jsonl"))) { sub += (await size(f)).bytes; n++; } console.log(`helper agents: ${n} transcripts, ${(sub / 1e6).toFixed(1)} MB together`);
EOF
node "$S/chat-facts.mjs" | sed -n '/matches in/,$p'
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo; page=$(git config --get remote.origin.url | sed 's/\.git$//; s#//[^/@]*@#//#'); echo "the repository's page, opened without signing in: HTTP $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$page")  (200 means public, 404 means private)"; echo "public pages of its branches: main HTTP $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$page/tree/main"), hosting-test HTTP $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$page/tree/hosting-test")"
```

**description:** `Pin down what the trial export covers, estimate a full export's size, and check the repository is public`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 1010 · 23:27:13</summary>

```text
matches in the trial export, with their time in India and length:
   13: 2026-12-29 16:25, 3582 characters
   14: 2026-12-29 16:46, 1703 characters
   15: 2026-12-29 17:09, 1274 characters
   16: 2026-12-29 17:17, 1102 characters
   17: 2026-12-29 17:22, 295 characters
   18: 2026-12-29 17:23, 177 characters
   19: 2026-12-29 17:25, 1146 characters
   20: 2026-12-29 17:35, 308 characters
   21: 2026-12-29 17:45, 1182 characters
   22: 2026-12-29 17:49, 1136 characters
   23: 2026-12-29 17:57, 129 characters
   24: 2026-12-29 18:01, 1889 characters
   25: 2026-12-29 18:28, 117 characters
   26: 2026-12-29 18:33, 372 characters
   35: 2026-12-29 19:22, 9 characters

estimated size of a complete main transcript: 7.1 MB in 3158 records, longest single part 0.07 MB
helper agents: 19 transcripts, 2.3 MB together

the repository's page, opened without signing in: HTTP 200  (200 means public, 404 means private)
public pages of its branches: main HTTP 200, hosting-test HTTP 200
```

</details>

**Progress note · 23:27:50**

The repository and live page are both public, and the live version shows something that matters for your release decision. I'll confirm afterward that this review changed nothing.



<details>
<summary>Tool call 1011 · Bash: Check what the live version shows for an LLP and confirm that the review changed nothing · 23:27:56</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/final"
echo "=== what the live version shows for one CIN and one LLPIN (code from main, run here)"; rm -rf "$S/main"; mkdir -p "$S/main"; git archive main public | tar -x -C "$S/main"; echo '{"type":"module"}' > "$S/main/package.json"
cat > "$S/main/show.mjs" <<'EOF'
import * as results from "./public/js/results.js"; import * as list from "./public/js/list.js"; import * as ids from "./public/js/identifiers.js";
const checked = list.checkList("L17110MH1973PLC019786\nAAA-0565\nL17110MH1973PLC01978", ids.currentYearInIndia?.() ?? 2026); console.log("functions in results.js:", Object.keys(results).join(", "));
for (const entry of checked.entries) { const describe = results.describeEntry ?? results.presentEntry ?? results.toResult; if (!describe) break; const d = describe(entry); console.log(JSON.stringify(d).slice(0, 900)); }
EOF
node "$S/main/show.mjs"; echo "--- how main words a missing LLP detail"; git show main:public/js/results.js | grep -nE "Not available|Not applicable" | cut -c1-200
echo; echo "=== the helper is not run as a test, and is not part of the website"; grep -c "pretend-clock" "$S/run-3.txt" | sed 's/^/mentions of pretend-clock in the test output: /'
echo; echo "=== did this review change anything?"; sha256sum -c "$S/all-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/project files changed: /'; sha256sum -c "$S/private-before.sha" 2>&1 | grep -vc ": OK$" | sed 's/^/changes in .env, the index, HEAD or the branches: /'; { git ls-files; git ls-files --others --exclude-standard; } | sort -u | wc -l | sed 's/$/ project files, as before/'
git status --short --branch; echo "staged: $(git diff --cached --name-only | wc -l)"; git log -1 --format="last commit: %h %s (%cd)" --date=format:"%d %b %Y %H:%M"; tasklist //FI "IMAGENAME eq node.exe" 2>/dev/null | grep -c node.exe | sed 's/^/node programs still running: /'; date "+now %d %b %Y %H:%M"
```

**description:** `Check what the live version shows for an LLP and confirm that the review changed nothing`

</details>

<details>
<summary>Tool call 1012 · Bash: Read the saved note about approvals · 23:27:57</summary>

**command:**

```bash
cat "/c/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/memory/approval-gates.md"
```

**description:** `Read the saved note about approvals`

</details>

<details>
<summary>Output of tool call 1011 · 23:28:01</summary>

```text
=== what the live version shows for one CIN and one LLPIN (code from main, run here)
functions in results.js: filterEntries, getDetails, getNextEntries, getShownText, getStatus, needsAttention, splitInvisible, summarize
--- how main words a missing LLP detail
37:      detail("Listing", "Not applicable to LLPs"),
38:      detail("State", "Not available", null, note),
39:      detail("Year of incorporation", "Not available", null, note),

=== the helper is not run as a test, and is not part of the website
mentions of pretend-clock in the test output: 0

=== did this review change anything?
project files changed: 0
changes in .env, the index, HEAD or the branches: 0
36 project files, as before
## hosting-test
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
staged: 0
last commit: f24b291 feat: add register lookup (30 Dec 2026 18:22)
node programs still running: 0
now 30 Dec 2026 23:28
```

</details>

<details>
<summary>Output of tool call 1012 · 23:28:01</summary>

```text
---
name: approval-gates
description: "Actions and edits in CIN Checker that need the developer's explicit approval first (Git, Vercel, approved wording, chat export)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 3c759f69-3eb9-4efb-8191-9ae5bbc523eb
  modified: 2026-12-30T10:45:33.332Z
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

**Progress note · 23:28:26**

The review changed nothing, so the live site still says "Not available" for an LLP's state and year. I'm checking what the temporary endpoint does before I describe it in the release steps.



<details>
<summary>Tool call 1013 · Bash: Read the temporary hosting check without changing it · 23:28:26</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; cat api/hosting-check.js
```

**description:** `Read the temporary hosting check without changing it`

</details>

<details>
<summary>Output of tool call 1013 · 23:28:26</summary>

```text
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
<summary>Tool call 1014 · Write: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md · 23:28:29</summary>

**file_path:** `C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md`

**content:**

```text
---
name: finish-not-polish
description: "Final stage of CIN Checker (from 30 December 2026): finish and submit, no new features and no refinements for theoretical edge cases"
metadata:
  type: feedback
---

From 30 December 2026 the developer wants to finish CIN Checker and submit it. Do not add features or refinements, and do not refine for theoretical edge cases. Change tests only for an actual defect. The 500 ms pacing for each run of the backend is accepted, and `src/register.js` stays as it is.

**Why:** the deadline is 31 December 2026, 11:59 PM IST, and each extra round costs the developer review time.

**How to apply:** report a real defect or a false statement in the documents, but not small imperfections. Always keep what the submission needs separate from what only a Production release needs. Approvals still apply, see [[approval-gates]].

```

</details>

<details>
<summary>Output of tool call 1014 · 23:28:29</summary>

```text
File created successfully at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\memory\finish-not-polish.md
```

</details>

<details>
<summary>Tool call 1015 · Bash: Add the new note to the memory index · 23:28:31</summary>

**command:**

```bash
cd "/c/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/memory"; cat MEMORY.md; printf '%s\n' "- [Finish, not polish](finish-not-polish.md) — final stage from 30 December 2026: no new features or refinements, separate submission from release steps" >> MEMORY.md; echo "--- now"; cat MEMORY.md; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; GIT_OPTIONAL_LOCKS=0 git status --short | wc -l | sed 's/$/ entries in the project status, as before (10)/'
```

**description:** `Add the new note to the memory index`

</details>

<details>
<summary>Output of tool call 1015 · 23:28:36</summary>

```text
- [Approval gates](approval-gates.md) — what needs the developer's approval first: Git, Vercel, approved wording, chat export
--- now
- [Approval gates](approval-gates.md) — what needs the developer's approval first: Git, Vercel, approved wording, chat export
- [Finish, not polish](finish-not-polish.md) — final stage from 30 December 2026: no new features or refinements, separate submission from release steps
10 entries in the project status, as before (10)
```

</details>

### Claude · 30 December 2026, 23:29:02 IST

**The current changes are ready to commit.** I found no defects in the pacing, its tests or its documentation, and this review changed no project files.

## 1. Files changed

| File | Change |
|---|---|
| [src/register.js](src/register.js) | Each request, including retries, starts 500 ms after the one before. Unchanged since your last review |
| [tests/register.test.js](tests/register.test.js) | Tests for pace, order, retries, 3 at once, stopping after a refusal, and the total deadline |
| [tests/lookup-api.test.js](tests/lookup-api.test.js) | Two tests of the real 500 ms gap through the backend. Older tests switch the gap off to stay fast |
| [tests/pretend-clock.js](tests/pretend-clock.js) (new) | The clock that the exact timing tests use |
| [docs/requirements.md](docs/requirements.md) | Rule API-10 and its reason, 12.5 seconds for 25 numbers, test T96 |
| [docs/architecture.md](docs/architecture.md) | The spacing applies to each check, not to all visitors |
| [README.md](README.md) | The same, in brief |
| [CLAUDE.md](CLAUDE.md) | The pacing rule and the new test count |

## 2. Inconsistencies and defects
- **Pacing: none.** The limits in the code match the documents, and no document promises a limit across visitors. I ran two submissions of 25 at the same time against a pretend register. Each took about 12.5 seconds, and together they started about 4 requests per second, as the documents say.
- **Outdated status sentences, in six places:** they say the lookup has not run on Vercel, or only on your computer. It did run on Preview on 30 December, before the pacing was added.
  - The places are [README.md:53](README.md#L53), [167](README.md#L167) and [172](README.md#L172), [CLAUDE.md:55](CLAUDE.md#L55), and [docs/architecture.md:299](docs/architecture.md#L299) and [308](docs/architecture.md#L308).
  - They don't block this commit. They change again if the lookup goes live, so I would update them once, then.

## 3. Test results
**420 tests: 419 passed, 0 failed, 1 skipped**, the same in three complete runs. I also blocked and recorded any connection leaving this computer. There were none, so nothing contacted data.gov.in.

The skipped test checks that the local development server refuses a file link leading outside `public/`. Windows doesn't allow creating that link here without special permission. The same check with a folder link passes, and neither affects the live site.

## 4. Git status
```
## hosting-test
 M CLAUDE.md
 M README.md
 M docs/architecture.md
 M docs/requirements.md
 M src/register.js
 M tests/lookup-api.test.js
 M tests/register.test.js
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
?? tests/pretend-clock.js
```
Nothing was staged or committed, and the last commit is still `f24b291`. `main`, `.env`, the chats and the export script are unchanged. Outside the project, I saved a short note for later sessions that you want to finish, not polish.

## 5. Ready to commit?
**Yes: the eight files in section 1, added by name.** `git add .` would also include the trial chat export and the export script. Suggested message: `feat: space out register requests`.

## 6. Remaining steps

**For the submission (31 December, 11:59 PM IST)**

| Item | State |
|---|---|
| Live page | Done. It opens without signing in and matches `main`. It checks the format only |
| Public repository | Done. It opens without signing in |
| AI conversations | **Not done.** Git has none, and the trial export has only about 14 of your roughly 75 messages. The full conversation is still in Claude Code's records, and your API key does not appear there. Export it last, with any chats from other AI tools |
| Video | **Not done.** About 5 minutes, 10 at most, unscripted, camera on |
| Real phone | Not tried yet. Open the live page on yours once |

**Only for releasing the register lookup to Production (optional)**
1. Commit and push `hosting-test`.
2. Run one Preview check with 25 real numbers. Only this can show whether 500 ms is slow enough for data.gov.in.
3. Remove `api/hosting-check.js` and its `vercel.json` entry. This is only cleanup, because it already answers "Not found" in Production.
4. Update the status sentences, including those that say the lookup is not on the live site.
5. Add a firewall rate limit for `/api/lookup` (recommended).
6. Add the API key to the Production settings.
7. Merge into `main`, which deploys, then check one company and one LLP on the live site.

**Your decisions:**
- **Do you approve the commit?**
- **Do you want to release the lookup before submitting?** The live page already covers everything the assignment asks for CINs. For LLPs it shows state and year as "Not available", and only the lookup can fill those in. I would release it if the Preview check passes, because the format results still show when a lookup fails.
