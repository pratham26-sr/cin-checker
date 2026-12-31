# CIN Checker project setup, part 4

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 29 December 2026, 18:44:51 IST to 29 December 2026, 19:31:02 IST |
| Contains | 11 user messages, 24 replies, 55 tool calls |

[All conversations](../README.md) · [Part 3](cin-checker-project-setup-part-03.md) · [Part 5](cin-checker-project-setup-part-05.md)

---

## User message 27 · 29 December 2026, 18:44:51 IST



<pasted_content id="54b1">
We are starting **Phase D — Whole-list handling** of the FileSure CIN Checker take-home project.

## Current project status

- Phase A: CIN validation and decoding — complete.
- Phase B: CIN warnings — complete.
- Phase C: LLPIN validation and entry recognition — complete.
- Latest commit: `2ca654b` — `feat: add LLPIN checks and entry recognition`.
- All 97 tests pass.
- Git working tree should be clean.
- Nothing has been pushed to GitHub or deployed.

## Your task: Phase D investigation and planning ONLY

Do not implement anything yet.

### Step 1: Inspect the project

Read the complete `docs/requirements.md` first.

Then inspect the relevant implementation and tests:

- `public/js/identifiers.js`
- `public/js/codes.js`
- `public/js/app.js`
- `public/js/results.js`
- `api/lookup.js`
- `src/register.js`
- Relevant test files.

Trace the actual input-to-result execution flow.

Explain:
1. How user input currently enters the application.
2. How input is validated and processed.
3. How the frontend communicates with the backend.
4. How the existing 25-item limit works.
5. How register lookups are performed.
6. How results and errors are associated with individual entries.
7. What happens when multiple entries are supplied currently.

Do not assume behaviour based on filenames. Verify it from the code.

### Step 2: Identify Phase D requirements

Investigate whole-list handling, including:

- Multiple input lines.
- Blank lines.
- Leading and trailing whitespace.
- Windows and Unix line endings.
- Preserving input order.
- Duplicate entries.
- Mixed CIN and LLPIN entries.
- Whole-list limits.
- Batch limits.
- Long individual inputs.
- Excessively large total input.
- Individual lookup failures.
- Correct association between each input and its result.

Do not assume this list is exhaustive. Extract all relevant requirements from `docs/requirements.md`.

Distinguish:
- Requirements explicitly documented.
- Existing functionality.
- Missing functionality.
- Ambiguous requirements requiring a decision.

### Step 3: Prepare an implementation plan

Provide:

1. Proposed behaviour and acceptance criteria.
2. Exact files and functions likely to change.
3. Proposed input parsing strategy.
4. Proposed batch-processing strategy.
5. Duplicate-handling strategy.
6. Error-handling strategy.
7. Input-size and batch-limit strategy.
8. Backward-compatibility considerations.
9. Detailed test cases.
10. Regression risks involving Phases A, B and C.

Explain architectural decisions and trade-offs simply.

Avoid unnecessary dependencies, redesigns or unrelated refactoring.

### Strict working rules

- DO NOT write or modify implementation code.
- DO NOT create or modify files.
- DO NOT install dependencies.
- DO NOT commit.
- DO NOT push to GitHub.
- DO NOT deploy.
- DO NOT expose or print API keys or secrets.
- DO NOT start Phase D implementation.

If you discover that the working tree is not clean, report it rather than modifying anything.

## Final response format

Present:

**A. Existing architecture and execution flow**

**B. Current behaviour**

**C. Phase D requirements**

**D. Gaps and ambiguities**

**E. Proposed implementation plan**

**F. Files affected**

**G. Test plan**

**H. Risks and backward compatibility**

**I. Questions requiring approval**

Wait for my explicit approval before implementing anything.

I will review your findings with my JavaScript mentor before authorising implementation.
</pasted_content id="54b1">


### Claude · 29 December 2026, 18:44:53 IST

I'll read the full requirements and check which of the listed files exist. I don't expect all of them to be there.

<details>
<summary>Tool call 177 · Bash: Check the working tree, which files exist and what calls the validation code · 18:44:55</summary>

**command:**

```bash
git status --short --untracked-files=all; git log --oneline -1; echo "--- all project files:"; git ls-files; echo "--- listed files:"; for f in public/js/identifiers.js public/js/codes.js public/js/app.js public/js/results.js api/lookup.js src/register.js public/index.html; do [ -e "$f" ] && echo "exists   $f" || echo "MISSING  $f"; done; echo "--- places that call the checks:"; grep -rnE 'checkIdentifier|checkCin|currentYearInIndia|split\(' --include=*.js public tests api src scripts 2>/dev/null | grep -v '^tests' ; npm test 2>&1 | grep -E '^ℹ (tests|pass|fail)'
```

**description:** `Check the working tree, which files exist and what calls the validation code`

</details>

<details>
<summary>Tool call 178 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 18:44:56</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**limit:** `400`

</details>

<details>
<summary>Tool call 179 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 18:44:57</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `401`

**limit:** `400`

</details>

<details>
<summary>Tool call 180 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 18:44:57</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

</details>

<details>
<summary>Tool call 181 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js · 18:44:58</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js`

**offset:** `185`

</details>

<details>
<summary>Output of tool call 177 · 18:45:57</summary>

```text
?? ai-chats/claude-code/cin-checker-full-chat.md
2ca654b feat: add LLPIN checks and entry recognition
--- all project files:
.gitignore
CLAUDE.md
ai-chats/.gitkeep
docs/.gitkeep
docs/architecture.md
docs/requirements.md
docs/research.md
package.json
public/.gitkeep
public/js/codes.js
public/js/identifiers.js
src/.gitkeep
tests/.gitkeep
tests/identifiers.test.js
--- listed files:
exists   public/js/identifiers.js
exists   public/js/codes.js
MISSING  public/js/app.js
MISSING  public/js/results.js
MISSING  api/lookup.js
MISSING  src/register.js
MISSING  public/index.html
--- places that call the checks:
public/js/identifiers.js:26:// currentYear comes from our own code (see currentYearInIndia), never from the user.
public/js/identifiers.js:28:export function checkCin(original, currentYear) {
public/js/identifiers.js:30:    throw new TypeError("checkCin needs the current year as a whole number");
public/js/identifiers.js:55:export function currentYearInIndia(now = new Date()) {
public/js/identifiers.js:206:// Checks one entry of any kind. Gives the same result as checkCin, plus "kind":
public/js/identifiers.js:208:export function checkIdentifier(original, currentYear) {
public/js/identifiers.js:210:    throw new TypeError("checkIdentifier needs the current year as a whole number");
public/js/identifiers.js:212:  // checkCin already reports NOT_TEXT, so that rule stays in one place.
public/js/identifiers.js:213:  if (typeof original !== "string") return { kind: "UNKNOWN", ...checkCin(original, currentYear) };
public/js/identifiers.js:225:      return { kind: "CIN", ...checkCin(original, currentYear) };
public/js/identifiers.js:248:  return text.split(/\s+/).filter(isComplete).length;
ℹ tests 97
ℹ pass 97
ℹ fail 0
```

</details>

<details>
<summary>Output of tool call 179 · 18:45:58</summary>

```text
401	| `VERY_OLD_YEAR` | The year 1073 is unusually early. Check for a typing mistake. |
402	
403	### Lookup messages
404	
405	| State | Message |
406	|---|---|
407	| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** The copy is not live, and some records are missing. |
408	| Register unavailable | The format is valid, but we could not check the register right now. Try again in a few minutes. |
409	| Register unavailable: rate limited | The format is valid, but the register is receiving too many requests right now. Try again in a few minutes. |
410	| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
411	| Missing details | We found this record, but some details are missing from the register. |
412	
413	### Page behaviour
414	
415	- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
416	- **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
417	- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
418	
419	### Design and first use
420	
421	| ID | Level | Requirement | Source |
422	|---|---|---|---|
423	| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
424	| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
425	| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
426	| DES-4 | MUST | The text box has a visible label and shows an example CIN and LLPIN | [D] |
427	| DES-5 | SHOULD | A "Try an example" button fills in a few sample identifiers | [D] |
428	| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |
429	
430	### Responsive design and mobile use
431	
432	"Responsive" means that the layout adapts to the screen size.
433	
434	| ID | Level | Requirement | Source |
435	|---|---|---|---|
436	| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
437	| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
438	| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
439	| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
440	| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
441	| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |
442	
443	## 11. Security and privacy
444	
445	| ID | Level | Requirement | Source |
446	|---|---|---|---|
447	| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
448	| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
449	| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
450	| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
451	| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
452	| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
453	| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
454	| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
455	
456	## 12. Performance and reliability
457	
458	| ID | Level | Requirement | Source |
459	|---|---|---|---|
460	| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
461	| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
462	| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups | [D] |
463	| REL-4 | MUST | One failed lookup does not affect other results | [D] |
464	| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
465	| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
466	| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
467	| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
468	
469	**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
470	
471	## 13. Out of scope for the MVP
472	
473	- Searching by company name
474	- Foreign company numbers, director numbers (DIN) or GST numbers
475	- Extra register details: capital, address, directors, charges or filings
476	- Live MCA data, scraping, or bypassing any captcha
477	- Paid data providers, including FileSure's API
478	- User accounts, saved history or a database
479	- File upload, or export to CSV or Excel
480	- Automatic correction of identifiers
481	- Decoding the industry code
482	- Caching, until the core application works
483	
484	## 14. Acceptance criteria and test scenarios
485	
486	**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
487	
488	### 14.1 Input
489	
490	| # | Test | Expected result |
491	|---|---|---|
492	| T1 | Empty box, or only spaces and blank lines | "Enter at least one…" message. No lookup |
493	| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order |
494	| T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
495	| T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
496	| T5 | 25 different valid identifiers | All validated and looked up |
497	| T6 | 30 different valid identifiers | 30 results. The first 25 are looked up. The last 5 say "Register not checked — lookup limit reached" and still show decoded CIN details |
498	| T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
499	| T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
500	| T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
501	| T57 | More than 50,000 characters | Clear message. Text kept |
502	| T58 | Time the validation of 500 identifiers, without lookups | Under 1 second. Report the measured time. Missing the target does not block release |
503	| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
504	
505	### 14.2 Validation without the API
506	
507	| # | Input | Expected result |
508	|---|---|---|
509	| T10 | `L17110MH1973PLC01978` | `CIN_LENGTH` only: 20 characters |
510	| T11 | `L17110MH1973PLC0197866` | `CIN_LENGTH` only: 22 characters |
511	| T12 | `X1711OMH19A3PLC019786` | Three errors: listing, industry and year |
512	| T13 | `L17110 MH1973PLC019786` | `CIN_LENGTH` and `CIN_CHARACTERS` |
513	| T14 | `U74999XX2020PTC123456` | Valid, with an unknown state warning |
514	| T15 | `U74999DL2020XYZ123456` | Valid, with an unknown type warning |
515	| T16 | `U74999DL2099PTC123456` | Valid. Year 2099 is kept, with a future year warning |
516	| T62 | `U74999DL1073PTC123456` | Valid. Year 1073 is kept, with a very old year warning |
517	| T17 | A CIN from 2027, at 1:00 AM IST on 1 January 2027 | No future year warning |
518	| T18 | `AAA0565` | `LLPIN_HYPHEN`, suggesting `AAA-0565` |
519	| T19 | `AAA–0565` with a long dash | `LLPIN_HYPHEN` |
520	| T20 | `AA-0565`, `AAA-056`, `AAA-O565` | `LLPIN_FORMAT` for each, naming the part that is wrong and showing what was entered |
521	| T21 | `hello` and `F06315` | "Not recognised" and "foreign company" |
522	| T22 | `L17110MH1973PLC019786, AAA-0565` on one line | `MULTIPLE_ON_LINE` |
523	| T59 | `null`, a number, a list or an object, passed directly to the validation code | `NOT_TEXT`, without crashing. A list holding a valid CIN is also invalid |
524	| T60 | State codes `CT` and `CG` | Both valid. `CT` is Chhattisgarh. `CG` has no state name, and gives an unknown state warning |
525	| T63 | `AAA 0565`, `AAA - 0565` | Invalid. `LLPIN_HYPHEN`, suggesting `AAA-0565`. The original entry is unchanged |
526	| T64 | `L17110MH1973PLC019786 AAA-0565` | `MULTIPLE_ON_LINE` only |
527	| T65 | `F06315` | Labelled "Not supported", with no CIN errors |
528	| T66 | Entries that match several recognition rules | The first matching rule in ID-1 wins |
529	| T61 | `U74999DL2020NPL123456` | Not-for-profit (Section 8) company, always with the note about its source |
530	
531	### 14.3 Lookups with the real API
532	
533	Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
534	
535	| # | Input | Expected result |
536	|---|---|---|
537	| T23 | `L17110MH1973PLC019786` | Found: Reliance Industries Limited, Listed, Maharashtra, 1973, Public |
538	| T24 | `AAA-0565` | Found: Terra Nova Supply Services LLP, Haryana, 2010. Listing "Not applicable". **Not** marked as missing details |
539	| T25 | `U99999MH2020PTC999999` | Not found. Decoded: Unlisted, Maharashtra, 2020, Private limited |
540	| T26 | `ZZZ-9999` | Not found. Name, state and year "Not available" |
541	| T27 | `L27106CT1999PLC013756` | Not found, although the company is real. Wording does not suggest otherwise. State is still decoded as Chhattisgarh |
542	| T28 | `U14107ML2006PTC008239` | Found. Year 2008 from the register, with a note that the CIN says 2006 |
543	| T29 | `U99999DL9999PLC905030` | Found with missing details. Year 9999 is decoded from the CIN, with a future year warning and a note that the register's date is not usable |
544	
545	**T23 also protects against a hidden bug.** A misspelled filter name makes the API return an empty list, which looks the same as "not found" [R 11.7].
546	
547	### 14.4 API failures (simulated)
548	
549	| # | Situation | Expected result |
550	|---|---|---|
551	| T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
552	| T31 | First attempt times out, second succeeds | Record found |
553	| T32 | Empty list | "Not found". Exactly one attempt |
554	| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
555	| T34 | HTTP 403, or no key set | One attempt or none. "Unavailable", without technical details |
556	| T35 | Record returned for a different CIN | Not shown. "Register unavailable" |
557	| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
558	| T37 | Company record with an empty state | Found with missing details. State decoded and labelled |
559	| T38 | 10 lookups | Never more than 3 at once |
560	
561	### 14.5 Security and deployment
562	
563	| # | Test | Expected result |
564	|---|---|---|
565	| T39 | Search the page's files and all browser traffic for the key | Not found |
566	| T40 | Search the logs for the key after a failed lookup | Not found |
567	| T41 | Search the Git history for the key | Not found |
568	| T42 | Send 26 identifiers straight to the backend, skipping the page | Never more than 25 lookups |
569	| T43 | Run T23 and T24 on the **public website** | Same results as on the developer's computer |
570	| T44 | Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist |
571	
572	### 14.6 Mobile and output details
573	
574	| # | Test | Expected result |
575	|---|---|---|
576	| T45 | Open the page 360 pixels wide and check T12, T23 and T24 | No sideways scrolling. Everything is readable and usable |
577	| T46 | Repeat T23 on a real phone, using mobile data | Works |
578	| T47 | Check `AAA-0565` with the API unavailable (simulated) | Valid format, LLP. Listing "Not applicable". Name, state and year "Not available" |
579	| T48 | Compare T23 and T24 with section 8 | All seven details, the name and the status are present, each with its source |
580	| T53 | `AAA-0072` | Found, with status "Strike Off". Still "Valid format". Seen in the third-party mirror only, so confirm it first |
581	| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
582	| T55 | Ask someone who has never seen the page to check a CIN | They succeed without help |
583	
584	### 14.7 Delivery
585	
586	| # | Test | Expected result |
587	|---|---|---|
588	| T49 | Open the public website in a private browser window | Works without signing in to anything |
589	| T50 | Open the GitHub repository in a private browser window | Visible, including `docs/` and `ai-chats/` |
590	| T51 | Open every file in `ai-chats/` | Each is Markdown, shows the developer's own messages in full, and matches its export. Every conversation is included |
591	| T52 | Check the video | Screen and camera are both visible, it is 10 minutes or less, and its link opens without special access |
592	
593	## 15. Delivery requirements
594	
595	| ID | Level | Requirement | Source |
596	|---|---|---|---|
597	| DEL-1 | MUST | The page is online, on a **free host** | [A] |
598	| DEL-2 | MUST | The link opens for anyone, **without signing in** | [A] |
599	| DEL-3 | MUST | All code is pushed to a public GitHub repository | [A] |
600	| DEL-4 | MUST | **Every** AI conversation about this task is included, unedited | [A] |
601	| DEL-5 | MUST | Each conversation is saved as **Markdown (`.md`)** in `ai-chats/`. PDFs and screenshots are not accepted | [A] |
602	| DEL-6 | MUST | Claude.ai and ChatGPT conversations also have share links | [A] |
603	| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
604	| DEL-8 | MUST | Everything is sent through the "Send your work" tab by Thursday 31 December 2026, 11:59 PM IST | [A] |
605	| DEL-9 | MUST | Research and requirements are documented in Markdown | [D] |
606	
607	**Without the AI chats and the video, the project is not reviewed** [A].
608	
609	### AI conversations
610	
611	- **Do not ask an AI to write out the chat.** The assignment treats that as a rewrite [A]. Use an export tool.
612	- Open each file and check that your own messages appear in full [A].
613	- Include conversations with **any** AI tool used for this task, including any used to plan or write prompts [A].
614	- Export last, so the final messages are included [D].
615	- Before publishing, search the files for the API key. **If it is there, do not edit the log.** Revoke or replace the key [D].
616	- The logs contain the developer's email address and Windows username. The developer accepts both becoming public [D].
617	
618	### Video
619	
620	The assignment asks for the story of the project [A]: what you built, how the parts connect, the decisions you made, how you steered the AI, what the AI got wrong, and how you fixed it.
621	
622	**Reading from a script disqualifies the project** [A], so this project will not include one. A few points on paper are allowed.
623	
624	### Build order [D]
625	
626	1. **Core page:** validation and decoding. This covers every assignment detail for CINs.
627	2. **Early hosting test:** put the core page online as soon as it works, and test one API lookup from there.
628	3. **Register integration:** name, status, and LLP state and year.
629	4. **Final deployment and full tests.**
630	
631	### How the project is scored
632	
633	| Area | Points |
634	|---|---|
635	| AI steering | 35 |
636	| System architecture | 20 |
637	| Functionality | 20 |
638	| Presentation | 15 |
639	| Design | 10 |
640	
641	Shortlisted candidates change their own page live, using AI tools. The code should therefore be simple to explain and easy to change.
642	
643	## 16. Decisions
644	
645	### 16.1 Still open
646	
647	| # | Question | Status |
648	|---|---|---|
649	| 1 | **How is the Claude Code conversation exported as Markdown?** (DEL-5) | Open. Try an export tool first. A script that copies the text exactly is the fallback, after asking FileSure whether it is acceptable |
650	
651	### 16.2 Approved proposals
652	
653	The developer approved all 46 proposals on 29 December 2026, with the conditions shown.
654	
655	| # | ID | Proposal | Condition |
656	|---|---|---|---|
657	| 1 | ID-1 | Use a fixed order of rules to tell CINs and LLPINs apart |  |
658	| 2 | IN-8 | Mark repeats with wording such as "Same as line 1" |  |
659	| 3 | IN-9 | Keep the submitted order and show line numbers |  |
660	| 4 | IN-12 | Treat a line over 100 characters as too long, and shorten it on screen | Shortened on screen only. The original is kept |
661	| 5 | IN-13 | Safety limit of 50,000 characters in total |  |
662	| 6 | IN-14 | One bad entry does not stop the others |  |
663	| 7 | IN-15 | The backend enforces the limits too |  |
664	| 8 | CIN-10 | When the length is wrong, show only length and character errors |  |
665	| 9 | CIN-11 | Don't claim to catch typing mistakes |  |
666	| 10 | CIN-13 | Warn for `ULL`, `FLC` and `PLN`, and show no meaning |  |
667	| 11 | CIN-15 | Warn for years before 1850 | Warns only, never rejects |
668	| 12 | CIN-17 | Use Indian time to decide what is a future year |  |
669	| 13 | LLP-2 | If the hyphen is missing, suggest the corrected form |  |
670	| 14 | LLP-3 | If a long dash was used, ask for a plain hyphen |  |
671	| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
672	| 16 | API-8 | Use a record only if its CIN matches the request |  |
673	| 17 | ST-1 | Show "Checking the register…" during lookups |  |
674	| 18 | ST-3 | "Not applicable" does not count as missing |  |
675	| 19 | ST-4 | Show a summary line above the results |  |
676	| 20 | OUT-2 | If a register value is missing, show the decoded one, labelled |  |
677	| 21 | OUT-3 | If the register and CIN disagree, add a note |  |
678	| 22 | OUT-4 | Show the register's class and the decoded type together |  |
679	| 23 | OUT-5 | Ignore register dates that are not real, in the future, or before 1850 | Keep the CIN's year and explain the difference |
680	| 24 | DATA-6 | Show the dataset's publication date from the API | Only if reliable. Not a sign of data coverage |
681	| 25 | UX-1 | Plain messages without technical details |  |
682	| 26 | UX-2 | Suggest 0 or 1 when `O` or `I` appears in a number |  |
683	| 27 | UX-3 | Keep the user's text after submitting |  |
684	| 28 | UX-4 | Prevent sending the same submission twice at once |  |
685	| 29 | UX-5 | Don't rely on colour alone, and support the keyboard |  |
686	| 30 | DES-4 | Label the text box and show example identifiers |  |
687	| 31 | DES-5 | Add a "Try an example" button |  |
688	| 32 | DES-6 | Don't use FileSure's logo or claim to be official |  |
689	| 33 | MOB-2 | No sideways scrolling at 360 pixels wide |  |
690	| 34 | MOB-3 | Results read from top to bottom on narrow screens |  |
691	| 35 | MOB-4 | Wrap long text instead of cutting it off |  |
692	| 36 | MOB-5 | Buttons at least 44 pixels high |  |
693	| 37 | MOB-6 | Text box text at least 16 pixels |  |
694	| 38 | SEC-5 | The backend validates every entry itself |  |
695	| 39 | SEC-6 | Show all input and register text as plain text |  |
696	| 40 | SEC-7 | Don't send registered addresses to the browser |  |
697	| 41 | SEC-8 | Don't store submitted identifiers |  |
698	| 42 | REL-3 | Validate 500 identifiers within 1 second | A target for local validation, not a guarantee |
699	| 43 | REL-4 | One failed lookup does not affect other results |  |
700	| 44 | n/a | Export the AI chats last |  |
701	| 45 | n/a | Search the chats for the API key before publishing. If found, replace the key and leave the chat unedited | Revoke or replace the key. Never edit the chat |
702	| 46 | n/a | The developer's email address and Windows username may appear in the public repository and AI chats | The Git name and email stay as they are, and existing commits are not rewritten |
703	
704	### 16.3 Not yet known
705	
706	1. Does the API work from a free host with servers in India? (REL-5)
707	2. What exact attribution text does the open data licence require? (DATA-7)
708	3. What do `ULL`, `FLC` and `PLN` officially mean?
709	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
710	
711	## 17. Where the assignment and research conflict
712	
713	None of these prevents us from meeting the assignment.
714	
715	| Assignment expects | Research found | How we handle it |
716	|---|---|---|
717	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
718	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
719	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
720	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
721	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
722	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
723	
724	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
725	
726	### Corrections to our own earlier documents
727	
728	| Earlier statement | Original assignment |
729	|---|---|
730	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
731	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
732	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
733	| Chat logs can be any text format | They must be Markdown |
734	
735	## 18. Assignment checklist
736	
737	Every requirement in the original assignment:
738	
739	| Original wording | Covered by | Tests |
740	|---|---|---|
741	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10 | T2, T5, T6 |
742	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
743	| "Company or LLP" | OUT-8 | T47, T48 |
744	| "Listed or unlisted" | Section 8 | T23–T25 |
745	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
746	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
747	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
748	| "Research the CIN format yourself" | research.md | n/a |
749	| "any free host" | DEL-1 | T43 |
750	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
751	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
752	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
753	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
754	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3 | T1, T6, T8, T10–T22, T57 |
755	| "open for anyone, without signing in" | DEL-2 | T49 |
756	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
757	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
758	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
759	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
760	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
761	
```

</details>

<details>
<summary>Output of tool call 180 · 18:45:58</summary>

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
59	│       ├── identifiers.js  Validation and decoding rules (shared with the backend)
60	│       ├── codes.js        Known state and company type codes
61	│       ├── results.js      Combines decoded and register details
62	│       └── app.js          Connects the page: reads input, shows results
63	├── api/
64	│   └── lookup.js           The backend function: checks the request, returns results
65	├── src/
66	│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
67	├── scripts/
68	│   └── dev-server.js       Runs the application on your own computer
69	├── tests/                  Automated tests
70	├── package.json            Project settings and commands. No dependencies
71	└── vercel.json             Hosting region and time limit
72	```
73	
74	- **Why the shared rules are in `public/`:** the browser can only load files from there. The backend can read them too. They contain no secrets.
75	- **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
76	- **Easy to change:** codes, limits and messages are each kept in one place.
77	
78	## 4. Request flow: one example
79	
80	A visitor pastes three lines:
81	
82	```
83	L17110MH1973PLC019786
84	AAA-0565
85	L17110MH1973PLC01978
86	```
87	
88	1. **Split.** The page makes three entries and keeps the original text of each.
89	2. **Validate.** Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
90	3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
91	4. **Request.** The page sends lines 1 and 2 to `/api/lookup`. Line 3 is not sent.
92	5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
93	6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
94	7. **Reply.** It returns only the fields we need, never the key or registered addresses.
95	8. **Combine.** Line 1 gains "Reliance Industries Limited, Active". Line 2 gains "Terra Nova Supply Services LLP, Haryana, 2010, Active". Each value is labelled "From register" or "Decoded from CIN".
96	
97	## 5. The backend request
98	
99	`POST /api/lookup`
100	
101	```json
102	{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
103	```
104	
105	The reply has one outcome for each identifier:
106	
107	| Outcome | Meaning |
108	|---|---|
109	| `found` | A matching record, with name, status, listing, class, state and registration date |
110	| `not_found` | The register answered with no record |
111	| `rate_limited` | The register refused because of too many requests, or this lookup was skipped after that happened |
112	| `unavailable` | The lookup failed for another reason, or ran out of time |
113	| `not_checked` | Past the limit of 25 |
114	
115	**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
116	
117	## 6. What can go wrong
118	
119	| Problem | What happens | Where |
120	|---|---|---|
121	| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
122	| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
123	| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
124	| The API key is missing or wrong | "Unavailable" for visitors, and a clear log message without the key | `register.js` |
125	| A different company's record is returned | Discarded | `register.js` |
126	| Our backend is down | The page keeps its decoded results and shows "unavailable" | `app.js` |
127	| Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
128	| Someone pastes code | Shown as plain text, never run | `app.js` |
129	
130	**Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.
131	
132	## 7. Hosting
133	
134	Checked in each provider's own documentation on 29 December 2026:
135	
136	| Host | Free backend code? | Runs in India? | Verdict |
137	|---|---|---|---|
138	| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
139	| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
140	| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
141	| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
142	| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |
143	
144	**Things to watch on Vercel:**
145	
146	- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
147	- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
148	- **Changing the API key needs a new deployment** to take effect [H10].
149	- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
150	
151	**Not yet proven:** that data.gov.in accepts requests from Vercel's Mumbai servers, and that Vercel correctly includes the shared rules file in the backend function. The early hosting test checks both.
152	
153	## 8. Build steps
154	
155	| Step | Result | Check before continuing |
156	|---|---|---|
157	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
158	| 2 | The page, on a laptop and a phone | It works with no backend |
159	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
160	| 4 | Full register integration | Tests T23–T38 pass |
161	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements |
162	
163	**If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.
164	
165	**The developer needs to provide:** a Vercel account, a public GitHub repository, and the API key entered directly in Vercel's settings.
166	
167	## 9. Testing
168	
169	| Kind | How |
170	|---|---|
171	| Validation rules | Automated, using the examples in the requirements |
172	| API failures | Automated, using **fake** API responses, so tests don't use the shared limit |
173	| Real lookups | A few, run by hand |
174	| Speed | 500 identifiers timed locally, separately from lookups |
175	| Phone, first use and login-free access | By hand |
176	
177	## 10. Sources
178	
179	| Ref | Source | Updated |
180	|---|---|---|
181	| H1 | [Vercel: function duration](https://vercel.com/docs/functions/configuring-functions/duration) | 16 Dec 2026 |
182	| H2 | [Vercel: vercel.json](https://vercel.com/docs/project-configuration/vercel-json), "Hobby plans can select any single region" | 6 Oct 2026 |
183	| H3 | [Vercel: regions](https://vercel.com/docs/regions) and [region settings](https://vercel.com/docs/functions/configuring-functions/region) | 9 and 16 Dec 2026 |
184	| H4 | [Cloudflare: placement](https://developers.cloudflare.com/workers/configuration/placement/) | 22 Dec 2026 |
185	| H5 | [Netlify: function configuration](https://docs.netlify.com/build/functions/optional-configuration/) | n/a |
186	| H6 | [Render: free plan](https://render.com/docs/free) | n/a |
187	| H7 | [Render: regions](https://render.com/docs/regions) | n/a |
188	| H8 | [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) | n/a |
189	| H9 | [Vercel: authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [deployment protection](https://vercel.com/docs/deployment-protection) | 15 Dec and 24 Nov 2026 |
190	| H10 | [Vercel: environment variables](https://vercel.com/docs/environment-variables) | 8 Nov 2026 |
191	
````

</details>

<details>
<summary>Output of tool call 178 · 18:45:58</summary>

```text
1	# CIN Checker: MVP requirements
2	
3	| | |
4	|---|---|
5	| Status | **Approved.** One question about exporting chats is open in section 16.1. 29 December 2026 |
6	| Deadline | 31 December 2026, 11:59 PM IST |
7	| Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
8	
9	This document says **what** the application must do. It does not choose technologies or describe how to build it.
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
34	| Register not checked | We did not try the lookup, because the submission had more than 25 eligible identifiers. This is not a failure and not an answer |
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
115	| IN-2 | MUST | If the input is empty or only spaces, show a message and do nothing else | [A] |
116	| IN-3 | MUST | Ignore blank lines between identifiers | [D] |
117	| IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
118	| IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
119	| IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
120	| IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
121	| IN-8 | MUST | Show a result for **every** submitted line, including duplicates. Mark a repeat, such as "Same as line 1". Never discard duplicates | [D] |
122	| IN-9 | MUST | Show results in the order they were submitted, with line numbers | [D] |
123	| IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
124	| IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
125	| IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
126	| IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
127	| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text | [A] "very long" input, limit [D] |
128	| IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
129	| IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
130	| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly | [D] |
131	
132	### Why lookups are limited to 25 (IN-11)
133	
134	The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
135	
136	- The API needs one request per identifier, and all visitors share one key [R 11.5, 11.14].
137	- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
138	- When the API is healthy, 25 lookups should take about 5 seconds.
139	
140	IN-13 is only a safety limit, to stop an enormous paste from freezing the page.
141	
142	### Notes
143	
144	**Why IN-5 is so narrow:** general "convert to uppercase" functions can change other characters. For example, `ß` becomes `SS`, which changes the length. Digits must be `0`–`9` only, not digits from other scripts.
145	
146	**Why IN-7 is strict:** removing inner spaces could join two identifiers into one. A clear error is safer.
147	
148	## 4. CIN validation
149	
150	The structure comes from an official MCA document [R 10.2]. MCA does not publish the allowed state or type codes there, so unknown codes only give warnings.
151	
152	### 4.1 Errors
153	
154	| ID | Position | Rule | Error code |
155	|---|---|---|---|
156	| CIN-1 | All | Exactly 21 characters | `CIN_LENGTH` |
157	| CIN-2 | All | Only letters `A`–`Z` and digits `0`–`9` | `CIN_CHARACTERS` |
158	| CIN-3 | 1 | `L` or `U` | `CIN_LISTING` |
159	| CIN-4 | 2–6 | 5 digits | `CIN_INDUSTRY` |
160	| CIN-5 | 7–8 | 2 letters | `CIN_STATE` |
161	| CIN-6 | 9–12 | 4 digits | `CIN_YEAR` |
162	| CIN-7 | 13–15 | 3 letters | `CIN_TYPE` |
163	| CIN-8 | 16–21 | 6 digits | `CIN_NUMBER` |
164	
165	All are MUST. Source: [A] "exactly what is wrong", [R 2.1, 10.2] for the rules.
166	
167	- **CIN-9 (MUST) [A]** Report **every** error, not only the first.
168	- **CIN-10 (MUST) [D]** If the length is wrong, report only `CIN_LENGTH` and `CIN_CHARACTERS`. A missing character shifts everything after it, so the other checks would give misleading errors.
169	- **CIN-11 (MUST) [D]** Do not claim to detect typing mistakes. A CIN has no known check digit, so a mistyped CIN can still have a valid format [R 2.1].
170	
171	### 4.2 Warnings
172	
173	These are built in Phase B. Phase A already accepts these CINs as valid.
174	
175	| ID | Condition | Warning code | Source |
176	|---|---|---|---|
177	| CIN-12 | State code is not in table 4.3 | `UNKNOWN_STATE_CODE` | [D] |
178	| CIN-13 | Type code is not in table 4.4, or its meaning is unconfirmed | `UNKNOWN_TYPE_CODE` | [D] |
179	| CIN-14 | Year is in the future | `FUTURE_YEAR` | [D] |
180	| CIN-15 | Year is before 1850. **This only warns, and never rejects a CIN** | `VERY_OLD_YEAR` | [D] |
181	
182	All are MUST.
183	
184	- **CIN-16 (MUST) [D]** Warnings never make an identifier invalid and never prevent a lookup.
185	- **CIN-17 (MUST) [D]** "Future" is judged using the current year **in India (IST)**. Servers often use UTC, which is 5½ hours behind. Without this rule, new CINs would get a false warning in the first hours of 2027.
186	- **CIN-18 (MUST) [D]** Every CIN with a valid format keeps its decoded year as a number, including future years such as 2099 and very old ones such as 1073. The warning explains the problem. The year is never hidden or changed.
187	- **1850 is an assumption.** The oldest CIN year in our sample is 1905 [R 2.5]. The limit is only meant to catch impossible years.
188	
189	### 4.3 Known state codes
190	
191	| Codes | State or UT | Codes | State or UT | Codes | State or UT |
192	|---|---|---|---|---|---|
193	| AN | Andaman & Nicobar Islands | HP | Himachal Pradesh | NL | Nagaland |
194	| AP | Andhra Pradesh | HR | Haryana | OR, OD | Odisha |
195	| AR | Arunachal Pradesh | JH | Jharkhand | PB | Punjab |
196	| AS | Assam | JK | Jammu & Kashmir | PY | Puducherry |
197	| BR | Bihar | KA | Karnataka | RJ | Rajasthan |
198	| CH | Chandigarh | KL | Kerala | SK | Sikkim |
199	| CT | Chhattisgarh | LD | Lakshadweep | TG, TS | Telangana |
200	| DD | Daman & Diu | LH | Ladakh | TN, TZ | Tamil Nadu |
201	| DL, DC | Delhi | MH, PN, MR, ME | Maharashtra | TR | Tripura |
202	| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, UW | Uttar Pradesh |
203	| GA | Goa | MN | Manipur | UR, UT | Uttarakhand |
204	| GJ | Gujarat | MP | Madhya Pradesh | WB, WR | West Bengal |
205	| | | MZ | Mizoram | | |
206	
207	Source: [R 2.3, 11.12].
208	
209	- **`CT` is supported, but not officially confirmed.** A real listed company from Raipur uses it in its CIN, `L27106CT1999PLC013756` [R 11.11], and a published secondary list agrees [R 2.3]. We found no official MCA list of state codes.
210	- **`CG` is treated as unknown.** Only one published list gives it, so it gives a warning and no state is shown.
211	
212	### 4.4 Known company type codes
213	
214	| Code | Meaning shown | Code | Meaning shown |
215	|---|---|---|---|
216	| PTC | Private limited company | SGC | State government company |
217	| PLC | Public limited company | FTC | Private subsidiary of a foreign company |
218	| OPC | One Person Company | GAP | Public guarantee and association company |
219	| NPL | Not-for-profit (Section 8) company | GAT | Private guarantee and association company |
220	| GOI | Union government company | ULT | Private company with unlimited liability |
221	
222	Source: [R 2.4].
223	
224	**`NPL` (MUST) [D]:** the code appears in the register, but its meaning comes from secondary sources only. Whenever the meaning is shown, also show this note: "This meaning comes from secondary sources, not from official data."
225	
226	`ULL`, `FLC` and `PLN` have unconfirmed meanings, so they give a warning and **no meaning is shown**.
227	
228	## 5. LLPIN validation
229	
230	| ID | Level | Rule | Error code | Source |
231	|---|---|---|---|---|
232	| LLP-1 | MUST | Exactly 3 letters, a hyphen, 4 digits | `LLPIN_FORMAT` | [R 3] |
233	| LLP-2 | MUST | If only the hyphen is missing, say so and suggest the corrected form | `LLPIN_HYPHEN` | [D] |
234	| LLP-3 | MUST | If another kind of dash was used, such as `–`, say that a plain hyphen is needed | `LLPIN_HYPHEN` | [D] |
235	| LLP-4 | MUST | Do not decode state, year or anything else from an LLPIN | n/a | [R 3] |
236	| LLP-6 | MUST | If there are spaces in place of the hyphen, or around it, the entry is **invalid**. Say so and suggest the corrected form. Never remove the spaces automatically, and keep the original entry | `LLPIN_HYPHEN` | [D] |
237	| LLP-7 | MUST | For any other LLPIN error, name **every** part that is wrong (the first part, the hyphen, the last part) and show what was actually entered | `LLPIN_FORMAT` | [A] "exactly what is wrong", [D] |
238	
239	### 5.1 LLP details that need a lookup
240	
241	An LLPIN is only a reference number, so most details must come from the register:
242	
243	| Detail | From the LLPIN alone | From the register | If not found or unavailable |
244	|---|---|---|---|
245	| Valid format, and errors | Yes | n/a | Still shown |
246	| Company or LLP | Yes: LLP | n/a | Still shown |
247	| Name | No | Yes | Not available |
248	| State | **No** | Yes | Not available |
249	| Year of incorporation | **No** | Yes, from the registration date | Not available |
250	| Listed/unlisted | No | No. The field is empty for LLPs | Not applicable to LLPs |
251	| Company type | LLP | No. The field is empty for LLPs | LLP |
252	| Status, such as Active | No | Yes | Not available |
253	
254	**LLP-5 (MUST) [D]** "Not available" and "Not applicable" are different. **Not available** means the detail exists but we could not get it. **Not applicable** means LLPs do not have it.
255	
256	### 5.2 Basis
257	
258	This format matched all 146 LLPs in our sample, but **we found no official definition of it**.
259	
260	Suggested corrections are shown to the user, never applied automatically.
261	
262	## 6. API lookup behaviour
263	
264	| ID | Level | Requirement | Source |
265	|---|---|---|---|
266	| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
267	| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
268	| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
269	| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
270	| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
271	| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
272	| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
273	| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
274	
275	**What each API response means:**
276	
277	| Response | Retry once? | Result |
278	|---|---|---|
279	| Success with one matching record | No | Record found |
280	| Success with an empty list | **No** | Not found in the register |
281	| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
282	| Timeout or connection failure | Yes | Register unavailable if the retry fails |
283	| HTTP 500, 502, 503 or 504 | Yes | Register unavailable if the retry fails |
284	| HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
285	| Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
286	
287	**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
288	
289	## 7. Result states
290	
291	Every identifier ends in exactly one state:
292	
293	| State | When | What is shown |
294	|---|---|---|
295	| **Invalid format** | One or more errors | Original entry and every error. No decoded values |
296	| **Not supported** | A foreign company number (ID-2) | Original entry and the explanation in section 10. No lookup |
297	| **Valid format, record found** | A record matched, and every applicable field has a usable value | All fields |
298	| **Valid format, record found with missing details** | A record matched, but an applicable field was blank or impossible | Available fields. Missing ones are labelled |
299	| **Valid format, not found in the available register** | The API answered with an empty list | Decoded CIN details, plus the explanation in section 10 |
300	| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
301	| **Valid format, register unavailable** | The lookup failed, or was stopped by API-6 or API-7 | Decoded CIN details, plus the explanation in section 10 |
302	
303	- **ST-1 (MUST) [D]** While a lookup is running, show "Checking the register…". This is temporary, not a final state.
304	- **ST-2 (MUST) [D]** Never mix up "not found", "unavailable" and "not checked". They mean: the API said no, the API failed, and we never asked.
305	- **ST-5 (MUST) [D]** The backend reports "rate limited" separately from other failures, and the page explains it. Never turn any failure into "not found".
306	- **ST-3 (MUST) [D]** Fields that do not apply to LLPs do not count as missing.
307	- **ST-4 (SHOULD) [D]** Show a summary above the results, such as "30 lines: 22 found, 2 not found, 1 unavailable, 3 not checked, 2 invalid".
308	
309	## 8. Required output fields
310	
311	The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
312	
313	| # | Detail | Company: found | Company: not found or unavailable | LLP: found | LLP: not found or unavailable |
314	|---|---|---|---|---|---|
315	| 1 | Validity | Valid format | Valid format | Valid format | Valid format |
316	| 2 | Exact error reason | None | None | None | None |
317	| 3 | Company or LLP | Company | Company | LLP | LLP |
318	| 4 | Listed/unlisted | Register | Decoded | Not applicable to LLPs | Not applicable to LLPs |
319	| 5 | State | Register | Decoded, if the code is known | Register | Not available |
320	| 6 | Year of incorporation | Register | Decoded, with a warning if it is in the future or before 1850 | Register | Not available |
321	| 7 | Company type | Register, plus decoded type | Decoded, if the code is known | LLP | LLP |
322	| + | Name | Register | Not available | Register | Not available |
323	| + | Status, such as Active or Strike Off | Register | Not available | Register | Not available |
324	
325	**When the register was not checked**, follow the "not found or unavailable" columns, but show "Not checked" in place of "Not available" [D].
326	
327	**For an invalid identifier**, show "Invalid format" (1) and every error (2). Details 4 to 7, the name and the status are not shown. For detail 3, show what it appears to be, such as "Entered as a CIN (company)", or "Not recognised".
328	
329	| ID | Level | Requirement | Source |
330	|---|---|---|---|
331	| OUT-1 | MUST | Take values from these API fields: name `CompanyName`; listing `Listingstatus`; state `CompanyStateCode`; year from `CompanyRegistrationdate_date`; type `CompanyClass` | [R 11.4] |
332	| OUT-2 | MUST | If a register value is blank or impossible, use the decoded value, labelled as decoded. If there is none, show "Not available" | [D] |
333	| OUT-3 | MUST | If the register and the CIN disagree on listing status, state or year, show the register value and a note giving the CIN's value | [R 7], note [D] |
334	| OUT-4 | MUST | For companies, show the register's class and the decoded type together. They describe different things: a Section 8 company may be class "Private" but type "Not-for-profit" | [D] |
335	| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN" | [R 11.14], [D] |
336	| OUT-6 | MUST | Show modern state names. For example, `orissa` becomes Odisha, `chattisgarh` becomes Chhattisgarh, `pondicherry` becomes Puducherry | [R 4.2] |
337	| OUT-7 | MUST | Do not use `CompanyIndian/Foreign Company`, which has inconsistent values | [R 11.4] |
338	| OUT-8 | MUST | Work out "Company or LLP" from the identifier's format, so it is available without a lookup | [A], method [R 3] |
339	| OUT-9 | MUST | Show the entity's name whenever the register provides it | [D] |
340	| OUT-10 | MUST | Show `CompanyStatus` when the register provides it, as at the date of the register copy. It never changes format validity: a struck-off company can have a valid CIN | [D] |
341	
342	## 9. Data provenance and freshness
343	
344	| ID | Level | Requirement | Source |
345	|---|---|---|---|
346	| DATA-1 | MUST | Label the name, the status and details 4 to 7 as "From register" or "Decoded from CIN". "Company or LLP", and the type "LLP", come from the identifier's format | [D] |
347	| DATA-2 | MUST | Explain that decoded values reflect the CIN's text and do not confirm that the company exists | [D] |
348	| DATA-3 | MUST | Never call the data live, real-time, current or up to date | [D] |
349	| DATA-4 | MUST | Never say that a company or LLP does not exist because it is absent from the register | [D] |
350	| DATA-5 | MUST | Say that the register copy had registrations up to **5 August 2026 when checked on 29 December 2026** | [R 11.3] |
351	| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published | [D] |
352	| DATA-7 | MUST | Credit the source: Ministry of Corporate Affairs, through data.gov.in | [R 4.2] |
353	| DATA-8 | SHOULD | If a CIN with state code `CT` is not found, explain that the register copy appears to have no Chhattisgarh companies | [R 11.11] |
354	
355	**Publication date and newest record are different things.** The copy was published on 13 October 2026, but its newest record is from 5 August 2026.
356	
357	## 10. Messages and user-facing behaviour
358	
359	**UX-1 (MUST) [D]** Messages use plain language, say what is wrong and where, and never show technical details such as status codes. Wording may be polished, but not its meaning.
360	
361	### Input messages
362	
363	| Situation | Message |
364	|---|---|
365	| Empty input | Enter at least one CIN or LLPIN, one per line. |
366	| Input too large | This text is too long to check. The limit is 50,000 characters. |
367	
368	### Error messages
369	
370	| Code | Example message |
371	|---|---|
372	| `CIN_LENGTH` | A CIN has 21 characters. This one has 20. |
373	| `CIN_CHARACTERS` | A CIN has only letters and digits. Found a space at position 7. |
374	| `CIN_LISTING` | Position 1 must be L (listed) or U (unlisted). Found "X". |
375	| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". |
376	| `CIN_STATE` | Positions 7–8 (state code) must be 2 letters. Found "M1". |
377	| `CIN_YEAR` | Positions 9–12 (year) must be 4 digits. Found "19A3". |
378	| `CIN_TYPE` | Positions 13–15 (company type) must be 3 letters. Found "P1C". |
379	| `CIN_NUMBER` | Positions 16–21 (registration number) must be 6 digits. Found "01978A". |
380	| `LLPIN_FORMAT` | An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA". The last part must be 4 digits. Found "056". |
381	| `LLPIN_HYPHEN` (missing) | The hyphen is missing. Did you mean AAA-0565? |
382	| `LLPIN_HYPHEN` (another dash) | An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565? |
383	| `LLPIN_HYPHEN` (spaces) | An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565? |
384	| `TOO_LONG` | This line has 5,000 characters, which is too long for a CIN or LLPIN. |
385	| `MULTIPLE_ON_LINE` | Enter one identifier per line, without commas or semicolons. |
386	| `FOREIGN_NOT_SUPPORTED` | This looks like a foreign company number, which this tool does not support. |
387	| `NOT_RECOGNISED` | This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234). |
388	| `NOT_TEXT` | This entry is not text, so it cannot be checked. |
389	
390	The values shown in quotes, and the suggested corrections, always come from the actual entry.
391	
392	**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
393	
394	### Warning messages
395	
396	| Code | Example message |
397	|---|---|
398	| `UNKNOWN_STATE_CODE` | State code "XX" is not in our list. It may be new, so this does not make the CIN invalid. |
399	| `UNKNOWN_TYPE_CODE` | We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid. |
400	| `FUTURE_YEAR` | The year 2099 is in the future. Check for a typing mistake. |
```

</details>

<details>
<summary>Output of tool call 181 · 18:45:58</summary>

```text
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

**Progress note · 18:46:34**

Four of the listed files don't exist yet, so there's nothing to trace. I'm checking how current code handles those lines and testing design questions with a throwaway script.



<details>
<summary>Tool call 182 · Bash: Test current multi-line behaviour, line endings and speed without writing any files · 18:46:41</summary>

**command:**

```bash
node --input-type=module -e '
import { checkIdentifier, normalize } from "./public/js/identifiers.js";
const C="L17110MH1973PLC019786", L="AAA-0565", s=(t)=>{const r=checkIdentifier(t,2026);return `${r.kind} valid=${r.valid} ${r.errors.map(e=>e.code).join()}`};
console.log("--- today: several lines given to checkIdentifier at once");
for (const [n,t] of [["CIN + LF + LLPIN",C+"\n"+L],["CIN + CRLF + LLPIN",C+"\r\n"+L],["5 CINs (109 chars)",Array(5).fill(C).join("\n")],["valid + mistyped",C+"\n"+C.slice(0,20)],["CIN + newline at end",C+"\r\n"]]) console.log(n.padEnd(24),s(t));
console.log("--- line endings"); const lines=t=>t.split(/\r\n|\r|\n/);
for (const [n,t] of [["Windows","a\r\nb"],["Linux/Mac","a\nb"],["old Mac","a\rb"],["mixed","a\r\nb\nc\rd"],["blank lines","a\r\n\r\nb\n\n"],["U+2028","a\u2028b"]]) console.log(n.padEnd(12),JSON.stringify(lines(t)));
console.log("CIN U+2028 CIN:",s(C+"\u2028"+C)); console.log("only zero-width/nbsp line is blank:",normalize("\u200B\u00A0")==="");
console.log("non-text all normalize to the same value:",JSON.stringify([null,5,[]].map(normalize)));
console.log("--- speed of local checks (this computer)");
const time=(n,a)=>{const t=performance.now();a.forEach(x=>checkIdentifier(x,2026));console.log(n.padEnd(38),a.length,"entries",(performance.now()-t).toFixed(1)+" ms")};
const cin=i=>"U74999DL2020PTC"+String(i).padStart(6,"0");
time("500 different CINs",Array.from({length:500},(_,i)=>cin(i)));
time("2,272 CINs (fills 50,000 chars)",Array.from({length:2272},(_,i)=>cin(i)));
time("25,000 one-letter lines (worst case)",Array(25000).fill("x"));
time("one 50,000-character line",["x".repeat(50000)]);
time("495 lines of 100 spaced letters",Array(495).fill("a ".repeat(50).trim()+"b"));
const big="x".repeat(2e7);let t=performance.now();big.length>50000;const a=performance.now()-t;t=performance.now();[...big].length;console.log("20 million characters: .length",a.toFixed(3)+" ms, counting with [...text]",(performance.now()-t).toFixed(0)+" ms");
'; git status --short --untracked-files=all
```

**description:** `Test current multi-line behaviour, line endings and speed without writing any files`

</details>

<details>
<summary>Output of tool call 182 · 18:47:58</summary>

```text
--- today: several lines given to checkIdentifier at once
CIN + LF + LLPIN         UNKNOWN valid=false MULTIPLE_ON_LINE
CIN + CRLF + LLPIN       UNKNOWN valid=false MULTIPLE_ON_LINE
5 CINs (109 chars)       UNKNOWN valid=false TOO_LONG
valid + mistyped         CIN valid=false CIN_LENGTH,CIN_CHARACTERS
CIN + newline at end     CIN valid=true 
--- line endings
Windows      ["a","b"]
Linux/Mac    ["a","b"]
old Mac      ["a","b"]
mixed        ["a","b","c","d"]
blank lines  ["a","","b","",""]
U+2028       ["a b"]
CIN U+2028 CIN: UNKNOWN valid=false MULTIPLE_ON_LINE
only zero-width/nbsp line is blank: true
non-text all normalize to the same value: ["","",""]
--- speed of local checks (this computer)
500 different CINs                     500 entries 20.5 ms
2,272 CINs (fills 50,000 chars)        2272 entries 25.4 ms
25,000 one-letter lines (worst case)   25000 entries 37.7 ms
one 50,000-character line              1 entries 6.4 ms
495 lines of 100 spaced letters        495 entries 11.6 ms
20 million characters: .length 0.002 ms, counting with [...text] 231 ms
?? ai-chats/claude-code/cin-checker-full-chat.md
```

</details>

### Claude · 29 December 2026, 18:48:29 IST

Written for: you and your JavaScript mentor.

**Phase D is a small addition: about one new file and its tests.** Your brief asks me to trace `app.js`, `results.js`, `api/lookup.js` and `src/register.js`, but **none of them exist yet**. There is no page, backend, register lookup or 25-item limit in the code today. Those are only planned in `docs/architecture.md`.

The working tree has one untracked file: your trial export, `ai-chats/claude-code/cin-checker-full-chat.md`. I left it alone. All 97 tests pass, and I changed nothing.

---

## A. Existing architecture and execution flow

What exists is a set of rules that check **one entry**. Only the tests call them.

```
checkIdentifier(text, year)
   ├─ normalize()            trim the ends, capitalise a–z
   ├─ RECOGNITION_RULES      first match decides the kind
   ├─ CIN   → checkCin()     errors → decode → warnings
   ├─ LLPIN → findLlpinError()
   └─ other → too long, several on one line, foreign, not recognised
```

| Your question | Answer from the code |
|---|---|
| 1. How does input enter? | It doesn't yet. There is no page |
| 2. How is it validated? | One entry at a time, as shown above |
| 3. How do frontend and backend communicate? | They don't. `POST /api/lookup` is only planned |
| 4. How does the 25 limit work? | **Not implemented.** Only documented (IN-11, IN-16) |
| 5. How are register lookups performed? | **Not implemented** |
| 6. How are results linked to entries? | Each result carries its own `original` and `normalized` text. There are no line numbers |
| 7. What happens with several entries? | See B |

## B. Current behaviour

I passed several lines to `checkIdentifier()` as one piece of text:

| Input | Result today |
|---|---|
| CIN, new line, LLPIN | One error: `MULTIPLE_ON_LINE` |
| Five CINs on five lines | One error: `TOO_LONG` (109 characters) |
| Valid CIN, new line, mistyped CIN | One error: wrong CIN length |

That's correct for a function that expects one line. **Splitting the text into lines first is the missing step.**

## C. Phase D requirements

| Requirement | Rule | Status |
|---|---|---|
| One per line, with Windows, Mac or Linux line endings | IN-1 | **Missing** |
| Empty input gives a message and nothing else | IN-2 | **Missing** |
| Ignore blank lines | IN-3 | **Missing** |
| Trim ends, capitalise, keep the original | IN-4, 5, 6 | Exists for each entry |
| Mark repeats and never discard them | IN-8 | **Missing** |
| Keep the order, with line numbers | IN-9 | **Missing** |
| Check every entry; one bad entry doesn't stop others | IN-10, IN-14 | **Missing** for lists |
| Choose the first 25 different valid identifiers | IN-11 | **Missing** |
| Mark the rest "not checked" | IN-16 | **Missing** |
| Line limit of 100 characters | IN-12 | Exists. Shortening on screen belongs to the page |
| Total limit of 50,000 characters | IN-13 | **Missing** |
| Mixed CINs and LLPINs | ID-1 | Exists for each entry |
| 500 entries within 1 second | REL-3 | **Not measured by a test** |

**Later phases, not Phase D:** individual lookup failures, 3 lookups at once, time limits, retries and backend limits (API-1 to API-8, IN-15), plus the summary line (ST-4).

## D. Gaps and ambiguities

| # | Unclear point | My recommendation |
|---|---|---|
| 1 | Do line numbers count blank lines? | **Yes.** Then "line 3" is the third line in the text box |
| 2 | Are repeated **invalid** entries marked too? | **Yes.** IN-8 says every repeat |
| 3 | How are the 50,000 characters counted? | With `text.length`, including line breaks. It's instant even for a huge paste |
| 4 | What if the input is over 50,000 spaces: "empty" or "too long"? | **Too long.** Check the size first |
| 5 | Empty and too-long input have messages but no error codes | Add `EMPTY_INPUT` and `INPUT_TOO_LONG` |
| 6 | Does "same" mean identical text? | Same **after** normalization, as IN-6 says. `AAA0565` and `AAA-0565` are different entries |

## E. Proposed implementation plan

**1. Behaviour.** One new function, `checkList(text, currentYear)`:

```
text
 ├─ over 50,000 characters? → INPUT_TOO_LONG, stop
 ├─ nothing but blank space? → EMPTY_INPUT, stop
 ├─ split into lines, number them, skip blank ones
 ├─ checkIdentifier() for each line   ← existing code, unchanged
 ├─ mark repeats
 └─ choose the first 25 different valid identifiers
```

Example result:

```js
{
  error: null,
  entries: [
    { line: 1, sameAsLine: null, lookup: "needed", /* ...everything from checkIdentifier */ },
    { line: 3, sameAsLine: 1,    lookup: "needed", /* ... */ },
    { line: 4, sameAsLine: null, lookup: "none",   /* invalid, so no lookup */ },
  ],
  identifiersToLookUp: ["L17110MH1973PLC019786"],
}
```

`lookup` is `needed`, `limit_reached` or `none`.

**2. Parsing.** Split on `/\r\n|\r|\n/`. Windows' `\r\n` comes first, so it counts as one line break, not two.

**3. Batches.** `identifiersToLookUp` is the exact list the page will later send in one request. Phase D prepares it but sends nothing.

**4. Duplicates.** A `Map` (a list of key and value pairs) remembers the first line where each normalized entry appeared. Every repeat points to that first line and shares its lookup. If the first one was past the limit, its repeats are also "limit reached".

**5. Errors.** Whole-list problems go in `error`. Problems with one line stay in that entry's `errors`, so other lines continue.

**6. Limits.** 50,000 and 25 become named constants, each defined once. The backend will import the same 25 later.

**7. Linking lookup results later.** The backend will reply per identifier, and the page will match by normalized text. It won't rely on order, so a slow or failed lookup can't attach to the wrong line.

**Main trade-off: a new file, `list.js`, instead of growing `identifiers.js`.**

| Option | For | Against |
|---|---|---|
| **New `list.js` (recommended)** | Phases A to C stay untouched. One file for one entry, one for a list | One more file than the architecture planned |
| Add to `identifiers.js` | No new file | It's already 289 lines and would do two jobs |

## F. Files affected

| File | Change |
|---|---|
| `public/js/list.js` | New: `checkList()` and two limits |
| `tests/list.test.js` | New |
| `docs/requirements.md` | The decisions in D, two error codes and new tests. Updated first |
| `docs/architecture.md` | One line in the file list |
| `CLAUDE.md` | Phase D status |

`identifiers.js`, `codes.js` and the existing tests don't change.

## G. Test plan

| Area | Tests |
|---|---|
| Line endings | Windows, Linux, old Mac, and all three mixed |
| Blank lines | T2, plus lines with only spaces or invisible characters, at the start, middle and end |
| Empty input | T1: empty, only spaces, only blank lines |
| Order and numbers | Blank lines keep their numbers. Mixed CINs, LLPINs and invalid entries stay in order |
| Original text | T3 and T9: outer spaces, lowercase and `<b>` are kept exactly |
| Repeats | T4, repeated invalid entries, and three or more repeats all pointing to the first line |
| Lookup limit | T5 (25), T6 (30), T7 (30 lines, 20 different), T56 (invalid entries don't count) |
| Repeats and the limit | A repeat of entry 26 is also "limit reached". A repeat of entry 3 isn't |
| Warnings | A valid CIN with a warning still needs a lookup |
| Long input | T8, T57, and exactly 50,000 against 50,001 characters |
| Consistency | Each entry matches what `checkIdentifier()` returns for that line |
| Input that isn't text | Doesn't crash |
| Speed | T58: 500 entries, with the time reported |

I'd also repeat the deliberate-mistake check.

## H. Risks and backward compatibility

| Risk | Protection |
|---|---|
| Breaking phases A to C | Their code isn't edited, and all 97 tests must still pass |
| Results attached to the wrong line | Line number and original text are stored on each entry |
| Entries that aren't text counted as repeats of each other | They all normalize to `""`, so blank text is never used as a repeat key |
| Slow checks | Unlikely. In a quick trial of the existing code, 500 entries took about 20 ms, and 25,000 one-letter lines about 40 ms |
| **The page freezing on a huge list** | Still a risk. Checking 25,000 lines is fast, but **drawing** 25,000 results may not be. We should test this when we build the page |

## I. Questions requiring approval

1. **Do you approve a new `list.js`,** instead of adding to `identifiers.js`?
2. **Do you approve the six recommendations in section D?** The first two are the ones users will notice.
3. **Should Phase D choose the 25 identifiers but send nothing?** I recommend yes, because the choice can then be fully tested without the API.
4. **May I update `docs/requirements.md` and `docs/architecture.md` first,** before any code?

**For your mentor:** the choices most worth challenging are the separate file, and storing `lookup` on each entry as well as returning `identifiersToLookUp`. The two overlap slightly, but they save the page from working out the limit again.

I'll wait for your approval before changing anything.

## User message 28 · 29 December 2026, 18:50:05 IST



<pasted_content id="54b1">
Revise the Phase D plan based on the following review. Do not implement anything yet.

1. Keep `list.js` separate from `identifiers.js`.
2. The 25-identifier limit counts unique, valid, normalized identifiers only.
3. Duplicates must inherit the lookup eligibility of their first occurrence:
   - First occurrence within the first 25 unique valid identifiers: duplicate shares that lookup.
   - First occurrence beyond the limit: duplicate remains not checked.
   - Invalid duplicates are marked as duplicates but never looked up.
4. Define the 50,000-character limit using JavaScript `text.length`, including line breaks. Check it before splitting the input.
5. Define the function contract for non-string input. Return a predictable error rather than silently coercing values.
6. Use `/\r\n|\r|\n/` for line splitting.
7. Preserve physical line numbers, including blank lines.
8. Ensure `identifiersToLookUp` contains each eligible normalized identifier exactly once.
9. Every input entry must preserve its original text, normalized value, line number and individual validation result.
10. Show the exact proposed return structure with examples covering:
    - A normal valid entry.
    - An invalid entry.
    - A duplicate valid entry.
    - A duplicate invalid entry.
    - An entry beyond the 25-identifier limit.
    - A duplicate of an entry beyond the limit.
    - Empty input and oversized input.

Also provide the revised test cases, especially around the 25/26 boundary and duplicate behaviour.

Do not modify files, install dependencies, commit, push or deploy. Do not start implementation. Wait for explicit approval.
</pasted_content id="54b1">


### Claude · 29 December 2026, 18:50:13 IST

No files will change. To make sure the examples are real output and not guesses, I'll run the proposed logic as a throwaway script in memory, using your existing `checkIdentifier()`.

<details>
<summary>Tool call 183 · Bash: Try the proposed list logic in memory to produce accurate examples, without writing files · 18:50:25</summary>

**command:**

```bash
node --input-type=module -e '
import { checkIdentifier } from "./public/js/identifiers.js";
const MAX_IN=50000, MAX_LOOK=25;
const fail=(code,message)=>({error:{code,message},entries:[],identifiersToLookUp:[]});
function checkList(text,year){
  if(!Number.isInteger(year)) throw new TypeError("year");
  if(typeof text!=="string") return fail("NOT_TEXT","This input is not text, so it cannot be checked.");
  if(text.length>MAX_IN) return fail("INPUT_TOO_LONG","This text is too long to check. The limit is 50,000 characters.");
  const first=new Map(), entries=[], ids=[];
  text.split(/\r\n|\r|\n/).forEach((l,i)=>{
    const r=checkIdentifier(l,year); if(r.normalized==="") return;
    const f=first.get(r.normalized); let lookup="none";
    if(f) lookup=f.lookup; else if(r.valid){ if(ids.length<MAX_LOOK){lookup="needed";ids.push(r.normalized);} else lookup="limit_reached"; }
    const e={line:i+1,sameAsLine:f?f.line:null,lookup,...r}; if(!f) first.set(r.normalized,e); entries.push(e);
  });
  return entries.length?{error:null,entries,identifiersToLookUp:ids}:fail("EMPTY_INPUT","Enter at least one CIN or LLPIN, one per line.");
}
const C="L17110MH1973PLC019786", id=n=>"U74999DL2020PTC"+String(n).padStart(6,"0"), run=t=>checkList(t,2026);
console.log(JSON.stringify(run(C+"\n\nAAA0565\n "+C.toLowerCase()+"\naaa0565"),null,1));
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>id(a+i));
const s=r=>({n:r.entries.length,ids:r.identifiersToLookUp.length,uniq:new Set(r.identifiersToLookUp).size,need:r.entries.filter(e=>e.lookup==="needed").length,lim:r.entries.filter(e=>e.lookup==="limit_reached").map(e=>e.line+(e.sameAsLine?"="+e.sameAsLine:"")).join(),none:r.entries.filter(e=>e.lookup==="none").length});
const T={
 "24":seq(1,24),"25":seq(1,25),"26":seq(1,26),"30":seq(1,30),
 "26 then repeat of 26 and 3":[...seq(1,26),id(26),id(3)],
 "25 then repeat of 25":[...seq(1,25),id(25)],
 "repeat of 1 placed before 26th":[...seq(1,25),id(1),id(26)],
 "25 copies of A, then 25 others":[...Array(25).fill(id(1)),...seq(2,26)],
 "30 lines, 20 different":[...seq(1,20),...seq(1,10)],
 "10 invalid + 25 valid":[...Array.from({length:10},(_,i)=>"bad"+i),...seq(1,25)],
 "25 valid, invalid x2, 26th valid":[...seq(1,25),"hello","hello",id(26)],
 "case/space variant of 25 and 26":[...seq(1,26)," "+id(25).toLowerCase(),id(26).toLowerCase()+"\t"],
 "26th is LLPIN":[...seq(1,25),"AAA-0565"],
 "25th has a warning":[...seq(1,24),"U74999XX2020PTC123456",id(26)]};
for(const[k,v]of Object.entries(T))console.log(k.padEnd(34),JSON.stringify(s(run(v.join("\n")))));
const r26=run([...seq(1,26),id(26)].join("\n")); console.log(JSON.stringify(r26.entries.slice(-2)));
for(const[k,v]of Object.entries({empty:"",blank:" \r\n\u200B\n\t",over:"x".repeat(50001),"50001 spaces":" ".repeat(50001),nul:null,num:5,arr:[C],obj:{a:1},undef:undefined,StringObj:new String(C)}))console.log(k.padEnd(14),JSON.stringify(run(v)));
console.log("exactly 50000 ->",run("x".repeat(50000)).entries[0].errors[0].code, "| 50,000 incl CRLF counted:",("a\r\n".repeat(16666)+"ab").length, run("a\r\n".repeat(16666)+"ab").error, "| one more:",run("a\r\n".repeat(16666)+"abc").error?.code);
console.log("mixed endings lines:",run("\nAAA-0565\r\n\r\nhello\r"+C+"\n").entries.map(e=>e.line+":"+e.kind).join(" "));
try{checkList("x")}catch(e){console.log("no year ->",e.name)}
'; git status --short --untracked-files=all; git log -1 --oneline
```

**description:** `Try the proposed list logic in memory to produce accurate examples, without writing files`

</details>

<details>
<summary>Output of tool call 183 · 18:50:33</summary>

```text
{
 "error": null,
 "entries": [
  {
   "line": 1,
   "sameAsLine": null,
   "lookup": "needed",
   "kind": "CIN",
   "original": "L17110MH1973PLC019786",
   "normalized": "L17110MH1973PLC019786",
   "valid": true,
   "errors": [],
   "warnings": [],
   "decoded": {
    "entity": "Company",
    "listing": "Listed",
    "state": {
     "code": "MH",
     "name": "Maharashtra"
    },
    "year": {
     "code": "1973",
     "value": 1973
    },
    "type": {
     "code": "PLC",
     "meaning": "Public limited company",
     "note": null
    }
   }
  },
  {
   "line": 3,
   "sameAsLine": null,
   "lookup": "none",
   "kind": "LLPIN",
   "original": "AAA0565",
   "normalized": "AAA0565",
   "valid": false,
   "errors": [
    {
     "code": "LLPIN_HYPHEN",
     "message": "The hyphen is missing. Did you mean AAA-0565?"
    }
   ],
   "warnings": [],
   "decoded": null
  },
  {
   "line": 4,
   "sameAsLine": 1,
   "lookup": "needed",
   "kind": "CIN",
   "original": " l17110mh1973plc019786",
   "normalized": "L17110MH1973PLC019786",
   "valid": true,
   "errors": [],
   "warnings": [],
   "decoded": {
    "entity": "Company",
    "listing": "Listed",
    "state": {
     "code": "MH",
     "name": "Maharashtra"
    },
    "year": {
     "code": "1973",
     "value": 1973
    },
    "type": {
     "code": "PLC",
     "meaning": "Public limited company",
     "note": null
    }
   }
  },
  {
   "line": 5,
   "sameAsLine": 3,
   "lookup": "none",
   "kind": "LLPIN",
   "original": "aaa0565",
   "normalized": "AAA0565",
   "valid": false,
   "errors": [
    {
     "code": "LLPIN_HYPHEN",
     "message": "The hyphen is missing. Did you mean AAA-0565?"
    }
   ],
   "warnings": [],
   "decoded": null
  }
 ],
 "identifiersToLookUp": [
  "L17110MH1973PLC019786"
 ]
}
24                                 {"n":24,"ids":24,"uniq":24,"need":24,"lim":"","none":0}
25                                 {"n":25,"ids":25,"uniq":25,"need":25,"lim":"","none":0}
26                                 {"n":26,"ids":25,"uniq":25,"need":25,"lim":"26","none":0}
30                                 {"n":30,"ids":25,"uniq":25,"need":25,"lim":"26,27,28,29,30","none":0}
26 then repeat of 26 and 3         {"n":28,"ids":25,"uniq":25,"need":26,"lim":"26,27=26","none":0}
25 then repeat of 25               {"n":26,"ids":25,"uniq":25,"need":26,"lim":"","none":0}
repeat of 1 placed before 26th     {"n":27,"ids":25,"uniq":25,"need":26,"lim":"27","none":0}
25 copies of A, then 25 others     {"n":50,"ids":25,"uniq":25,"need":49,"lim":"50","none":0}
30 lines, 20 different             {"n":30,"ids":20,"uniq":20,"need":30,"lim":"","none":0}
10 invalid + 25 valid              {"n":35,"ids":25,"uniq":25,"need":25,"lim":"","none":10}
25 valid, invalid x2, 26th valid   {"n":28,"ids":25,"uniq":25,"need":25,"lim":"28","none":2}
case/space variant of 25 and 26    {"n":28,"ids":25,"uniq":25,"need":26,"lim":"26,28=26","none":0}
26th is LLPIN                      {"n":26,"ids":25,"uniq":25,"need":25,"lim":"26","none":0}
25th has a warning                 {"n":26,"ids":25,"uniq":25,"need":25,"lim":"26","none":0}
[{"line":26,"sameAsLine":null,"lookup":"limit_reached","kind":"CIN","original":"U74999DL2020PTC000026","normalized":"U74999DL2020PTC000026","valid":true,"errors":[],"warnings":[],"decoded":{"entity":"Company","listing":"Unlisted","state":{"code":"DL","name":"Delhi"},"year":{"code":"2020","value":2020},"type":{"code":"PTC","meaning":"Private limited company","note":null}}},{"line":27,"sameAsLine":26,"lookup":"limit_reached","kind":"CIN","original":"U74999DL2020PTC000026","normalized":"U74999DL2020PTC000026","valid":true,"errors":[],"warnings":[],"decoded":{"entity":"Company","listing":"Unlisted","state":{"code":"DL","name":"Delhi"},"year":{"code":"2020","value":2020},"type":{"code":"PTC","meaning":"Private limited company","note":null}}}]
empty          {"error":{"code":"EMPTY_INPUT","message":"Enter at least one CIN or LLPIN, one per line."},"entries":[],"identifiersToLookUp":[]}
blank          {"error":{"code":"EMPTY_INPUT","message":"Enter at least one CIN or LLPIN, one per line."},"entries":[],"identifiersToLookUp":[]}
over           {"error":{"code":"INPUT_TOO_LONG","message":"This text is too long to check. The limit is 50,000 characters."},"entries":[],"identifiersToLookUp":[]}
50001 spaces   {"error":{"code":"INPUT_TOO_LONG","message":"This text is too long to check. The limit is 50,000 characters."},"entries":[],"identifiersToLookUp":[]}
nul            {"error":{"code":"NOT_TEXT","message":"This input is not text, so it cannot be checked."},"entries":[],"identifiersToLookUp":[]}
num            {"error":{"code":"NOT_TEXT","message":"This input is not text, so it cannot be checked."},"entries":[],"identifiersToLookUp":[]}
arr            {"error":{"code":"NOT_TEXT","message":"This input is not text, so it cannot be checked."},"entries":[],"identifiersToLookUp":[]}
obj            {"error":{"code":"NOT_TEXT","message":"This input is not text, so it cannot be checked."},"entries":[],"identifiersToLookUp":[]}
undef          {"error":{"code":"NOT_TEXT","message":"This input is not text, so it cannot be checked."},"entries":[],"identifiersToLookUp":[]}
StringObj      {"error":{"code":"NOT_TEXT","message":"This input is not text, so it cannot be checked."},"entries":[],"identifiersToLookUp":[]}
exactly 50000 -> TOO_LONG | 50,000 incl CRLF counted: 50000 null | one more: INPUT_TOO_LONG
mixed endings lines: 2:LLPIN 4:UNKNOWN 5:CIN
no year -> TypeError
?? ai-chats/claude-code/cin-checker-full-chat.md
2ca654b feat: add LLPIN checks and entry recognition
```

</details>

### Claude · 29 December 2026, 18:51:02 IST

Written for: you and your JavaScript mentor.

Here is the revised Phase D plan with all ten of your points included. **No files were changed.** To make the examples accurate, I ran the proposed logic as a throwaway script in memory, using your real `checkIdentifier()`. That script isn't saved, and nothing is implemented.

## 1. The function contract

```js
checkList(text, currentYear) → { error, entries, identifiersToLookUp }
```

**The result always has these three parts,** so the page never needs to check whether one is missing.

| Input | Result |
|---|---|
| Text with at least one entry | `error: null`, with the entries |
| Not text: `null`, a number, a list, an object, nothing | `NOT_TEXT`. Never converted, never crashes |
| Over 50,000 characters | `INPUT_TOO_LONG` |
| Empty, or only blank lines | `EMPTY_INPUT` |
| `currentYear` is missing | Throws a `TypeError`. That's a mistake in our own code, as in `checkIdentifier()` |

**Order of steps:**

1. Check that it's text.
2. Check `text.length` against 50,000, **before splitting**. Line breaks count, and a Windows line break counts as 2.
3. Split with `/\r\n|\r|\n/` and number every physical line.
4. Skip blank lines, but keep their numbers.
5. Check each line with `checkIdentifier()`.
6. Mark duplicates and decide on lookups.
7. If no entries remain, return `EMPTY_INPUT`.

## 2. What each entry contains

| Field | Meaning |
|---|---|
| `line` | Physical line number, counting blank lines |
| `sameAsLine` | The line where this entry **first** appeared, or `null` |
| `lookup` | `"needed"`, `"limit_reached"` or `"none"` |
| `original` | Exactly what was entered, without the line break |
| `normalized` | Trimmed and capitalised |
| `kind`, `valid`, `errors`, `warnings`, `decoded` | Unchanged from `checkIdentifier()` |

## 3. Lookup and duplicate rules

| Entry | `lookup` | Added to `identifiersToLookUp`? |
|---|---|---|
| Invalid, first or duplicate | `none` | No |
| New and valid, among the first 25 | `needed` | **Yes, once** |
| New and valid, after the first 25 | `limit_reached` | No |
| Duplicate and valid | **Copied from its first occurrence** | No |

- Only different, valid, normalized identifiers count towards 25. Invalid entries and duplicates never use a place.
- For a duplicate, `needed` means "show the shared result", not "look it up again".

## 4. Return structure examples

**Input for examples A to D** (line 2 is blank, and line 4 starts with a space):

```
L17110MH1973PLC019786

AAA0565
 l17110mh1973plc019786
aaa0565
```

The whole result has `error: null`, four entries and `identifiersToLookUp: ["L17110MH1973PLC019786"]`.

**A. Normal valid entry**

```js
{
  line: 1, sameAsLine: null, lookup: "needed",
  kind: "CIN",
  original: "L17110MH1973PLC019786",
  normalized: "L17110MH1973PLC019786",
  valid: true, errors: [], warnings: [],
  decoded: {
    entity: "Company",
    listing: "Listed",
    state: { code: "MH", name: "Maharashtra" },
    year: { code: "1973", value: 1973 },
    type: { code: "PLC", meaning: "Public limited company", note: null },
  },
}
```

**B. Invalid entry** (line 3, because the blank line still counts)

```js
{
  line: 3, sameAsLine: null, lookup: "none",
  kind: "LLPIN",
  original: "AAA0565",
  normalized: "AAA0565",
  valid: false,
  errors: [{ code: "LLPIN_HYPHEN", message: "The hyphen is missing. Did you mean AAA-0565?" }],
  warnings: [], decoded: null,
}
```

**C. Duplicate valid entry**

```js
{
  line: 4, sameAsLine: 1, lookup: "needed",
  kind: "CIN",
  original: " l17110mh1973plc019786",       // kept exactly as entered
  normalized: "L17110MH1973PLC019786",
  valid: true, errors: [], warnings: [],
  decoded: { /* same as A */ },
}
```

**D. Duplicate invalid entry**

```js
{
  line: 5, sameAsLine: 3, lookup: "none",
  kind: "LLPIN",
  original: "aaa0565",
  normalized: "AAA0565",
  valid: false,
  errors: [{ code: "LLPIN_HYPHEN", message: "The hyphen is missing. Did you mean AAA-0565?" }],
  warnings: [], decoded: null,
}
```

**Input for examples E and F:** 26 different valid CINs, then the 26th again.

**E. Beyond the limit**

```js
{
  line: 26, sameAsLine: null, lookup: "limit_reached",
  kind: "CIN",
  original: "U74999DL2020PTC000026",
  normalized: "U74999DL2020PTC000026",
  valid: true, errors: [], warnings: [],     // still valid, and still decoded
  decoded: {
    entity: "Company",
    listing: "Unlisted",
    state: { code: "DL", name: "Delhi" },
    year: { code: "2020", value: 2020 },
    type: { code: "PTC", meaning: "Private limited company", note: null },
  },
}
```

**F. Duplicate of an entry beyond the limit**

```js
{
  line: 27, sameAsLine: 26, lookup: "limit_reached",
  /* every other field is the same as E */
}
```

`identifiersToLookUp` holds 25 identifiers, `…000001` to `…000025`.

**G. Whole-list errors**

```js
// Empty, or only blank lines
{
  error: { code: "EMPTY_INPUT", message: "Enter at least one CIN or LLPIN, one per line." },
  entries: [], identifiersToLookUp: [],
}

// 50,001 characters or more
{
  error: { code: "INPUT_TOO_LONG", message: "This text is too long to check. The limit is 50,000 characters." },
  entries: [], identifiersToLookUp: [],
}

// Not text
{
  error: { code: "NOT_TEXT", message: "This input is not text, so it cannot be checked." },
  entries: [], identifiersToLookUp: [],
}
```

## 5. Revised test cases

**The 25/26 boundary.** "Shared" means a duplicate using an existing lookup. My in-memory run gave all of these results:

| # | Input | To look up | Limit reached | Also check |
|---|---|---|---|---|
| L1 | 24 different valid | 24 | none | |
| L2 | 25 different valid | 25 | none | |
| L3 | 26 different valid | 25 | line 26 | Line 26 is still valid and decoded |
| L4 | 30 different valid | 25 | lines 26–30 | |
| L5 | 26 different, then the 26th and 3rd again | 25 | lines 26, 27 | Line 28 is shared with line 3 |
| L6 | 25 different, then the 25th again | 25 | none | Line 26 is shared |
| L7 | 25 different, the 1st again, then a new one | 25 | line 27 | The duplicate uses no place |
| L8 | The same CIN 25 times, then 25 different | 25 | line 50 | |
| L9 | 30 lines with 20 different | 20 | none | |
| L10 | 10 invalid, then 25 valid | 25 | none | Invalid entries use no place |
| L11 | 25 valid, the same invalid entry twice, then a new valid one | 25 | line 28 | Both invalid entries are `none` |
| L12 | 26 different, then the 25th and 26th in lowercase with outer spaces | 25 | lines 26, 28 | Line 27 is shared |
| L13 | 25 CINs, then an LLPIN | 25 | line 26 | Both kinds share one limit |
| L14 | 24 CINs, one with a warning, then another | 25 | line 26 | A warning doesn't prevent a lookup |

**Duplicates**

| # | Test |
|---|---|
| D1 | Three or more duplicates all point to the **first** line, not the previous one |
| D2 | An invalid duplicate is marked, with `lookup: "none"` |
| D3 | `AAA0565` and `AAA-0565` are **not** duplicates |
| D4 | Each duplicate keeps its own `original` and `line` |

**Always true.** I'd check these four facts against every list above:

| # | Fact |
|---|---|
| R1 | `identifiersToLookUp` has no repeats and never more than 25 |
| R2 | It matches exactly the different identifiers marked `needed` |
| R3 | Every duplicate has the same `lookup` as its first occurrence |
| R4 | Each entry's validation result equals `checkIdentifier()` for that line |

**Splitting and line numbers**

| # | Test |
|---|---|
| S1 | Windows, Linux, old Mac and mixed line endings |
| S2 | Blank lines at the start, middle and end keep later numbers correct |
| S3 | A line with only spaces, tabs or invisible characters counts as blank |
| S4 | CINs, LLPINs, foreign numbers and unrecognised text stay in order |
| S5 | Outer spaces and `<b>test</b>` are kept exactly in `original` |

**Limits and contract**

| # | Test |
|---|---|
| C1 | Exactly 50,000 characters is accepted, and 50,001 is rejected |
| C2 | Line breaks count towards the limit, including `\r\n` as 2 |
| C3 | 50,001 spaces gives `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
| C4 | Empty text and only blank lines give `EMPTY_INPUT` |
| C5 | `null`, `undefined`, a number, a list and an object give `NOT_TEXT` |
| C6 | A missing year throws a `TypeError` |
| C7 | A 5,000-character line gives `TOO_LONG`, and the next CIN still works |
| C8 | 500 entries are checked within 1 second, with the time reported |

All 97 existing tests must also still pass, and I'd repeat the deliberate-mistake check.

## 6. Files, once approved

| File | Change |
|---|---|
| `docs/requirements.md` | These rules, two new error codes and the tests, **before any code** |
| `docs/architecture.md` | Add `list.js` to the file list |
| `public/js/list.js` | New: `checkList()`, `MAX_INPUT_LENGTH` and `MAX_LOOKUPS` |
| `tests/list.test.js` | New |
| `CLAUDE.md` | Phase D status |

`identifiers.js`, `codes.js` and their tests don't change.

## What I need from you

1. **Do you approve this contract and these tests?**
2. **May I update `requirements.md` and `architecture.md` first, then implement?** I'd stop for your review before committing.

## User message 29 · 29 December 2026, 18:53:41 IST



<pasted_content id="54b1">
## Phase D — Final Review and Documentation Update

I reviewed your revised Phase D plan with my JavaScript mentor. The overall design and behaviour are approved, subject to the refinements below.

**Your current task is ONLY to update the documentation. Do not implement Phase D yet.**

### 1. Approved architecture

- Create a separate `public/js/list.js`.
- Implement a `checkList(text, currentYear)` function later.
- Keep `public/js/identifiers.js`, `codes.js` and all Phase A–C implementation code unchanged.
- Reuse the existing `checkIdentifier()` function for individual entries.
- Phase D prepares lookup candidates but makes no API requests.

### 2. Approved behaviour

- Accept one identifier per physical line.
- Support CRLF, LF and CR line endings using `/\r\n|\r|\n/`.
- Preserve physical line numbers, including blank lines.
- Skip blank lines without changing subsequent line numbers.
- Preserve each entry's original text exactly, excluding its line-ending characters.
- Use the existing normalization logic for normalized values.
- Process every nonblank entry independently. One invalid entry must not stop the others.
- Preserve input order.
- Mark duplicates using normalized values, pointing to the first occurrence.
- Mark invalid duplicates too, but never look them up.
- Count only unique, valid, normalized identifiers towards the limit of 25.
- The first 25 unique valid identifiers are eligible for lookup.
- Entries beyond the limit remain valid and decoded, but receive `lookup: "limit_reached"`.
- Duplicates inherit the lookup status of their first occurrence.
- `identifiersToLookUp` contains normalized identifier strings exactly once each, in first-occurrence order.
- CINs and LLPINs share the same limit.

### 3. Required refinements

**A. Blank-line detection**

Use the existing `normalize()` behaviour to determine whether a line is blank, rather than creating a separate whitespace-normalization rule.

First inspect what `normalize()` actually removes. Do not claim that it handles every Unicode whitespace or invisible formatting character unless verified.

Blank lines must be skipped before duplicate detection. Never use an empty normalized value as a duplicate key.

**B. Duplicate detection**

Use normalized values as duplicate keys, but only after confirming that the entry is nonblank.

Every duplicate points to the first occurrence, not the immediately preceding occurrence.

**C. Lookup-list contract**

Document explicitly that `identifiersToLookUp` contains normalized strings, without duplicates, in first-occurrence order.

**D. currentYear contract**

The proposed function is `checkList(text, currentYear)`.

Validate the required `currentYear` argument before processing the list. Missing or invalid `currentYear` must follow the same behaviour as the existing `checkIdentifier()` function.

Add tests to the future test plan for missing `currentYear` with:
- Non-empty input.
- Empty input.

Do not invent a different year-validation rule. Inspect the existing implementation first.

**E. Input length**

- Maximum: 50,000 JavaScript string-length units.
- Use `text.length`.
- Include line breaks in the count.
- CRLF counts as two units.
- Check the length before splitting the text.
- Exactly 50,000 is accepted; 50,001 is rejected.

**F. Non-string input**

Return a predictable `NOT_TEXT` error for non-string values. Do not silently coerce values.

**G. Performance**

Keep the requirement that 500 entries should be processed within one second, but do not make a strict timing assertion part of ordinary unit tests.

Treat this as a separately reported benchmark, because machine and CI performance can vary.

### 4. Whole-list error structure

The eventual return structure should always contain:

- `error`
- `entries`
- `identifiersToLookUp`

Whole-list errors:
- `NOT_TEXT`
- `INPUT_TOO_LONG`
- `EMPTY_INPUT`

For whole-list errors, return empty `entries` and `identifiersToLookUp` arrays.

Individual validation errors stay inside their respective entries.

### 5. Files to update NOW

Only update:

1. `docs/requirements.md`
   - Document the approved Phase D rules.
   - Add the whole-list error codes and messages.
   - Clarify duplicate handling, lookup limits, input length and line numbering.
   - Update the Phase D test requirements.
   - Include the currentYear and non-string contracts.

2. `docs/architecture.md`
   - Add `public/js/list.js` to the architecture.
   - Explain its responsibility and relationship with `identifiers.js`.
   - Explain that it prepares lookup candidates but does not make API calls.

### 6. Strict restrictions

- Do NOT create `public/js/list.js` yet.
- Do NOT create `tests/list.test.js` yet.
- Do NOT modify any implementation code.
- Do NOT modify existing tests.
- Do NOT install dependencies.
- Do NOT refactor anything.
- Do NOT commit, push or deploy.
- Do NOT expose or print API keys, environment variables or secrets.
- Do NOT mark Phase D implementation as complete.

### 7. Final response

After updating the two documentation files, report:

1. Exactly what changed in each file.
2. Any existing requirements that conflicted with the approved decisions.
3. Any ambiguity that remains unresolved.
4. Confirmation that no implementation code or tests were changed.
5. Git working-tree status.
6. Whether the existing 97 tests still pass, if you ran them.

Stop after documentation updates. Wait for my mentor review and explicit approval before implementing Phase D.
</pasted_content id="54b1">


### Claude · 29 December 2026, 18:53:57 IST

Before writing anything about blank lines or `currentYear`, I'll check what the existing code really does.

<details>
<summary>Tool call 184 · Bash: Verify what normalize removes and how the year is checked, without changing files · 18:54:06</summary>

**command:**

```bash
git status --short --untracked-files=all; sed -n '20,31p;60,72p;206,213p' public/js/identifiers.js; node --input-type=module -e '
import { normalize, checkIdentifier } from "./public/js/identifiers.js";
const h=c=>"U+"+c.toString(16).toUpperCase().padStart(4,"0");
let sp=0,cc=0,cf=0,bad=[],other=[];
for(let c=0;c<=0x10FFFF;c++){ if(c>=0xD800&&c<=0xDFFF)continue; const s=String.fromCodePoint(c); const S=/\s/.test(s),C=/\p{Cc}/u.test(s),F=/\p{Cf}/u.test(s); const gone=normalize(s+"A"+s)==="A"&&normalize(s)==="";
 if(S||C||F){ if(gone){S&&sp++;C&&cc++;F&&cf++;} else bad.push(h(c)); } else if(gone) other.push(h(c)); }
console.log("removed at both ends: whitespace",sp,"| control",cc,"| format",cf); console.log("NOT removed although whitespace/control/format:",bad.length,"| all above U+FFFF:",bad.every(x=>parseInt(x.slice(2),16)>0xFFFF),bad.slice(0,4).join(" "),"..."); console.log("removed but in none of those groups:",other.length);
const D=[...Array(0x110000).keys()].filter(c=>(c<0xD800||c>0xDFFF)&&/\p{Default_Ignorable_Code_Point}/u.test(String.fromCodePoint(c))&&/\P{Cn}/u.test(String.fromCodePoint(c))&&normalize(String.fromCodePoint(c))!=="" && c<0x10000);
console.log("invisible-type characters kept (below U+10000):",D.map(h).join(" ")); console.log("Braille blank U+2800 kept:",normalize("\u2800")!=="", "->",checkIdentifier("\u2800",2026).errors[0].code);
console.log("--- currentYear"); for(const y of [undefined,null,"2026",2026.5,NaN,Infinity,-1,0,2026]) for (const t of ["AAA-0565",""]) { let r; try{checkIdentifier(t,y);r="accepted"}catch(e){r=e.name+": "+e.message} if(t||r==="accepted"&&y===2026)console.log(String(y).padEnd(10),JSON.stringify(t).padEnd(11),r); else if(y===undefined)console.log("undefined  \"\"         ",r); }
try{checkIdentifier(null,undefined)}catch(e){console.log("bad text AND bad year ->",e.name,"(year is checked first)")}
'; grep -oE 'IN-[0-9]+|T[0-9]+' docs/requirements.md | sort -u -t- -k1,1V | tr '\n' ' ' | tail -c 120; grep -cE 'LIST-' docs/requirements.md
```

**description:** `Verify what normalize removes and how the year is checked, without changing files`

</details>

<details>
<summary>Output of tool call 184 · 18:54:11</summary>

```text
?? ai-chats/claude-code/cin-checker-full-chat.md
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
// Checks one entry of any kind. Gives the same result as checkCin, plus "kind":
// "CIN", "LLPIN", "FOREIGN" or "UNKNOWN" (ID-3).
export function checkIdentifier(original, currentYear) {
  if (!Number.isInteger(currentYear)) {
    throw new TypeError("checkIdentifier needs the current year as a whole number");
  }
  // checkCin already reports NOT_TEXT, so that rule stays in one place.
  if (typeof original !== "string") return { kind: "UNKNOWN", ...checkCin(original, currentYear) };
removed at both ends: whitespace 25 | control 65 | format 43
NOT removed although whitespace/control/format: 127 | all above U+FFFF: true U+110BD U+110CD U+13430 U+13431 ...
removed but in none of those groups: 0
invisible-type characters kept (below U+10000): U+034F U+115F U+1160 U+17B4 U+17B5 U+180B U+180C U+180D U+180F U+3164 U+FE00 U+FE01 U+FE02 U+FE03 U+FE04 U+FE05 U+FE06 U+FE07 U+FE08 U+FE09 U+FE0A U+FE0B U+FE0C U+FE0D U+FE0E U+FE0F U+FFA0
Braille blank U+2800 kept: true -> NOT_RECOGNISED
--- currentYear
undefined  "AAA-0565"  TypeError: checkIdentifier needs the current year as a whole number
undefined  ""          TypeError: checkIdentifier needs the current year as a whole number
null       "AAA-0565"  TypeError: checkIdentifier needs the current year as a whole number
2026       "AAA-0565"  TypeError: checkIdentifier needs the current year as a whole number
2026.5     "AAA-0565"  TypeError: checkIdentifier needs the current year as a whole number
NaN        "AAA-0565"  TypeError: checkIdentifier needs the current year as a whole number
Infinity   "AAA-0565"  TypeError: checkIdentifier needs the current year as a whole number
-1         "AAA-0565"  accepted
0          "AAA-0565"  accepted
2026       "AAA-0565"  accepted
2026       ""          accepted
bad text AND bad year -> TypeError (year is checked first)
8 T39 T40 T41 T42 T43 T44 T45 T46 T47 T48 T49 T50 T51 T52 T53 T54 T55 T56 T57 T58 T59 T60 T61 T62 T63 T64 T65 T66 T1999 0
```

</details>

**Progress note · 18:54:26**

Two findings change the wording: normalize() leaves some visually blank characters, such as the Braille blank and Hangul filler, in place, which I'll document. checkIdentifier() checks the year before the text type, and checkList() needs the same order, so I'll correct my plan.



<details>
<summary>Tool call 185 · Bash: Update the two documents, then confirm code and tests are unchanged · 18:55:05</summary>

**command:**

````bash
sha256sum public/js/*.js tests/*.js package.json CLAUDE.md docs/research.md > "$TEMP/before.sha"
python -I -X utf8 - <<'PY'
def edit(p,pairs):
    s=open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in s else '\n'
    for o,n in pairs:
        o=o.replace('\n',nl); n=n.replace('\n',nl)
        assert s.count(o)==1,(p,s.count(o),o[:90]); s=s.replace(o,n)
    open(p,'w',encoding='utf-8',newline='').write(s)

edit('docs/requirements.md',[
("It does not choose technologies or describe how to build it.","It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because later parts depend on them."),
("because the submission had more than 25 eligible identifiers.","because the submission had more than 25 different eligible identifiers."),
("| IN-2 | MUST | If the input is empty or only spaces, show a message and do nothing else | [A] |","| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |"),
("| IN-3 | MUST | Ignore blank lines between identifiers | [D] |","| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines \"blank\" | [D] |"),
("| IN-8 | MUST | Show a result for **every** submitted line, including duplicates. Mark a repeat, such as \"Same as line 1\". Never discard duplicates | [D] |","| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as \"Same as line 1\". Never discard duplicates | [D] |"),
("| IN-9 | MUST | Show results in the order they were submitted, with line numbers | [D] |","| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |"),
("If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text | [A] \"very long\" input, limit [D] |","If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] \"very long\" input, limit [D] |"),
("This can only happen when someone skips our page and calls the backend directly | [D] |","This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |"),
("### Why lookups are limited to 25 (IN-11)","""### 3.1 Checking a whole list (Phase D)

One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:

```
checkList(text, currentYear) → { error, entries, identifiersToLookUp }
```

All rules here are MUST and [D].

**Splitting into lines**

| ID | Rule |
|---|---|
| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac), matched by `/\\r\\n\\|\\r\\|\\n/`. No other character ends a line |
| LIST-2 | Line numbers are physical: they start at 1 and count blank lines |
| LIST-3 | Keep each entry's original text exactly as entered, without its line ending |
| LIST-4 | A line is blank if the existing `normalize()` returns empty text for it. There is no separate rule. Blank lines are skipped **before** looking for duplicates, so empty text is never used to compare entries |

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

### Why lookups are limited to 25 (IN-11)"""),
("""| Situation | Message |
|---|---|
| Empty input | Enter at least one CIN or LLPIN, one per line. |
| Input too large | This text is too long to check. The limit is 50,000 characters. |
""","""These are about the whole input, not one entry (section 3.1).

| Situation | Code | Message |
|---|---|---|
| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |
"""),
("This covers local validation only and is measured separately from lookups | [D] |","This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |"),
("| T1 | Empty box, or only spaces and blank lines | \"Enter at least one…\" message. No lookup |","| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: \"Enter at least one…\" message. No lookup |"),
("| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order |","| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |"),
("| T57 | More than 50,000 characters | Clear message. Text kept |","| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |"),
("| T58 | Time the validation of 500 identifiers, without lookups | Under 1 second. Report the measured time. Missing the target does not block release |","| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |"),
("""| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
""","""| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |

**Whole list (section 3.1).** These run without the API:

| # | Test | Expected result |
|---|---|---|
| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
| T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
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
| T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
"""),
('| IN-1, IN-10 | T2, T5, T6 |','| IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |'),
('IN-13, IN-16, DES-3 | T1, T6, T8, T10–T22, T57 |','IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |'),
])

edit('docs/architecture.md',[
("│       ├── identifiers.js  Validation and decoding rules (shared with the backend)\n","│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)\n│       ├── list.js         Checks a whole list and chooses what to look up\n"),
("- **Easy to change:** codes, limits and messages are each kept in one place.\n","""- **Easy to change:** codes, limits and messages are each kept in one place.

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

- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.

The exact rules and result are in [requirements.md](requirements.md), section 3.1.
"""),
("1. **Split.** The page makes three entries and keeps the original text of each.","1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each."),
("2. **Validate.** Lines 1 and 2 are valid.","2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid."),
("4. **Request.** The page sends lines 1 and 2 to `/api/lookup`. Line 3 is not sent.","4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent."),
("| `not_checked` | Past the limit of 25 |\n","| `not_checked` | Past the limit of 25 |\n\nOur page sends at most 25, so it never causes `not_checked`. That outcome is for requests that skip our page. Entries that `list.js` marks `limit_reached` are never sent, and the page shows both cases as \"Register not checked\".\n"),
])
PY
echo "exit $?"; sha256sum -c "$TEMP/before.sha"; rm "$TEMP/before.sha"; git status --short --untracked-files=all; git diff --stat 2>/dev/null; git diff --check 2>/dev/null; echo "duplicate test IDs: [$(grep -oE '^\| T[0-9]+ ' docs/requirements.md | sort | uniq -d)] total $(grep -cE '^\| T[0-9]+ ' docs/requirements.md)"; ls public/js tests; npm test 2>&1 | grep -E '^ℹ (tests|pass|fail)'
````

**description:** `Update the two documents, then confirm code and tests are unchanged`

</details>

<details>
<summary>Output of tool call 185 · 18:55:11</summary>

```text
exit 0
public/js/codes.js: OK
public/js/identifiers.js: OK
tests/identifiers.test.js: OK
package.json: OK
CLAUDE.md: OK
docs/research.md: OK
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/cin-checker-full-chat.md
 docs/architecture.md |  31 ++++++++++--
 docs/requirements.md | 134 +++++++++++++++++++++++++++++++++++++++++++--------
 2 files changed, 142 insertions(+), 23 deletions(-)
duplicate test IDs: [] total 86
public/js:
codes.js
identifiers.js

tests:
identifiers.test.js
ℹ tests 97
ℹ pass 97
ℹ fail 0
```

</details>

### Claude · 29 December 2026, 18:55:15 IST

All 97 tests pass, and the code files are byte-for-byte unchanged. I'll proofread the new text once as saved.

<details>
<summary>Tool call 186 · Bash: Proofread the saved documentation and list every replaced line · 18:55:17</summary>

**command:**

```bash
grep -n 'LIST-1 ' docs/requirements.md; sed -n '/^### 3.1/,/^### Why lookups/p' docs/requirements.md | sed -n '1,12p;50,85p'; grep -nE '^(- \*\*|[0-9]\.).*(list\.js|checkList)' docs/architecture.md; sed -n '/^### How `list/,/^The exact rules/p' docs/architecture.md; git diff 2>/dev/null | grep '^-' | grep -v '^---' | cut -c1-230; grep -nE 'T10–T22' docs/architecture.md
```

**description:** `Proofread the saved documentation and list every replaced line`

</details>

<details>
<summary>Output of tool call 186 · 18:55:21</summary>

````text
146:| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac), matched by `/\r\n\|\r\|\n/`. No other character ends a line |
### 3.1 Checking a whole list (Phase D)

One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:

```
checkList(text, currentYear) → { error, entries, identifiersToLookUp }
```

All rules here are MUST and [D].

**Splitting into lines**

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
92:- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
109:1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
110:2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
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

- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.

The exact rules and result are in [requirements.md](requirements.md), section 3.1.
-│       ├── identifiers.js  Validation and decoding rules (shared with the backend)
-1. **Split.** The page makes three entries and keeps the original text of each.
-2. **Validate.** Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
-4. **Request.** The page sends lines 1 and 2 to `/api/lookup`. Line 3 is not sent.
-This document says **what** the application must do. It does not choose technologies or describe how to build it.
-| Register not checked | We did not try the lookup, because the submission had more than 25 eligible identifiers. This is not a failure and not an answer |
-| IN-2 | MUST | If the input is empty or only spaces, show a message and do nothing else | [A] |
-| IN-3 | MUST | Ignore blank lines between identifiers | [D] |
-| IN-8 | MUST | Show a result for **every** submitted line, including duplicates. Mark a repeat, such as "Same as line 1". Never discard duplicates | [D] |
-| IN-9 | MUST | Show results in the order they were submitted, with line numbers | [D] |
-| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text | [A] "very long" input, limit [D] |
-| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and cal
-| Situation | Message |
-|---|---|
-| Empty input | Enter at least one CIN or LLPIN, one per line. |
-| Input too large | This text is too long to check. The limit is 50,000 characters. |
-| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups | [D] |
-| T1 | Empty box, or only spaces and blank lines | "Enter at least one…" message. No lookup |
-| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order |
-| T57 | More than 50,000 characters | Clear message. Text kept |
-| T58 | Time the validation of 500 identifiers, without lookups | Under 1 second. Report the measured time. Missing the target does not block release |
-| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10 | T2, T5, T6 |
-| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3 | T1, T6, T8, T10–T22, T57 |
180:| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass |
````

</details>

### Claude · 29 December 2026, 18:55:23 IST

One thing to fix: inside a table, the splitting pattern needs extra backslashes. Anyone copying it from the raw file would get a **broken** pattern, so I'll move it below the table.

<details>
<summary>Tool call 187 · Bash: Move the splitting pattern out of the table and confirm the final state · 18:55:27</summary>

**command:**

````bash
python -I -X utf8 - <<'PY'
p='docs/requirements.md'; s=open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in s else '\n'
def r(o,n):
    global s
    assert s.count(o)==1,(s.count(o),o); s=s.replace(o,n)
r(r", matched by `/\r\n\|\r\|\n/`. No other character ends a line |",". The exact pattern is below the table. No other character ends a line |")
i=s.index("| LIST-4 |"); j=s.index(nl,i)+len(nl)
s=s[:j]+nl+"The splitting pattern. `\\r\\n` comes first, so that CRLF counts as one line ending, not two:"+nl+nl+"```js"+nl+r"/\r\n|\r|\n/"+nl+"```"+nl+s[j:]
open(p,'w',encoding='utf-8',newline='').write(s)
PY
sed -n '/LIST-1 /,/^\*\*Checking entries/p' docs/requirements.md; git status --short --untracked-files=all; git diff --stat 2>/dev/null; git diff --check 2>/dev/null; git diff --quiet HEAD -- public tests package.json CLAUDE.md docs/research.md 2>/dev/null && echo "code, tests, package.json, CLAUDE.md and research.md: identical to commit $(git rev-parse --short HEAD)"; echo "staged: $(git diff --cached --name-only | wc -l)"
````

**description:** `Move the splitting pattern out of the table and confirm the final state`

</details>

<details>
<summary>Output of tool call 187 · 18:55:30</summary>

````text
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
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/cin-checker-full-chat.md
 docs/architecture.md |  31 ++++++++++--
 docs/requirements.md | 140 ++++++++++++++++++++++++++++++++++++++++++++-------
 2 files changed, 148 insertions(+), 23 deletions(-)
code, tests, package.json, CLAUDE.md and research.md: identical to commit 2ca654b
staged: 0
````

</details>

### Claude · 29 December 2026, 18:55:41 IST

Written for: you and your JavaScript mentor.

Both documents now contain the approved Phase D rules. Phase D isn't implemented, and nothing has been committed, pushed or deployed.

## 1. What changed

**[docs/requirements.md](docs/requirements.md)**

| Place | Change |
|---|---|
| New section 3.1 | The `checkList()` contract, as rules LIST-1 to LIST-13: splitting, blank lines, duplicates, lookup choice, order of checks and result structure |
| Section 3 (IN-2, 3, 8, 9, 13, 17) | Clarified blank lines, line numbers, duplicates and the size limit |
| Section 10 | Whole-list errors: `EMPTY_INPUT`, `INPUT_TOO_LONG` and `NOT_TEXT`, with messages |
| REL-3 and T58 | The speed target is a separate benchmark, never a unit test |
| Section 14.1 | 20 new tests, T67 to T86. T1, T2 and T57 are more exact |
| Terms and section 18 | "25 **different** identifiers", and links to the new tests |

T85 covers a missing or invalid `currentYear`, with both non-empty and empty input.

**[docs/architecture.md](docs/architecture.md)**

- Added `list.js` to the file list, with a new section on how it works with `identifiers.js`.
- Stated that it prepares lookup candidates and makes no API calls.
- Updated the request example, and explained how `limit_reached` differs from the backend's `not_checked`.

**What I checked in the existing code**

- **`normalize()`** removes all 25 whitespace characters JavaScript recognises, 65 control characters and 43 invisible formatting characters. It **doesn't** remove everything that looks empty, such as the Braille blank (U+2800). The document says so.
- **`checkIdentifier()`** throws a `TypeError` unless the year is a whole number, and checks this before anything else.

## 2. Conflicts I found

| Conflict | How I resolved it |
|---|---|
| My last plan checked for text first, but `checkIdentifier()` checks the year first | The year now comes first |
| My last plan had a one-second unit test (C8) | Now a separate benchmark |
| "Empty or only spaces" overlapped with the size limit | Size is checked first, so 50,001 spaces is "too long" |
| "Ignore blank lines" didn't say whether they count in line numbers | They count |
| The requirements document says it doesn't describe how to build things, but you asked for a function contract | Section 3.1 is now a stated exception |

## 3. Still unresolved

None of these blocks Phase D:

1. **How will the backend reuse the limit of 25?** `checkList()` takes text, but the backend will receive a list of identifiers. It must check them itself, and could import the same constant. I suggest deciding this in the backend phase.
2. **Where will the benchmark live?** I suggest running it by hand and reporting the time, without adding a file.
3. **Is any whole number acceptable as a year?** The existing check accepts `0` and `-1`. The year comes from our own code, so I'd leave it.

## 4 to 6. Confirmations

- **Code and tests are unchanged:** `public/`, `tests/`, `package.json` and `CLAUDE.md` are identical to commit `2ca654b`. `list.js` and `list.test.js` don't exist, and `CLAUDE.md` still says Phase D is "not started".
- **Tests:** I ran them, and all 97 pass.
- **Working tree:** nothing is staged.

```
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/cin-checker-full-chat.md
```

The last file is your trial export. I left it alone.

## What I need from you

1. **Do you and your mentor approve the documentation?**
2. **Shall I commit these two files before implementing?** I suggest `docs: define whole-list handling`, which keeps the rules separate from the code that follows.

## User message 30 · 29 December 2026, 18:57:24 IST

git diff --check
git diff -- docs/requirements.md docs/architecture.md

<details>
<summary>Tool call 188 · Bash: Check for whitespace errors · 18:57:26</summary>

**command:**

```bash
git diff --check; echo "git diff --check exit code: $?"
```

**description:** `Check for whitespace errors`

</details>

<details>
<summary>Tool call 189 · Bash: Show the requirements diff · 18:57:27</summary>

**command:**

```bash
git diff -- docs/requirements.md 2>/dev/null
```

**description:** `Show the requirements diff`

</details>

<details>
<summary>Tool call 190 · Bash: Show the architecture diff · 18:57:27</summary>

**command:**

```bash
git diff -- docs/architecture.md 2>/dev/null
```

**description:** `Show the architecture diff`

</details>

<details>
<summary>Output of tool call 188 · 18:57:29</summary>

```text
warning: in the working copy of 'docs/architecture.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'docs/requirements.md', LF will be replaced by CRLF the next time Git touches it
git diff --check exit code: 0
```

</details>

<details>
<summary>Output of tool call 189 · 18:57:29</summary>

````text
diff --git a/docs/requirements.md b/docs/requirements.md
index 3e5465f..c2a463b 100644
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -6,7 +6,7 @@
 | Deadline | 31 December 2026, 11:59 PM IST |
 | Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
 
-This document says **what** the application must do. It does not choose technologies or describe how to build it.
+This document says **what** the application must do. It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because later parts depend on them.
 
 ## How to read this document
 
@@ -31,7 +31,7 @@ Checked against the original assignment on 29 December 2026. Section 18 maps eve
 | Format validity | Whether the identifier is correctly formed. Checked without any outside data |
 | Register existence | Whether the identifier has a record in the register copy. Needs a lookup |
 | Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer |
-| Register not checked | We did not try the lookup, because the submission had more than 25 eligible identifiers. This is not a failure and not an answer |
+| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure and not an answer |
 | Eligible | Has a valid format, so it can be looked up. Warnings don't matter |
 | Not available | The detail should exist, but we could not get it |
 | Not applicable | The detail does not exist for this kind of entity, such as listing status for an LLP |
@@ -112,22 +112,96 @@ Section 13 lists what is out of scope.
 | ID | Level | Requirement | Source |
 |---|---|---|---|
 | IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
-| IN-2 | MUST | If the input is empty or only spaces, show a message and do nothing else | [A] |
-| IN-3 | MUST | Ignore blank lines between identifiers | [D] |
+| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
+| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines "blank" | [D] |
 | IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
 | IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
 | IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
 | IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
-| IN-8 | MUST | Show a result for **every** submitted line, including duplicates. Mark a repeat, such as "Same as line 1". Never discard duplicates | [D] |
-| IN-9 | MUST | Show results in the order they were submitted, with line numbers | [D] |
+| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as "Same as line 1". Never discard duplicates | [D] |
+| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |
 | IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
 | IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
 | IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
 | IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
-| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text | [A] "very long" input, limit [D] |
+| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
 | IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
 | IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
-| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly | [D] |
+| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |
+
+### 3.1 Checking a whole list (Phase D)
+
+One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:
+
+```
+checkList(text, currentYear) → { error, entries, identifiersToLookUp }
+```
+
+All rules here are MUST and [D].
+
+**Splitting into lines**
+
+| ID | Rule |
+|---|---|
+| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac). The exact pattern is below the table. No other character ends a line |
+| LIST-2 | Line numbers are physical: they start at 1 and count blank lines |
+| LIST-3 | Keep each entry's original text exactly as entered, without its line ending |
+| LIST-4 | A line is blank if the existing `normalize()` returns empty text for it. There is no separate rule. Blank lines are skipped **before** looking for duplicates, so empty text is never used to compare entries |
+
+The splitting pattern. `\r\n` comes first, so that CRLF counts as one line ending, not two:
+
+```js
+/\r\n|\r|\n/
+```
+
+**What `normalize()` removes, checked on 29 December 2026:** all 25 characters JavaScript counts as whitespace, all 65 control characters, and the 43 invisible formatting characters up to U+FFFF. **It does not remove every character that looks empty.** For example, a line with only a Braille blank (U+2800) or a Hangul filler (U+3164) is not blank, and is reported as "Not recognised".
+
+**Checking entries**
+
+| ID | Rule |
+|---|---|
+| LIST-5 | Check every entry that is not blank with the existing `checkIdentifier()`, and keep its result unchanged. One invalid entry never stops the others. Results stay in the submitted order |
+| LIST-6 | Two entries are duplicates if their **normalized** values are the same. Every duplicate points to the first occurrence, not the previous one. Invalid duplicates are marked too. `AAA0565` and `AAA-0565` are not duplicates |
+
+**Choosing lookups**
+
+| ID | Rule |
+|---|---|
+| LIST-7 | Only different, valid, normalized identifiers count towards the limit of 25 (IN-11). CINs and LLPINs share the limit. Invalid entries and duplicates never use a place |
+| LIST-8 | Each entry has one lookup status, from the table below. A valid entry past the limit is still valid and decoded |
+| LIST-9 | `identifiersToLookUp` contains **normalized text values**, each exactly once, in the order they first appeared, and never more than 25 |
+
+| Entry | `lookup` | In `identifiersToLookUp`? |
+|---|---|---|
+| Invalid, whether first or duplicate | `none` | No |
+| Valid, first occurrence, among the first 25 | `needed` | Yes, once |
+| Valid, first occurrence, after the first 25 | `limit_reached` | No |
+| Valid duplicate | Same as its first occurrence | No, it shares the first one's lookup |
+
+`limit_reached` is shown to the user as "Register not checked — lookup limit reached" (IN-16).
+
+**Inputs and whole-list errors**
+
+The checks run in this order, and the first problem stops the rest:
+
+| Order | ID | Check | If it fails |
+|---|---|---|---|
+| 1 | LIST-12 | `currentYear` is a whole number | Throws a `TypeError`, whatever the text is, even if it is empty. This is a mistake in our own code, not a user error. It is the same rule as in `checkIdentifier()` |
+| 2 | LIST-11 | The input is text | Error `NOT_TEXT`. Never convert it to text |
+| 3 | LIST-10 | `text.length` is at most 50,000, checked **before** splitting. Line endings count, and CRLF counts as 2. Exactly 50,000 is accepted | Error `INPUT_TOO_LONG` |
+| 4 | IN-2 | At least one line is not blank | Error `EMPTY_INPUT` |
+
+`text.length` counts most characters as 1, but emoji and some rare characters as 2 or more.
+
+**The result (LIST-13)** always has the same three parts:
+
+| Part | Normally | After a whole-list error |
+|---|---|---|
+| `error` | `null` | `{ code, message }` |
+| `entries` | One result for each line that is not blank | `[]` |
+| `identifiersToLookUp` | As in LIST-9 | `[]` |
+
+Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and `lookup`, plus everything `checkIdentifier()` returns: `kind`, `original`, `normalized`, `valid`, `errors`, `warnings` and `decoded`. Problems with one entry stay in that entry's `errors`, never in the whole-list `error`.
 
 ### Why lookups are limited to 25 (IN-11)
 
@@ -360,10 +434,13 @@ The assignment asks for details 1 to 7 [A]. The name and status are our addition
 
 ### Input messages
 
-| Situation | Message |
-|---|---|
-| Empty input | Enter at least one CIN or LLPIN, one per line. |
-| Input too large | This text is too long to check. The limit is 50,000 characters. |
+These are about the whole input, not one entry (section 3.1).
+
+| Situation | Code | Message |
+|---|---|---|
+| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
+| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
+| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |
 
 ### Error messages
 
@@ -459,7 +536,7 @@ The values shown in quotes, and the suggested corrections, always come from the
 |---|---|---|---|
 | REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
 | REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
-| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups | [D] |
+| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
 | REL-4 | MUST | One failed lookup does not affect other results | [D] |
 | REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
 | REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
@@ -489,8 +566,8 @@ The values shown in quotes, and the suggested corrections, always come from the
 
 | # | Test | Expected result |
 |---|---|---|
-| T1 | Empty box, or only spaces and blank lines | "Enter at least one…" message. No lookup |
-| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order |
+| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
+| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |
 | T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
 | T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
 | T5 | 25 different valid identifiers | All validated and looked up |
@@ -498,10 +575,35 @@ The values shown in quotes, and the suggested corrections, always come from the
 | T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
 | T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
 | T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
-| T57 | More than 50,000 characters | Clear message. Text kept |
-| T58 | Time the validation of 500 identifiers, without lookups | Under 1 second. Report the measured time. Missing the target does not block release |
+| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |
+| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |
 | T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
 
+**Whole list (section 3.1).** These run without the API:
+
+| # | Test | Expected result |
+|---|---|---|
+| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
+| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
+| T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
+| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
+| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
+| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
+| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
+| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
+| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
+| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
+| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
+| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
+| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
+| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
+| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
+| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
+| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
+| T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
+| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
+| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
+
 ### 14.2 Validation without the API
 
 | # | Input | Expected result |
@@ -738,7 +840,7 @@ Every requirement in the original assignment:
 
 | Original wording | Covered by | Tests |
 |---|---|---|
-| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10 | T2, T5, T6 |
+| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
 | "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
 | "Company or LLP" | OUT-8 | T47, T48 |
 | "Listed or unlisted" | Section 8 | T23–T25 |
@@ -751,7 +853,7 @@ Every requirement in the original assignment:
 | "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
 | "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
 | "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
-| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3 | T1, T6, T8, T10–T22, T57 |
+| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
 | "open for anyone, without signing in" | DEL-2 | T49 |
 | "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
 | "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
````

</details>

<details>
<summary>Output of tool call 190 · 18:57:29</summary>

````text
diff --git a/docs/architecture.md b/docs/architecture.md
index 1169cc8..95cc01c 100644
--- a/docs/architecture.md
+++ b/docs/architecture.md
@@ -56,7 +56,8 @@ cin_checker/
 │   ├── index.html          Page structure
 │   ├── styles.css          Design
 │   └── js/
-│       ├── identifiers.js  Validation and decoding rules (shared with the backend)
+│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
+│       ├── list.js         Checks a whole list and chooses what to look up
 │       ├── codes.js        Known state and company type codes
 │       ├── results.js      Combines decoded and register details
 │       └── app.js          Connects the page: reads input, shows results
@@ -75,6 +76,26 @@ cin_checker/
 - **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
 - **Easy to change:** codes, limits and messages are each kept in one place.
 
+### How `list.js` and `identifiers.js` work together
+
+```
+app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
+       ◄── entries, and ──         ◄──── one result ────────
+           identifiers to look up
+```
+
+| File | Knows about | Does not know about |
+|---|---|---|
+| `identifiers.js` | One entry: what it is, whether it is valid, what it means | Other lines, duplicates or limits |
+| `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
+
+- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
+- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
+- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
+- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
+
+The exact rules and result are in [requirements.md](requirements.md), section 3.1.
+
 ## 4. Request flow: one example
 
 A visitor pastes three lines:
@@ -85,10 +106,10 @@ AAA-0565
 L17110MH1973PLC01978
 ```
 
-1. **Split.** The page makes three entries and keeps the original text of each.
-2. **Validate.** Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
+1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
+2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
 3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
-4. **Request.** The page sends lines 1 and 2 to `/api/lookup`. Line 3 is not sent.
+4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
 5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
 6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
 7. **Reply.** It returns only the fields we need, never the key or registered addresses.
@@ -112,6 +133,8 @@ The reply has one outcome for each identifier:
 | `unavailable` | The lookup failed for another reason, or ran out of time |
 | `not_checked` | Past the limit of 25 |
 
+Our page sends at most 25, so it never causes `not_checked`. That outcome is for requests that skip our page. Entries that `list.js` marks `limit_reached` are never sent, and the page shows both cases as "Register not checked".
+
 **One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
 
 ## 6. What can go wrong
````

</details>

### Claude · 29 December 2026, 18:58:26 IST

`git diff --check` found no whitespace errors (exit code 0). It printed a harmless warning that Git may change line endings from LF to CRLF, which is normal on Windows and doesn't affect the content.

Both full diffs are below. Nothing has changed since my last message, and nothing is staged or committed.

## `git diff --check`

```
warning: in the working copy of 'docs/architecture.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'docs/requirements.md', LF will be replaced by CRLF the next time Git touches it
```

## `docs/requirements.md`

````diff
@@ -6,7 +6,7 @@
 | Deadline | 31 December 2026, 11:59 PM IST |
 | Based on | The original assignment, the developer's decisions, and [research.md](research.md), mainly sections 10 and 11 |
 
-This document says **what** the application must do. It does not choose technologies or describe how to build it.
+This document says **what** the application must do. It does not choose technologies or describe how to build it. Section 3.1 is the one exception: it defines a function's inputs and results, because later parts depend on them.
 
 ## How to read this document
 
@@ -31,7 +31,7 @@ Checked against the original assignment on 29 December 2026. Section 18 maps eve
 | Format validity | Whether the identifier is correctly formed. Checked without any outside data |
 | Register existence | Whether the identifier has a record in the register copy. Needs a lookup |
 | Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer |
-| Register not checked | We did not try the lookup, because the submission had more than 25 eligible identifiers. This is not a failure and not an answer |
+| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure and not an answer |
 | Eligible | Has a valid format, so it can be looked up. Warnings don't matter |
 | Not available | The detail should exist, but we could not get it |
 | Not applicable | The detail does not exist for this kind of entity, such as listing status for an LLP |
@@ -112,22 +112,96 @@ Section 13 lists what is out of scope.
 | ID | Level | Requirement | Source |
 |---|---|---|---|
 | IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
-| IN-2 | MUST | If the input is empty or only spaces, show a message and do nothing else | [A] |
-| IN-3 | MUST | Ignore blank lines between identifiers | [D] |
+| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
+| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines "blank" | [D] |
 | IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
 | IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
 | IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
 | IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
-| IN-8 | MUST | Show a result for **every** submitted line, including duplicates. Mark a repeat, such as "Same as line 1". Never discard duplicates | [D] |
-| IN-9 | MUST | Show results in the order they were submitted, with line numbers | [D] |
+| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as "Same as line 1". Never discard duplicates | [D] |
+| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |
 | IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
 | IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
 | IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
 | IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
-| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text | [A] "very long" input, limit [D] |
+| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
 | IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
 | IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
-| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly | [D] |
+| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |
+
+### 3.1 Checking a whole list (Phase D)
+
+One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:
+
+```
+checkList(text, currentYear) → { error, entries, identifiersToLookUp }
+```
+
+All rules here are MUST and [D].
+
+**Splitting into lines**
+
+| ID | Rule |
+|---|---|
+| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac). The exact pattern is below the table. No other character ends a line |
+| LIST-2 | Line numbers are physical: they start at 1 and count blank lines |
+| LIST-3 | Keep each entry's original text exactly as entered, without its line ending |
+| LIST-4 | A line is blank if the existing `normalize()` returns empty text for it. There is no separate rule. Blank lines are skipped **before** looking for duplicates, so empty text is never used to compare entries |
+
+The splitting pattern. `\r\n` comes first, so that CRLF counts as one line ending, not two:
+
+```js
+/\r\n|\r|\n/
+```
+
+**What `normalize()` removes, checked on 29 December 2026:** all 25 characters JavaScript counts as whitespace, all 65 control characters, and the 43 invisible formatting characters up to U+FFFF. **It does not remove every character that looks empty.** For example, a line with only a Braille blank (U+2800) or a Hangul filler (U+3164) is not blank, and is reported as "Not recognised".
+
+**Checking entries**
+
+| ID | Rule |
+|---|---|
+| LIST-5 | Check every entry that is not blank with the existing `checkIdentifier()`, and keep its result unchanged. One invalid entry never stops the others. Results stay in the submitted order |
+| LIST-6 | Two entries are duplicates if their **normalized** values are the same. Every duplicate points to the first occurrence, not the previous one. Invalid duplicates are marked too. `AAA0565` and `AAA-0565` are not duplicates |
+
+**Choosing lookups**
+
+| ID | Rule |
+|---|---|
+| LIST-7 | Only different, valid, normalized identifiers count towards the limit of 25 (IN-11). CINs and LLPINs share the limit. Invalid entries and duplicates never use a place |
+| LIST-8 | Each entry has one lookup status, from the table below. A valid entry past the limit is still valid and decoded |
+| LIST-9 | `identifiersToLookUp` contains **normalized text values**, each exactly once, in the order they first appeared, and never more than 25 |
+
+| Entry | `lookup` | In `identifiersToLookUp`? |
+|---|---|---|
+| Invalid, whether first or duplicate | `none` | No |
+| Valid, first occurrence, among the first 25 | `needed` | Yes, once |
+| Valid, first occurrence, after the first 25 | `limit_reached` | No |
+| Valid duplicate | Same as its first occurrence | No, it shares the first one's lookup |
+
+`limit_reached` is shown to the user as "Register not checked — lookup limit reached" (IN-16).
+
+**Inputs and whole-list errors**
+
+The checks run in this order, and the first problem stops the rest:
+
+| Order | ID | Check | If it fails |
+|---|---|---|---|
+| 1 | LIST-12 | `currentYear` is a whole number | Throws a `TypeError`, whatever the text is, even if it is empty. This is a mistake in our own code, not a user error. It is the same rule as in `checkIdentifier()` |
+| 2 | LIST-11 | The input is text | Error `NOT_TEXT`. Never convert it to text |
+| 3 | LIST-10 | `text.length` is at most 50,000, checked **before** splitting. Line endings count, and CRLF counts as 2. Exactly 50,000 is accepted | Error `INPUT_TOO_LONG` |
+| 4 | IN-2 | At least one line is not blank | Error `EMPTY_INPUT` |
+
+`text.length` counts most characters as 1, but emoji and some rare characters as 2 or more.
+
+**The result (LIST-13)** always has the same three parts:
+
+| Part | Normally | After a whole-list error |
+|---|---|---|
+| `error` | `null` | `{ code, message }` |
+| `entries` | One result for each line that is not blank | `[]` |
+| `identifiersToLookUp` | As in LIST-9 | `[]` |
+
+Each entry has `line`, `sameAsLine` (the first occurrence's line, or `null`) and `lookup`, plus everything `checkIdentifier()` returns: `kind`, `original`, `normalized`, `valid`, `errors`, `warnings` and `decoded`. Problems with one entry stay in that entry's `errors`, never in the whole-list `error`.
 
 ### Why lookups are limited to 25 (IN-11)
 
@@ -360,10 +434,13 @@ The assignment asks for details 1 to 7 [A]. The name and status are our addition
 
 ### Input messages
 
-| Situation | Message |
-|---|---|
-| Empty input | Enter at least one CIN or LLPIN, one per line. |
-| Input too large | This text is too long to check. The limit is 50,000 characters. |
+These are about the whole input, not one entry (section 3.1).
+
+| Situation | Code | Message |
+|---|---|---|
+| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
+| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
+| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |
 
 ### Error messages
 
@@ -459,7 +536,7 @@ The values shown in quotes, and the suggested corrections, always come from the
 |---|---|---|---|
 | REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
 | REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
-| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups | [D] |
+| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
 | REL-4 | MUST | One failed lookup does not affect other results | [D] |
 | REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
 | REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
@@ -489,8 +566,8 @@ The values shown in quotes, and the suggested corrections, always come from the
 
 | # | Test | Expected result |
 |---|---|---|
-| T1 | Empty box, or only spaces and blank lines | "Enter at least one…" message. No lookup |
-| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order |
+| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
+| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |
 | T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
 | T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
 | T5 | 25 different valid identifiers | All validated and looked up |
@@ -498,10 +575,35 @@ The values shown in quotes, and the suggested corrections, always come from the
 | T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
 | T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
 | T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
-| T57 | More than 50,000 characters | Clear message. Text kept |
-| T58 | Time the validation of 500 identifiers, without lookups | Under 1 second. Report the measured time. Missing the target does not block release |
+| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |
+| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |
 | T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
 
+**Whole list (section 3.1).** These run without the API:
+
+| # | Test | Expected result |
+|---|---|---|
+| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
+| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
+| T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
+| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
+| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
+| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
+| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
+| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
+| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
+| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
+| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
+| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
+| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
+| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
+| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
+| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
+| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
+| T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
+| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
+| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
+
 ### 14.2 Validation without the API
 
 | # | Input | Expected result |
@@ -738,7 +840,7 @@ Every requirement in the original assignment:
 
 | Original wording | Covered by | Tests |
 |---|---|---|
-| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10 | T2, T5, T6 |
+| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
 | "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
 | "Company or LLP" | OUT-8 | T47, T48 |
 | "Listed or unlisted" | Section 8 | T23–T25 |
@@ -751,7 +853,7 @@ Every requirement in the original assignment:
 | "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
 | "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
 | "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
-| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3 | T1, T6, T8, T10–T22, T57 |
+| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
 | "open for anyone, without signing in" | DEL-2 | T49 |
 | "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
 | "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
````

## `docs/architecture.md`

````diff
@@ -56,7 +56,8 @@ cin_checker/
 │   ├── index.html          Page structure
 │   ├── styles.css          Design
 │   └── js/
-│       ├── identifiers.js  Validation and decoding rules (shared with the backend)
+│       ├── identifiers.js  Validation and decoding rules for one entry (shared with the backend)
+│       ├── list.js         Checks a whole list and chooses what to look up
 │       ├── codes.js        Known state and company type codes
 │       ├── results.js      Combines decoded and register details
 │       └── app.js          Connects the page: reads input, shows results
@@ -75,6 +76,26 @@ cin_checker/
 - **Why `src/` is separate:** its code uses the API key and must never be sent to the browser.
 - **Easy to change:** codes, limits and messages are each kept in one place.
 
+### How `list.js` and `identifiers.js` work together
+
+```
+app.js ── all the text ──► list.js ── one line at a time ──► identifiers.js ──► codes.js
+       ◄── entries, and ──         ◄──── one result ────────
+           identifiers to look up
+```
+
+| File | Knows about | Does not know about |
+|---|---|---|
+| `identifiers.js` | One entry: what it is, whether it is valid, what it means | Other lines, duplicates or limits |
+| `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
+
+- **`list.js` makes no API calls.** It only prepares `identifiersToLookUp`, a list of up to 25 different valid identifiers. Later, `app.js` sends that list to the backend.
+- **Why a separate file:** each file has one job, and the tested rules for single entries stay unchanged.
+- **Matching replies to lines:** the backend replies for each identifier, and the page matches replies by normalized value, not by position. Duplicates therefore share one reply.
+- **The backend does not rely on this.** It still checks every identifier and applies the limit of 25 itself.
+
+The exact rules and result are in [requirements.md](requirements.md), section 3.1.
+
 ## 4. Request flow: one example
 
 A visitor pastes three lines:
@@ -85,10 +106,10 @@ AAA-0565
 L17110MH1973PLC01978
 ```
 
-1. **Split.** The page makes three entries and keeps the original text of each.
-2. **Validate.** Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
+1. **Split.** The page passes the text to `checkList()` in `list.js`, which makes three entries and keeps the line number and original text of each.
+2. **Validate.** `list.js` checks each entry with `checkIdentifier()`. Lines 1 and 2 are valid. Line 3 is invalid: "A CIN has 21 characters. This one has 20."
 3. **Decode and show.** Line 1 immediately shows Company, Listed, Maharashtra, 1973, Public limited. Line 2 shows only "LLP", because an LLPIN contains nothing else. Both say "Checking the register…".
-4. **Request.** The page sends lines 1 and 2 to `/api/lookup`. Line 3 is not sent.
+4. **Request.** The page sends `identifiersToLookUp`, here lines 1 and 2, to `/api/lookup`. Line 3 is not sent.
 5. **Check again.** The backend validates both itself, because anyone can send it a request without using our page.
 6. **Look up.** The backend adds the secret key and asks data.gov.in about each one.
 7. **Reply.** It returns only the fields we need, never the key or registered addresses.
@@ -112,6 +133,8 @@ The reply has one outcome for each identifier:
 | `unavailable` | The lookup failed for another reason, or ran out of time |
 | `not_checked` | Past the limit of 25 |
 
+Our page sends at most 25, so it never causes `not_checked`. That outcome is for requests that skip our page. Entries that `list.js` marks `limit_reached` are never sent, and the page shows both cases as "Register not checked".
+
 **One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.
 
 ## 6. What can go wrong
````

## Next

When you and your mentor are happy with these:

1. **May I commit these two files** as `docs: define whole-list handling`? Your trial export would stay out of the commit.
2. **Shall I then implement Phase D?**

## User message 31 · 29 December 2026, 19:01:18 IST



<pasted_content id="54b1">
Make the following two small corrections to the Phase D documentation, then commit only the two approved documentation files.

### 1. Update `docs/requirements.md`

**T69 — Invisible characters**

Add a test case confirming that U+2800 (Braille Pattern Blank) and U+3164 (Hangul Filler) are NOT treated as blank lines by the existing `normalize()` function.

Expected behaviour:
- These lines must not be silently skipped.
- They must be processed as entries by `checkIdentifier()`.
- They should produce the appropriate unrecognised/invalid identifier result.
- Preserve the existing documented normalization behaviour; do not change implementation.

**T84 — Non-text input**

Clarify that all T84 test cases must use a valid `currentYear`.

Reason: `checkList()` validates `currentYear` before checking the input type. An invalid or missing year would throw `TypeError` first and would not test the `NOT_TEXT` behaviour.

### 2. Review the changes

Before committing:
- Inspect the diff.
- Ensure only the two requested test descriptions changed.
- Do not alter any implementation files.
- Do not change any other requirements or architecture decisions.
- Run `git diff --check`.
- Run the existing test suite if practical, confirming the current 97 tests still pass.

### 3. Commit

Stage and commit **only**:

- `docs/requirements.md`
- `docs/architecture.md`

Use this exact commit message:

`docs: define whole-list handling`

Do not stage or commit `ai-chats/claude-code/cin-checker-full-chat.md` or any other file.

### 4. Stop and report

After committing:
- Show the commit hash and commit message.
- Show the files included in the commit.
- Show the test result.
- Show `git status --short`.
- Confirm whether the working tree is clean.

**Important boundaries:**
- Do not begin Phase D implementation.
- Do not create `list.js` or `tests/list.test.js`.
- Do not push to GitHub.
- Do not deploy anything.
- Stop after reporting the commit.
</pasted_content id="54b1">


*[29 December 2026, 19:01:19 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 18:58:21</summary>

```text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend; reviews with a "JavaScript mentor") is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; current date 29 Dec 2026). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable changes, tests alongside code, stop for approval at each phase.

**Assignment essentials:** web page where someone pastes CINs/LLPINs one per line and gets: valid or not (and exactly what is wrong), Company or LLP, listed/unlisted, state, year, company type. Free host, open without sign-in, clear on first use, phone and laptop, good behaviour for empty/wrong/very long input ("We'll paste in tricky numbers"). Submit: live link, public GitHub repo, every AI conversation unedited as `.md` in `ai-chats/` (plus share links for Claude.ai/ChatGPT; "Don't ask the AI to write out the chat for you"), video ~5 min/10 max, camera on, unscripted (script = disqualified). Scoring: AI steering 35, architecture 20, functionality 20, presentation 15, design 10. Name/status/register lookup are our additions.

**Progress:** setup, research, requirements, architecture (approved), Phase A (one CIN), Phase B (warnings), Phase C (LLPIN + recognition) all complete and committed. **Phase D (whole-list handling)**: plan approved with refinements; documentation updated but **not committed**; implementation **NOT started and not approved**.

**Most recent request:** the user ran `git diff --check` and `git diff -- docs/requirements.md docs/architecture.md` (wants to see the output). I ran the commands; the reply showing the output to the user had **not yet been written**.

## 2. Key Technical Concepts

- Approved architecture: plain HTML/CSS/vanilla JS modules, one Node.js 24 serverless function, shared validation rules in `public/js/`, Node built-in test runner, no dependencies, Vercel Hobby in Mumbai (`bom1`) subject to early hosting test (Cloudflare Workers backup). No React/Express/TypeScript/database.
- CIN `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`; LLPIN `^[A-Z]{3}-[0-9]{4}$`.
- data.gov.in API: `https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a?api-key=…&format=json&filters[CIN]=<id>&limit=…`; key in URL → never log full URLs; found → total 1; absent → 200 with empty list; 429 seen after ~90 lookups; some requests hang; LLPIN uses same `CIN` field; fields `CompanyName, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass, CompanyStatus…`.
- Lookup rules: max 25 different valid identifiers, 3 concurrent, 8s timeout, one retry (~1s) only for timeout/connection/500/502/503/504, never on 429; stop after 429; 30s total. Backend outcomes: `found`, `not_found`, `rate_limited`, `unavailable`, `not_checked`. Failure must never become "not found".
- Build order: core page → early hosting test with one real lookup → register integration → final deployment.
- Vercel notes: preview URLs need login by default (submit production domain, test in private window); env var changes need redeploy; default region is US so set `bom1`; Hobby commercial-use unverified.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch `main`, no remote. Commits: `cdfe8ef` setup; `f69ad66` docs: add approved requirements and architecture; `633fe99` docs: add CIN and LLPIN research with sources; `6c05293` feat: add CIN validation and decoding; `36d5203` feat: add CIN warnings; `2ca654b` feat: add LLPIN checks and entry recognition.

Tracked files: `.gitignore, CLAUDE.md, ai-chats/.gitkeep, docs/{.gitkeep,architecture.md,requirements.md,research.md}, package.json, public/.gitkeep, public/js/{codes.js,identifiers.js}, src/.gitkeep, tests/{.gitkeep,identifiers.test.js}`. `.env` (user-created, holds `DATA_GOV_IN_API_KEY`) is ignored. **Do not exist yet:** `public/index.html`, `styles.css`, `app.js`, `results.js`, `list.js`, `api/lookup.js`, `src/register.js`, `scripts/`, `vercel.json`.

- **`package.json`**: `"type":"module"`, `engines.node "24.x"`, `scripts.test "node --test"`, no dependencies.
- **`public/js/codes.js`**: `STATES` (47 codes incl. `CT: "Chhattisgarh"` with comment on unofficial evidence; `CG` excluded), `COMPANY_TYPES` (10), `TYPE_NOTES` (`NPL` note: "This meaning comes from secondary sources, not from official data.").
- **`public/js/identifiers.js`** (289 lines): exports `checkCin(original, currentYear)` → `{original, normalized, valid, errors, warnings, decoded}`; `currentYearInIndia(now = new Date())` (Asia/Kolkata via Intl); `normalize(text)` (returns "" for non-text); `checkIdentifier(original, currentYear)` → adds `kind` (`CIN|LLPIN|FOREIGN|UNKNOWN`), using ordered `RECOGNITION_RULES` (TOO_LONG >100, MULTIPLE, LLPIN, CIN 21, LLPIN errors, CIN errors, FOREIGN). Both check functions throw `TypeError` first if `!Number.isInteger(currentYear)` (message e.g. "checkIdentifier needs the current year as a whole number"). Error codes: NOT_TEXT, CIN_LENGTH/CHARACTERS/LISTING/INDUSTRY/STATE/YEAR/TYPE/NUMBER, LLPIN_FORMAT, LLPIN_HYPHEN, TOO_LONG, MULTIPLE_ON_LINE ("Enter one identifier per line, without commas or semicolons."), FOREIGN_NOT_SUPPORTED, NOT_RECOGNISED. Warnings: UNKNOWN_STATE_CODE, UNKNOWN_TYPE_CODE, FUTURE_YEAR, VERY_OLD_YEAR (<1850). Must stay unchanged in Phase D.
- **`tests/identifiers.test.js`**: 97 tests, 15 suites.
- **`CLAUDE.md`**: status shows A, B, C complete, "D. Whole list … not started" (correct; don't mark complete yet). Rule: record every validation rule in `docs/` before implementing.
- **`docs/research.md`**: committed, unchanged; do not edit.
- **`docs/requirements.md`** (MODIFIED, UNCOMMITTED, ~+117/−19 lines): new section 3.1 "Checking a whole list (Phase D)" with LIST-1..LIST-13; clarified IN-2, 3, 8, 9, 13, 17; Terms "25 different"; section 10 input messages with codes `EMPTY_INPUT`, `INPUT_TOO_LONG`, `NOT_TEXT`; REL-3/T58 benchmark only; T1, T2, T57 updated; new tests T67–T86; section 18 links; intro exception sentence.
- **`docs/architecture.md`** (MODIFIED, UNCOMMITTED): `list.js` in file tree, new subsection "How `list.js` and `identifiers.js` work together", request flow steps 1, 2, 4, note on `not_checked` vs `limit_reached`.
- **`ai-chats/claude-code/cin-checker-full-chat.md`**: untracked, the user's trial `/export` (180,593 bytes, incomplete). Leave alone; don't commit yet. (The user's earlier empty `phaseA-D.md` is gone.)

**Approved `checkList(text, currentYear)` contract** (future `public/js/list.js`; constants planned `MAX_INPUT_LENGTH` = 50,000, `MAX_LOOKUPS` = 25; tests in `tests/list.test.js`): returns always `{ error, entries, identifiersToLookUp }`. Order: (1) `currentYear` integer else throw TypeError, even with empty/non-text input; (2) non-string → `NOT_TEXT` "This input is not text, so it cannot be checked."; (3) `text.length > 50000` before splitting → `INPUT_TOO_LONG` "This text is too long to check. The limit is 50,000 characters."; (4) split `/\r\n|\r|\n/`, physical line numbers from 1 counting blanks; blank = `normalize(line) === ""`, skipped before duplicate detection; (5) `checkIdentifier()` per line, result unchanged; (6) no entries → `EMPTY_INPUT` "Enter at least one CIN or LLPIN, one per line.". Entry = `line`, `sameAsLine` (first occurrence's line or null), `lookup` (`"needed"|"limit_reached"|"none"`), plus everything from `checkIdentifier()`. Duplicates by normalized value via a `Map`, inherit first occurrence's lookup; invalid → `none`; only unique valid identifiers count to 25 (CIN and LLPIN share); `identifiersToLookUp` = normalized strings, once each, first-occurrence order, ≤25. Whole-list errors return empty arrays. No API requests.

## 4. Errors and fixes

- Documents initially folded "rate limited" into "unavailable" → made a separate outcome.
- `CT` was removed at the user's request; I showed evidence (Godawari Power and Ispat, Raipur, `L27106CT1999PLC013756`; one published list) and the user restored it with a qualifying comment; `CG` stays unknown.
- Mutation script assertion matched twice → reran corrected; all caught.
- Time-zone tests: Git Bash `TZ` for LA/Kiritimati had not taken effect, and tests missed a deleted `Asia/Kolkata` on an IST machine → added a test that changes `process.env.TZ`; verified via Python-run in 4 zones.
- Phase C: my test example `AAA-0565 Terra Nova` (19 chars) is treated as a mistyped CIN under rule 6 → corrected the test and recorded it as a known limit.
- I had shortened the multiple-identifier message; the user had it restored exactly to "Enter one identifier per line, without commas or semicolons."
- My Phase D plan checked text before the year, and had a 1-second unit test → corrected: year first; benchmark separate.
- Regex inside a Markdown table needed escaped pipes (would be broken if copied raw) → moved to a code block below the table.

## 5. Problem Solving / checks run and results

- Phase A: 40 tests passed, 10/10 deliberate mistakes caught; codes identical to requirements tables. Phase B: 55 passed, 10 mistakes caught, passes in UTC/LA/IST/Kiritimati. Phase C: 97 passed, 21/21 mistakes caught; `checkCin()` first 183 lines identical to the previous commit; old 55 tests pass against new code.
- Secrets: API key not in project files, Git history, or 30 Claude Code log files (last scanned in Phase C); each commit's staged files scanned clean.
- Phase D (in-memory trials, nothing saved): the 25/26 boundary and duplicate cases gave the documented results; 500 entries ≈20 ms, 2,272 CINs ≈25 ms, 25,000 one-letter lines ≈40 ms. Drawing 25,000 results on the page is still an untested freeze risk.
- `normalize()` verified: removes 25 whitespace, 65 control, 43 format characters (up to U+FFFF) at both ends; keeps e.g. U+2800, U+3164, U+034F, variation selectors, and 127 format characters above U+FFFF.
- `checkIdentifier()` accepts any integer year incl. 0 and −1; rejects undefined, null, "2026", 2026.5, NaN, Infinity with TypeError.
- After the documentation update: 97 tests pass; `public/`, `tests/`, `package.json`, `CLAUDE.md`, `docs/research.md` identical to `2ca654b`; nothing staged; no duplicate test IDs (86 total).
- **Latest:** `git diff --check` exit code 0 (only harmless "LF will be replaced by CRLF" warnings for the two docs); both diffs displayed in full and as expected.

**Chat export issue:** the chat was compacted ~4:25 PM IST on 29 Dec; the `/export` file begins after compaction, missing the first 12 user messages plus `/autocompact` (11:06 AM–4:08 PM) and replies. Full log intact: `C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl`. I recommended: ask FileSure (gave a draft message), then write `scripts/export-chat.js` (word-for-word mechanical copy, stops if API key found) after Phase D, run once at the end, submit alongside a fresh `/export` (which gives plain text and refuses existing files). The user hasn't answered on the script yet. This second compaction makes the script/log even more important.

**Unresolved, non-blocking:** how the backend reuses the limit of 25 (decide in backend phase); where the benchmark lives (suggest run by hand); any integer accepted as year (suggest leaving); T58 page freeze risk; `ULL/FLC/PLN` meanings, official MCA state list, data licence attribution text; whether the API works from Vercel Mumbai.

## 6. All user messages

From the earlier summary:
1. Project kickoff: objective, deliverables, role, rules; structure only; "Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."
2. `/autocompact auto`; verify setup, stop.
3. Approved verification and three CLAUDE.md additions; `git init`, no commit.
4. Branch `main`, keep Git identity; commit `chore: initialize CIN Checker project structure`.
5. Approved research; create `docs/research.md`.
6. ("Tool loaded." turn.)
7. Supplementary data-source investigation.
8. API key saved in `.env`; feasibility tests with security rules (verbatim): "Read the API key from `.env` locally. Never print, display, log, or expose the API key. Never put the key in source code, documentation, Git commits, or AI chat logs. Do not modify `.env` or `.gitignore`. Do not commit anything. Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary. Prefer Node.js built-in capabilities."
9. Approved requirements phase; "API key stays in backend environment variables. Never expose the key to frontend code. Never log secrets."; do not edit `docs/research.md`.
10. Reconcile with the original assignment.
11. Pasted original assignment + 7 decisions.
12. Validate all/look up max 25; build order; etc.
13. Approved proposals 1–45 with 7 qualifications; proposal 46 not yet; propose architecture.

Since then:
14. Final decisions: proposal 46 approved (email and Windows username may be public; keep Git author; don't rewrite commits). Verbatim: "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." Architecture approved; commit docs; propose file structure. Working approach: explain what/why before changes, small reviewable changes, explain JS concepts, tests alongside, show relevant code, edge cases, short understanding-check questions, no needless rewrites, no next major phase without review; "No more research or scope expansion unless a genuine blocker appears."
15. Approved structure and A→B→C→D; commit research.md; update folder guide; implement Phase A only.
16. Phase A targeted changes (non-string input, remove CT, keep future years, NPL qualified, tests).
17. Final Phase A adjustments (restore CT with comment, update requirements, CLAUDE.md, tests).
18. Pre-commit checks and staging of six files.
19. Commit `feat: add CIN validation and decoding`; verify.
20. Approved Phase B with requirements/constraints.
21. Approved Phase B commit `feat: add CIN warnings`; keep local.
22. Phase C plan broadly approved; `AAA 0565` case conditions; check requirements first, no modifications.
23. Approved Phase C (A–D), dynamic messages, preserve `checkCin()`.
24. Asked for the four git diffs.
25. Phase C approved: restore message exactly, test, commit `feat: add LLPIN checks and entry recognition`; strict boundaries (no push, deploy, Phase D, dependencies, refactor; "Do not make any additional changes without asking me first.").
26. "How can I store this chat in phaseA-D.md file I created just now, and should i export before phase D or after phase D"
27. Showed the export starts after compaction ("the exported chat starts here").
28. Phase D investigation and planning ONLY, with A–I response format; will review with JavaScript mentor.
29. Revise the Phase D plan with 10 points; show exact return structure and revised tests; no file changes.
30. Phase D final review: design approved with refinements A–G; update ONLY `docs/requirements.md` and `docs/architecture.md`. Restrictions: "Do NOT create `public/js/list.js` yet. Do NOT create `tests/list.test.js` yet. Do NOT modify any implementation code. Do NOT modify existing tests. Do NOT install dependencies. Do NOT refactor anything. Do NOT commit, push or deploy. Do NOT expose or print API keys, environment variables or secrets. Do NOT mark Phase D implementation as complete." "Stop after documentation updates. Wait for my mentor review and explicit approval before implementing Phase D."
31. **Latest:** `git diff --check` / `git diff -- docs/requirements.md docs/architecture.md`

## 7. Pending Tasks

1. Present the output of the user's two git commands (see section 8).
2. Awaiting approval: commit the two docs (suggested message `docs: define whole-list handling`), then implement Phase D (`public/js/list.js`, `tests/list.test.js`, CLAUDE.md status), with full tests, deliberate-mistake check and benchmark reported separately, then stop for review before committing.
3. Awaiting the user's answer: chat export script and whether FileSure accepts it.
4. Later, with approval at each phase: page (HTML/CSS/app.js/results.js), early hosting test, backend/register integration, deployment, public repo, chat exports, video (user makes it; no script). User must provide a Vercel account, public GitHub repo, and enter the API key in Vercel themselves.

## 8. Current Work

The user asked for `git diff --check` and the diffs of `docs/requirements.md` and `docs/architecture.md`. I ran them read-only: `--check` found no problems (exit 0; only LF/CRLF notices), and both diffs matched what I reported earlier. Nothing changed, staged or committed. Working tree: ` M docs/architecture.md`, ` M docs/requirements.md`, `?? ai-chats/claude-code/cin-checker-full-chat.md`. The reply to the user was still to be written. Earlier, when the user asked for diffs, I reproduced them in full in the reply because tool output isn't reliably visible to them.

## 9. Optional Next Step

Reply to the latest request ("git diff --check" and "git diff -- docs/requirements.md docs/architecture.md"): report that the check is clean (exit code 0, LF/CRLF notices harmless), show the two diffs (rerun the read-only commands to reproduce them accurately), state nothing is staged or committed, and restate the open questions: documentation approval by the user and mentor, and whether to commit the two files as `docs: define whole-list handling`. Then stop: "Wait for my mentor review and explicit approval before implementing Phase D."

**Style constraints in force:** plain language; markdown links for file references; start with a "Written for: …" line when handing over something for another reader (e.g. the mentor); they/them for unstated pronouns; no spawning agents unless asked (web-fetch excepted); commit messages end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>` unless the user gives an exact command/message; never edit files in `ai-chats/`; never write out the chat or a video script; don't modify `.env`, `.gitignore` or `docs/research.md`.

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
```

</details>

### Claude · 29 December 2026, 19:01:21 IST

I'll save the current version for comparison and confirm how the two characters really behave, then make the edits.

<details>
<summary>Tool call 191 · Grep: ^\| T(69|84) · 19:01:22</summary>

**pattern:**

```text
^\| T(69|84) 
```

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**output_mode:** `content`

</details>

<details>
<summary>Output of tool call 191 · 19:01:22</summary>

```text
588:| T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
603:| T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
```

</details>

<details>
<summary>Tool call 192 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:01:23</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `580`

**limit:** `28`

</details>

<details>
<summary>Output of tool call 192 · 19:01:23</summary>

```text
580	| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
581	
582	**Whole list (section 3.1).** These run without the API:
583	
584	| # | Test | Expected result |
585	|---|---|---|
586	| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
587	| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
588	| T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
589	| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
590	| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
591	| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
592	| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
593	| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
594	| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
595	| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
596	| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
597	| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
598	| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
599	| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
600	| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
601	| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
602	| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
603	| T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
604	| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
605	| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
606	
607	### 14.2 Validation without the API
```

</details>

<details>
<summary>Tool call 193 · Bash: Back up both docs and check how the two characters are handled · 19:01:24</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S" && cp docs/requirements.md "$S/requirements.before.md" && cp docs/architecture.md "$S/architecture.before.md" && git status --short && node --input-type=module -e '
import { normalize, checkIdentifier } from "./public/js/identifiers.js";
for (const c of ["\u2800","\u3164"]) { const r = checkIdentifier(c, 2026); console.log("U+"+c.codePointAt(0).toString(16), "blank:", normalize(c)==="", r.kind, r.valid, r.errors.map(e=>e.code)); }'
```

**description:** `Back up both docs and check how the two characters are handled`

</details>

<details>
<summary>Output of tool call 193 · 19:01:59</summary>

```text
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/
U+2800 blank: false UNKNOWN false [ 'NOT_RECOGNISED' ]
U+3164 blank: false UNKNOWN false [ 'NOT_RECOGNISED' ]
```

</details>

### Claude · 29 December 2026, 19:02:00 IST

Both characters behave as you described: they aren't blank and are reported as `NOT_RECOGNISED`. Now the two edits.

<details>
<summary>Tool call 194 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:02:03</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
| T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
```

**new_string:**

```text
| T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, because `normalize()` keeps these characters. Each is an entry checked by `checkIdentifier()`, and is invalid with `NOT_RECOGNISED` |
```

</details>

<details>
<summary>Tool call 195 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:02:04</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
| T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
```

**new_string:**

```text
| T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
```

</details>

<details>
<summary>Tool call 196 · Bash: Confirm only two lines changed, then run the whitespace check and tests · 19:02:06</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
echo "== requirements: before vs now"; git diff --no-index --stat "$S/requirements.before.md" docs/requirements.md 2>/dev/null; diff "$S/requirements.before.md" docs/requirements.md
echo "== architecture: before vs now"; cmp "$S/architecture.before.md" docs/architecture.md && echo identical
echo "== check"; git diff --check; echo "exit $?"
echo "== status"; git status --short
echo "== tests"; npm test 2>&1 | tail -12
```

**description:** `Confirm only two lines changed, then run the whitespace check and tests`

</details>

<details>
<summary>Output of tool call 194 · 19:02:07</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.
```

</details>

<details>
<summary>Output of tool call 195 · 19:02:11</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
600	| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has th… [+41 chars]
601	| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
602	| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
[your edit]
604	| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
605	| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
606	
```

</details>

<details>
<summary>Output of tool call 196 · 19:02:16</summary>

```text
== requirements: before vs now
 .../scratchpad/requirements.before.md => docs/requirements.md         | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
588c588
< | T69 | Lines with only spaces, tabs or characters that `normalize()` removes | Blank |
---
> | T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, because `normalize()` keeps these characters. Each is an entry checked by `checkIdentifier()`, and is invalid with `NOT_RECOGNISED` |
603c603
< | T84 | `null`, `undefined`, a number, a list and an object as the whole input | `NOT_TEXT`, without crashing. Nothing is converted to text |
---
> | T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
== architecture: before vs now
identical
== check
warning: in the working copy of 'docs/architecture.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'docs/requirements.md', LF will be replaced by CRLF the next time Git touches it
exit 0
== status
 M docs/architecture.md
 M docs/requirements.md
?? ai-chats/claude-code/
== tests
  ✔ 21 characters is a CIN, even with a dash or spaces inside (0.1756ms)
  ✔ a CIN with the wrong length is still a CIN from 18 to 24 characters (0.3038ms)
  ✔ a dash means an LLPIN up to 10 characters only (0.0926ms)
✔ T66: when several recognition rules match, the first one wins (1.4641ms)
ℹ tests 97
ℹ suites 15
ℹ pass 97
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 210.5612
```

</details>

### Claude · 29 December 2026, 19:02:18 IST

Only T69 and T84 changed, and all 97 tests pass. Next I'll stage the two files, check the staged content for the API key, and commit.

<details>
<summary>Tool call 197 · Bash: Stage the two docs, check for the API key, commit and report · 19:02:21</summary>

**command:**

```bash
set -e
git add -- docs/requirements.md docs/architecture.md 2>/dev/null
STAGED=$(git diff --cached --name-only); echo "staged:"; echo "$STAGED"
[ "$STAGED" = "$(printf 'docs/architecture.md\ndocs/requirements.md')" ] || { echo "UNEXPECTED STAGED FILES"; exit 1; }
git diff --cached | node -e '
const fs=require("fs");const m=fs.readFileSync(".env","utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["\x27]?([^"\x27\r\n]+)/m);
if(!m){console.log("key not readable: stop");process.exit(1)}
const found=fs.readFileSync(0,"utf8").includes(m[1].trim());console.log("API key in staged changes:",found);process.exit(found?1:0)'
git commit -q -m "docs: define whole-list handling"
echo "== commit"; git log -1 --format='%h %H%n%B'
echo "== files"; git show --stat --format= HEAD
echo "== status"; git status --short
echo "== untracked files"; git ls-files --others --exclude-standard
echo "== remotes"; git remote -v
echo "== not started"; ls public/js tests
```

**description:** `Stage the two docs, check for the API key, commit and report`

</details>

<details>
<summary>Output of tool call 197 · 19:02:25</summary>

```text
staged:
docs/architecture.md
docs/requirements.md
API key in staged changes: false
== commit
117cd97 117cd9737f4cf510880e993914d4e9db019287fd
docs: define whole-list handling

== files
 docs/architecture.md |  31 ++++++++++--
 docs/requirements.md | 140 ++++++++++++++++++++++++++++++++++++++++++++-------
 2 files changed, 148 insertions(+), 23 deletions(-)
== status
?? ai-chats/claude-code/
== untracked files
ai-chats/claude-code/cin-checker-full-chat.md
== remotes
== not started
public/js:
codes.js
identifiers.js

tests:
identifiers.test.js
```

</details>

### Claude · 29 December 2026, 19:02:30 IST

Both corrections are made, and the two documentation files are committed locally. Nothing was pushed or deployed, and Phase D has not been started.

## Commit

| | |
|---|---|
| **Hash** | `117cd97` (`117cd9737f4cf510880e993914d4e9db019287fd`) |
| **Message** | `docs: define whole-list handling` |
| **Files** | [docs/architecture.md](docs/architecture.md), [docs/requirements.md](docs/requirements.md) |
| **Size** | 148 lines added, 23 removed |

I used your exact message, so there is no `Co-Authored-By` line.

## The two corrections

Compared with the version you reviewed, only these two lines changed. `architecture.md` is identical to that version.

- **T69:** now has two parts.
  - **(a)** Lines containing only characters that `normalize()` removes are blank and skipped.
  - **(b)** A line with only U+2800 or only U+3164 is not blank and is never skipped. `checkIdentifier()` checks it and reports it as invalid with `NOT_RECOGNISED`. I ran both characters through the existing code, and it already does this.
- **T84:** every case must use a valid `currentYear`. The year is checked first, so a bad one would throw a `TypeError` before the input is looked at.

## Checks

- **Tests:** all 97 pass.
- **`git diff --check`:** no problems (exit code 0), apart from the same harmless line-ending warnings.
- **API key:** not in the committed changes.

## Working tree

`git status --short` shows:

```
?? ai-chats/claude-code/
```

**The working tree is not completely clean.** That folder contains one untracked file, your trial export `cin-checker-full-chat.md`, which I left out as you asked. All tracked files are committed with no changes left.

I've stopped here and will start Phase D only when you approve it.

## User message 32 · 29 December 2026, 19:03:31 IST



<pasted_content id="54b1">
We are now authorized to begin **Phase D: Whole-list handling** for the CIN/LLPIN Checker.

The Phase D requirements and architecture have already been documented and committed in:

`117cd97` — `docs: define whole-list handling`

Your task is to implement Phase D according to those documents.

## 1. First inspect the existing project

Before editing anything, inspect:

- `docs/requirements.md` — especially Phase D requirements and LIST-1 through LIST-13.
- `docs/architecture.md`
- `public/js/identifiers.js`
- `public/js/codes.js`
- Existing tests and the test-running command.

Understand the exact exported API and behaviour of `checkIdentifier()` and `normalize()`.

Do not assume their behaviour. Reuse the existing implementation rather than duplicating or changing its logic.

## 2. Implementation scope

Create only:

- `public/js/list.js`
- `tests/list.test.js`

Implement:

`checkList(text, currentYear)`

It must return:

`{ error, entries, identifiersToLookUp }`

Follow the documented requirements precisely, including:

- CRLF, LF and CR line endings.
- Physical line numbering, including skipped blank lines.
- Preserving original line content.
- Skipping blank lines according to the existing `normalize()` behaviour.
- Validating every nonblank entry independently.
- Mixed CIN and LLPIN support.
- Duplicate detection using normalized identifiers.
- Pointing duplicates to their first occurrence.
- Retaining duplicates rather than discarding them.
- A shared limit of 25 unique valid identifiers for lookup.
- Correct lookup statuses: `needed`, `limit_reached`, and `none`.
- Correct whole-input errors and validation precedence.
- The 50,000-character whole-input limit.
- Existing per-identifier 100-character behaviour.

`identifiersToLookUp` must contain normalized identifiers once each, in first-occurrence order, with a maximum of 25.

## 3. Important validation order

Follow the documented order exactly:

1. Validate `currentYear`; throw `TypeError` if invalid, even when input is empty.
2. Validate that `text` is a string; otherwise return `NOT_TEXT`.
3. Check the 50,000-character limit before splitting.
4. Check for empty or entirely blank input.
5. Process individual lines.

Do not silently coerce non-string inputs.

## 4. Tests

Create comprehensive tests in `tests/list.test.js`.

Cover the documented Phase D test cases, including:

- All supported line endings and mixed line endings.
- Blank lines and physical line numbers.
- Original and normalized values.
- CIN and LLPIN entries together.
- Valid, invalid and warning-producing entries.
- Valid and invalid duplicates.
- Duplicate references to the first occurrence.
- 24, 25 and 26 unique valid identifiers.
- Duplicate entries not consuming lookup slots.
- Correct lookup statuses before and after the limit.
- Exactly 50,000 characters and 50,001 characters.
- Non-string input with a valid `currentYear`.
- Invalid and missing `currentYear`.
- Whole-input errors returning empty arrays.
- T69: characters removed by `normalize()` are skipped; U+2800 and U+3164 are not skipped and produce `NOT_RECOGNISED`.

Do not modify existing Phase A–C tests to make them pass.

## 5. Constraints

- Do not modify `identifiers.js` or `codes.js`.
- Do not modify documentation.
- Do not add dependencies.
- Do not make API calls or implement register lookup.
- Do not create UI or backend files.
- Do not refactor unrelated code.
- Do not stage or commit anything.
- Do not push or deploy.
- Leave `ai-chats/claude-code/cin-checker-full-chat.md` untouched.

## 6. Final verification and report

Run the complete existing test suite, not just the new tests.

Report:

1. Files created or modified.
2. How `checkList()` works.
3. Any assumptions or ambiguities encountered.
4. New test coverage.
5. Complete test results, including the previous 97 tests.
6. `git diff --check` result.
7. `git status --short`.

Stop after implementation and reporting. Wait for my review before making further changes or committing.
</pasted_content id="54b1">


### Claude · 29 December 2026, 19:03:33 IST

I'll read the documents and the existing code before writing anything.

<details>
<summary>Tool call 198 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js · 19:03:33</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\identifiers.js`

</details>

<details>
<summary>Output of tool call 198 · 19:03:33</summary>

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
<summary>Tool call 199 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:03:34</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `105`

**limit:** `105`

</details>

<details>
<summary>Output of tool call 199 · 19:03:34</summary>

````text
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
````

</details>

<details>
<summary>Tool call 200 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:03:35</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `560`

**limit:** `50`

</details>

<details>
<summary>Output of tool call 200 · 19:03:35</summary>

```text
560	
561	## 14. Acceptance criteria and test scenarios
562	
563	**The MVP is accepted when every MUST test passes.** Tests marked "Simulated" use a fake API response, so they are repeatable and don't use the shared key.
564	
565	### 14.1 Input
566	
567	| # | Test | Expected result |
568	|---|---|---|
569	| T1 | Empty box, or only spaces and blank lines | `EMPTY_INPUT`: "Enter at least one…" message. No lookup |
570	| T2 | `L17110MH1973PLC019786`, blank line, `AAA-0565` | Two results, in that order, for lines 1 and 3 |
571	| T3 | `  l17110mh1973plc019786  ` | Valid. The original entry is still shown as typed |
572	| T4 | The same CIN three times, once in lowercase | Three results, each showing its original text. Two are marked as repeats. One lookup |
573	| T5 | 25 different valid identifiers | All validated and looked up |
574	| T6 | 30 different valid identifiers | 30 results. The first 25 are looked up. The last 5 say "Register not checked — lookup limit reached" and still show decoded CIN details |
575	| T7 | 30 lines containing only 20 different valid identifiers | 30 results, 20 lookups, none marked "not checked" |
576	| T8 | One line of 5,000 characters, plus a valid CIN | First is "too long" and shortened on screen. The CIN is processed |
577	| T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
578	| T57 | More than 50,000 characters | `INPUT_TOO_LONG`, with a clear message. Text kept |
579	| T58 | **Benchmark, run separately from the unit tests:** time the validation of 500 identifiers, without lookups | Target: under 1 second. Report the measured time. Missing the target does not block release |
580	| T9 | `<b>test</b>` | Shown exactly as typed, not as bold text |
581	
582	**Whole list (section 3.1).** These run without the API:
583	
584	| # | Test | Expected result |
585	|---|---|---|
586	| T67 | Windows, Linux, old Mac and mixed line endings | The same entries and line numbers. No line ending is left in the original text |
587	| T68 | Blank lines at the start, in the middle and at the end | Skipped. Later line numbers are still correct |
588	| T69 | (a) Lines with only spaces, tabs or characters that `normalize()` removes. (b) A line with only U+2800 (Braille blank), and a line with only U+3164 (Hangul filler) | (a) Blank, so skipped. (b) **Not** blank and never skipped, because `normalize()` keeps these characters. Each is an entry checked by `checkIdentifier()`, and is invalid with `NOT_RECOGNISED` |
589	| T70 | A CIN, an LLPIN, a foreign number and unrecognised text | Four results in order. Each matches `checkIdentifier()` for that line, and one bad entry does not affect the others |
590	| T71 | 24, 25 and 26 different valid identifiers | 24, 25 and 25 to look up. Only line 26 of the last list is `limit_reached`, and it is still valid and decoded |
591	| T72 | 26 different valid identifiers, then the 26th and the 3rd again | Line 27 is `limit_reached`, the same as line 26. Line 28 is `needed`, the same as line 3 |
592	| T73 | 25 different valid identifiers, the 1st again, then a new one | The duplicate uses no place. Line 27 is `limit_reached` |
593	| T74 | The same CIN 25 times, then 25 different ones | 25 to look up. Only line 50 is `limit_reached` |
594	| T75 | 25 valid identifiers, the same invalid entry twice, then a new valid one | Both invalid entries are `none`, and the second is marked as a duplicate. Line 28 is `limit_reached` |
595	| T76 | 26 different valid identifiers, then the 25th and 26th in lowercase with outer spaces | Line 27 is `needed`, the same as line 25. Line 28 is `limit_reached`, the same as line 26 |
596	| T77 | 25 CINs, then an LLPIN | The LLPIN is `limit_reached`, because the limit is shared |
597	| T78 | 24 valid CINs, one valid CIN with a warning, then another valid CIN | The CIN with a warning is `needed`. Line 26 is `limit_reached` |
598	| T79 | The same entry four times, written differently | Lines 2 to 4 all point to line 1. Each keeps its own line number and original text |
599	| T80 | `AAA0565` and `AAA-0565` | Not duplicates |
600	| T81 | Every list in T70 to T80 | `identifiersToLookUp` has no repeats, never more than 25, keeps first-occurrence order, and matches the different identifiers marked `needed`. Every duplicate has the same `lookup` as its first occurrence |
601	| T82 | Exactly 50,000 and 50,001 characters, with and without CRLF | 50,000 is accepted and 50,001 is `INPUT_TOO_LONG`. CRLF counts as 2 |
602	| T83 | 50,001 spaces | `INPUT_TOO_LONG`, not `EMPTY_INPUT` |
603	| T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
604	| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
605	| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
606	
607	### 14.2 Validation without the API
608	
609	| # | Input | Expected result |
```

</details>

<details>
<summary>Tool call 201 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 19:03:35</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**offset:** `40`

**limit:** `105`

</details>

<details>
<summary>Output of tool call 201 · 19:03:35</summary>

````text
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
````

</details>

<details>
<summary>Tool call 202 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\identifiers.test.js · 19:03:36</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\identifiers.test.js`

</details>

<details>
<summary>Output of tool call 202 · 19:03:36</summary>

```text
1	// Run with: npm test
2	// Numbers such as T10 refer to docs/requirements.md, section 14.
3	
4	import { describe, test } from "node:test";
5	import assert from "node:assert/strict";
6	import { checkCin, checkIdentifier, currentYearInIndia, normalize } from "../public/js/identifiers.js";
7	
8	const YEAR = 2026; // a fixed "current year", so these tests never expire
9	
10	const errorCodes = (text) => checkCin(text, YEAR).errors.map((error) => error.code);
11	const warningCodes = (text, year = YEAR) => checkCin(text, year).warnings.map((warning) => warning.code);
12	const onlyMessage = (text) => {
13	  const { errors } = checkCin(text, YEAR);
14	  assert.equal(errors.length, 1);
15	  return errors[0].message;
16	};
17	
18	describe("valid CINs", () => {
19	  test("decodes every part of a real CIN", () => {
20	    assert.deepEqual(checkCin("L17110MH1973PLC019786", YEAR), {
21	      original: "L17110MH1973PLC019786",
22	      normalized: "L17110MH1973PLC019786",
23	      valid: true,
24	      errors: [],
25	      warnings: [],
26	      decoded: {
27	        entity: "Company",
28	        listing: "Listed",
29	        state: { code: "MH", name: "Maharashtra" },
30	        year: { code: "1973", value: 1973 },
31	        type: { code: "PLC", meaning: "Public limited company", note: null },
32	      },
33	    });
34	  });
35	
36	  test("decodes an unlisted private company", () => {
37	    const { decoded } = checkCin("U99999DL2020PTC999999", YEAR);
38	    assert.equal(decoded.listing, "Unlisted");
39	    assert.equal(decoded.state.name, "Delhi");
40	    assert.equal(decoded.type.meaning, "Private limited company");
41	  });
42	
43	  test("old and new codes give the same state", () => {
44	    for (const code of ["OR", "OD"]) {
45	      assert.equal(checkCin(`U99999${code}2020PTC123456`, YEAR).decoded.state.name, "Odisha");
46	    }
47	  });
48	
49	  test("T60: CT is Chhattisgarh, using the real CIN that supports it", () => {
50	    const { decoded } = checkCin("L27106CT1999PLC013756", YEAR);
51	    assert.deepEqual(decoded.state, { code: "CT", name: "Chhattisgarh" });
52	  });
53	});
54	
55	describe("cleaning up the input", () => {
56	  test("T3: accepts lowercase and outer spaces, and keeps the original", () => {
57	    const result = checkCin("  l17110mh1973plc019786\t", YEAR);
58	    assert.equal(result.valid, true);
59	    assert.equal(result.normalized, "L17110MH1973PLC019786");
60	    assert.equal(result.original, "  l17110mh1973plc019786\t");
61	  });
62	
63	  test("removes invisible characters from both ends only", () => {
64	    assert.equal(normalize("\uFEFF\u200B\u00A0ab\u200Bc\u200B\r"), "AB\u200BC");
65	  });
66	
67	  test("handles text that is empty or only spaces", () => {
68	    assert.equal(normalize(""), "");
69	    assert.equal(normalize(" \t "), "");
70	  });
71	
72	  test("does not change letters outside a-z", () => {
73	    assert.equal(normalize("aßé"), "Aßé");
74	  });
75	});
76	
77	describe("T59: input that is not text", () => {
78	  const cases = [
79	    ["null", null],
80	    ["undefined", undefined],
81	    ["a number", 17110],
82	    ["true", true],
83	    ["an empty array", []],
84	    ["an array holding a valid CIN", ["L17110MH1973PLC019786"]],
85	    ["an object", { cin: "L17110MH1973PLC019786" }],
86	    ["an object that turns into a valid CIN", { toString: () => "L17110MH1973PLC019786" }],
87	    ["an object with no prototype", Object.create(null)],
88	  ];
89	  for (const [name, input] of cases) {
90	    test(`${name} is invalid and does not crash`, () => {
91	      assert.equal(normalize(input), "");
92	
93	      const result = checkCin(input, YEAR);
94	      assert.equal(result.original, input);
95	      assert.equal(result.normalized, "");
96	      assert.equal(result.valid, false);
97	      assert.equal(result.decoded, null);
98	      assert.deepEqual(result.warnings, []);
99	      assert.deepEqual(result.errors, [
100	        { code: "NOT_TEXT", message: "This entry is not text, so it cannot be checked." },
101	      ]);
102	    });
103	  }
104	});
105	
106	describe("length and characters", () => {
107	  test("T10: 20 characters gives only a length error", () => {
108	    assert.deepEqual(checkCin("L17110MH1973PLC01978", YEAR).errors, [
109	      { code: "CIN_LENGTH", message: "A CIN has 21 characters. This one has 20." },
110	    ]);
111	  });
112	
113	  test("T11: 22 characters gives only a length error", () => {
114	    assert.deepEqual(errorCodes("L17110MH1973PLC0197866"), ["CIN_LENGTH"]);
115	  });
116	
117	  test("T13: a space inside is an error and is never removed", () => {
118	    const { errors } = checkCin("L17110 MH1973PLC019786", YEAR);
119	    assert.deepEqual(errors.map((error) => error.code), ["CIN_LENGTH", "CIN_CHARACTERS"]);
120	    assert.equal(errors[1].message, "A CIN has only letters and digits. Found a space at position 7.");
121	  });
122	
123	  test("names an invisible character in the middle", () => {
124	    const { errors } = checkCin("L17110\u200BMH1973PLC019786", YEAR);
125	    assert.match(errors[1].message, /an invisible character at position 7/);
126	  });
127	
128	  test("names the first three wrong characters and counts the rest", () => {
129	    const { errors } = checkCin("L-1-7-1-1", YEAR);
130	    assert.match(errors[1].message, /Found "-" at position 2, "-" at position 4, "-" at position 6, and 1 more\.$/);
131	  });
132	
133	  test("a wrong character is reported along with the section it breaks", () => {
134	    assert.deepEqual(errorCodes("L17110MH1973PLC0197-6"), ["CIN_CHARACTERS", "CIN_NUMBER"]);
135	  });
136	
137	  test("rejects digits from other scripts", () => {
138	    assert.deepEqual(errorCodes("L17110MH1973PLC01978६"), ["CIN_CHARACTERS", "CIN_NUMBER"]);
139	  });
140	
141	  test("counts an emoji as one character", () => {
142	    assert.deepEqual(errorCodes("L17110MH1973PLC01978😀"), ["CIN_CHARACTERS", "CIN_NUMBER"]);
143	  });
144	});
145	
146	describe("errors in each section", () => {
147	  const cases = [
148	    ["X17110MH1973PLC019786", "CIN_LISTING", 'Position 1 must be L (listed) or U (unlisted). Found "X".'],
149	    ["L1711AMH1973PLC019786", "CIN_INDUSTRY", 'Positions 2–6 (industry code) must be 5 digits. Found "1711A".'],
150	    ["L17110M11973PLC019786", "CIN_STATE", 'Positions 7–8 (state code) must be 2 letters. Found "M1".'],
151	    ["L17110MH19A3PLC019786", "CIN_YEAR", 'Positions 9–12 (year) must be 4 digits. Found "19A3".'],
152	    ["L17110MH1973P1C019786", "CIN_TYPE", 'Positions 13–15 (company type) must be 3 letters. Found "P1C".'],
153	    ["L17110MH1973PLC01978A", "CIN_NUMBER", 'Positions 16–21 (registration number) must be 6 digits. Found "01978A".'],
154	  ];
155	  for (const [cin, code, message] of cases) {
156	    test(code, () => {
157	      assert.deepEqual(checkCin(cin, YEAR).errors, [{ code, message }]);
158	    });
159	  }
160	
161	  test("T12: reports every error, in order, and decodes nothing", () => {
162	    const result = checkCin("X1711OMH19A3PLC019786", YEAR);
163	    assert.deepEqual(result.errors.map((error) => error.code), ["CIN_LISTING", "CIN_INDUSTRY", "CIN_YEAR"]);
164	    assert.equal(result.valid, false);
165	    assert.equal(result.decoded, null);
166	  });
167	
168	  test("suggests 0 for the letter O, and 1 for the letter I", () => {
169	    assert.match(onlyMessage("U74999DL2020PTC12345O"), /Did you mean the number 0 instead of the letter O\?$/);
170	    assert.match(onlyMessage("U74999DL2020PTCI23456"), /Did you mean the number 1 instead of the letter I\?$/);
171	  });
172	
173	  test("does not suggest a digit where letters belong", () => {
174	    assert.doesNotMatch(onlyMessage("U74999O12020PTC123456"), /Did you mean/);
175	  });
176	});
177	
178	describe("details we cannot confirm", () => {
179	  test("T60: an unknown or unconfirmed state is valid, but has no name", () => {
180	    for (const code of ["XX", "CG"]) {
181	      const result = checkCin(`U74999${code}2020PTC123456`, YEAR);
182	      assert.equal(result.valid, true);
183	      assert.deepEqual(result.decoded.state, { code, name: null });
184	    }
185	  });
186	
187	  test("an unknown or unconfirmed type is valid, but has no meaning", () => {
188	    for (const code of ["XYZ", "ULL", "FLC", "PLN"]) {
189	      const result = checkCin(`U74999DL2020${code}123456`, YEAR);
190	      assert.equal(result.valid, true);
191	      assert.deepEqual(result.decoded.type, { code, meaning: null, note: null });
192	    }
193	  });
194	
195	  test("T61: NPL's meaning always carries a note about its source", () => {
196	    assert.deepEqual(checkCin("U74999DL2020NPL123456", YEAR).decoded.type, {
197	      code: "NPL",
198	      meaning: "Not-for-profit (Section 8) company",
199	      note: "This meaning comes from secondary sources, not from official data.",
200	    });
201	  });
202	
203	  test("a future year is valid and keeps its value", () => {
204	    for (const year of [2026, 2027, 9999]) {
205	      const result = checkCin(`U74999DL${year}PTC123456`, 2026);
206	      assert.equal(result.valid, true);
207	      assert.deepEqual(result.errors, []);
208	      assert.deepEqual(result.decoded.year, { code: String(year), value: year });
209	    }
210	  });
211	
212	  test("a very old year is valid and keeps its value", () => {
213	    const result = checkCin("U74999DL1073PTC123456", YEAR);
214	    assert.equal(result.valid, true);
215	    assert.equal(result.decoded.year.value, 1073);
216	  });
217	
218	  test("forgetting the current year is a programming mistake, so it throws", () => {
219	    assert.throws(() => checkCin("L17110MH1973PLC019786"), TypeError);
220	  });
221	});
222	
223	describe("warnings", () => {
224	  const cases = [
225	    [
226	      "T14: unknown state",
227	      "U74999XX2020PTC123456",
228	      "UNKNOWN_STATE_CODE",
229	      'State code "XX" is not in our list. It may be new, so this does not make the CIN invalid.',
230	    ],
231	    [
232	      "T15: unknown type",
233	      "U74999DL2020XYZ123456",
234	      "UNKNOWN_TYPE_CODE",
235	      'We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid.',
236	    ],
237	    [
238	      "T16: future year",
239	      "U74999DL2099PTC123456",
240	      "FUTURE_YEAR",
241	      "The year 2099 is in the future. Check for a typing mistake.",
242	    ],
243	    [
244	      "T62: very old year",
245	      "U74999DL1073PTC123456",
246	      "VERY_OLD_YEAR",
247	      "The year 1073 is unusually early. Check for a typing mistake.",
248	    ],
249	  ];
250	  for (const [name, cin, code, message] of cases) {
251	    test(`${name} warns, but stays valid with no errors`, () => {
252	      const result = checkCin(cin, YEAR);
253	      assert.deepEqual(result.warnings, [{ code, message }]);
254	      assert.equal(result.valid, true);
255	      assert.deepEqual(result.errors, []);
256	      assert.notEqual(result.decoded, null);
257	    });
258	  }
259	
260	  test("codes with an unconfirmed meaning also warn", () => {
261	    assert.deepEqual(warningCodes("U74999CG2020PTC123456"), ["UNKNOWN_STATE_CODE"]);
262	    for (const code of ["ULL", "FLC", "PLN"]) {
263	      assert.deepEqual(warningCodes(`U74999DL2020${code}123456`), ["UNKNOWN_TYPE_CODE"]);
264	    }
265	  });
266	
267	  test("several warnings appear in the order of the CIN, and nothing decoded is lost", () => {
268	    const result = checkCin("U74999XX9999XYZ123456", YEAR);
269	    assert.deepEqual(warningCodes("U74999XX9999XYZ123456"), ["UNKNOWN_STATE_CODE", "FUTURE_YEAR", "UNKNOWN_TYPE_CODE"]);
270	    assert.equal(result.valid, true);
271	    assert.deepEqual(result.decoded, {
272	      entity: "Company",
273	      listing: "Unlisted",
274	      state: { code: "XX", name: null },
275	      year: { code: "9999", value: 9999 },
276	      type: { code: "XYZ", meaning: null, note: null },
277	    });
278	  });
279	
280	  test("ordinary CINs have no warnings, including CT and NPL", () => {
281	    for (const cin of ["L17110MH1973PLC019786", "L27106CT1999PLC013756", "U74999DL2020NPL123456"]) {
282	      assert.deepEqual(warningCodes(cin), []);
283	    }
284	  });
285	
286	  test("1850 and the current year are fine, but one year outside either warns", () => {
287	    assert.deepEqual(warningCodes("U74999DL1849PTC123456"), ["VERY_OLD_YEAR"]);
288	    assert.deepEqual(warningCodes("U74999DL1850PTC123456"), []);
289	    assert.deepEqual(warningCodes("U74999DL2026PTC123456"), []);
290	    assert.deepEqual(warningCodes("U74999DL2027PTC123456"), ["FUTURE_YEAR"]);
291	  });
292	
293	  test("year 0000 warns and is shown in full", () => {
294	    const { warnings } = checkCin("U74999DL0000PTC123456", YEAR);
295	    assert.equal(warnings.length, 1);
296	    assert.match(warnings[0].message, /^The year 0000 is unusually early/);
297	  });
298	
299	  test("an invalid CIN has errors but no warnings", () => {
300	    const result = checkCin("X74999XX2099XYZ123456", YEAR);
301	    assert.equal(result.valid, false);
302	    assert.deepEqual(result.warnings, []);
303	  });
304	});
305	
306	describe("the current year in India", () => {
307	  // Midnight in India is 18:30 UTC on the day before. "Z" means UTC.
308	  const LAST_MOMENT_OF_2026 = new Date("2026-12-31T18:29:59.999Z");
309	  const FIRST_MOMENT_OF_2027 = new Date("2026-12-31T18:30:00.000Z");
310	
311	  test("changes exactly at midnight in India", () => {
312	    assert.equal(currentYearInIndia(LAST_MOMENT_OF_2026), 2026);
313	    assert.equal(currentYearInIndia(FIRST_MOMENT_OF_2027), 2027);
314	  });
315	
316	  test("gives the same answer whatever time zone the computer uses", () => {
317	    const original = process.env.TZ;
318	    try {
319	      for (const [zone, hour] of [["America/Los_Angeles", 10], ["UTC", 18], ["Pacific/Kiritimati", 8]]) {
320	        process.env.TZ = zone;
321	        assert.equal(FIRST_MOMENT_OF_2027.getHours(), hour); // proves the zone really changed
322	        assert.equal(currentYearInIndia(LAST_MOMENT_OF_2026), 2026);
323	        assert.equal(currentYearInIndia(FIRST_MOMENT_OF_2027), 2027);
324	      }
325	    } finally {
326	      if (original === undefined) delete process.env.TZ;
327	      else process.env.TZ = original;
328	    }
329	  });
330	
331	  test("T17: a 2027 CIN has no warning at 1:00 AM in India on 1 January 2027", () => {
332	    const oneAm = new Date("2027-01-01T01:00:00+05:30");
333	    assert.equal(oneAm.getUTCFullYear(), 2026); // it is still 2026 in UTC
334	    assert.deepEqual(warningCodes("U74999DL2027PTC123456", currentYearInIndia(oneAm)), []);
335	  });
336	
337	  test("the same CIN does warn just before midnight in India", () => {
338	    const year = currentYearInIndia(LAST_MOMENT_OF_2026);
339	    assert.deepEqual(warningCodes("U74999DL2027PTC123456", year), ["FUTURE_YEAR"]);
340	  });
341	
342	  test("uses the present moment when no date is given", () => {
343	    const before = currentYearInIndia(new Date());
344	    const year = currentYearInIndia();
345	    const after = currentYearInIndia(new Date());
346	    assert.ok(year >= before && year <= after);
347	  });
348	});
349	
350	// ---------- Phase C: any kind of entry ----------
351	
352	const CIN = "L17110MH1973PLC019786";
353	const check = (text) => checkIdentifier(text, YEAR);
354	
355	// Checks that an entry is rejected with exactly one error, and returns its message.
356	const rejected = (text, kind, code) => {
357	  const result = check(text);
358	  assert.equal(result.kind, kind);
359	  assert.equal(result.valid, false);
360	  assert.equal(result.original, text);
361	  assert.equal(result.decoded, null);
362	  assert.deepEqual(result.warnings, []);
363	  assert.deepEqual(result.errors.map((error) => error.code), [code]);
364	  return result.errors[0].message;
365	};
366	
367	describe("checkIdentifier: CINs", () => {
368	  test("gives exactly what checkCin gives, plus the kind", () => {
369	    for (const text of [CIN, ` ${CIN.toLowerCase()} `, "U74999XX2099XYZ123456", "X1711OMH19A3PLC019786", "L17110MH1973PLC01978"]) {
370	      assert.deepEqual(check(text), { kind: "CIN", ...checkCin(text, YEAR) });
371	    }
372	  });
373	
374	  test("checkCin's own result has no kind", () => {
375	    assert.deepEqual(Object.keys(checkCin(CIN, YEAR)), ["original", "normalized", "valid", "errors", "warnings", "decoded"]);
376	  });
377	});
378	
379	describe("checkIdentifier: valid LLPINs", () => {
380	  test("decodes only LLP, and nothing about state, year or listing", () => {
381	    assert.deepEqual(check(" aaa-0565 "), {
382	      kind: "LLPIN",
383	      original: " aaa-0565 ",
384	      normalized: "AAA-0565",
385	      valid: true,
386	      errors: [],
387	      warnings: [],
388	      decoded: { entity: "LLP" },
389	    });
390	  });
391	});
392	
393	describe("LLPIN hyphen errors", () => {
394	  const cases = [
395	    ["T18: missing", "AAA0565", "The hyphen is missing. Did you mean AAA-0565?"],
396	    ["T19: long dash", "AAA–0565", 'An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565?'],
397	    ["minus sign", "XYZ−1234", 'An LLPIN needs a plain hyphen (-). Found "−". Did you mean XYZ-1234?'],
398	    ["T63: space", "AAA 0565", 'An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565?'],
399	    ["T63: spaces around it", "BCD - 9876", 'An LLPIN has a plain hyphen (-) and no spaces. Found "BCD - 9876". Did you mean BCD-9876?'],
400	  ];
401	  for (const [name, text, message] of cases) {
402	    test(name, () => assert.equal(rejected(text, "LLPIN", "LLPIN_HYPHEN"), message));
403	  }
404	
405	  test("T63: suggesting a correction changes neither the original nor the spaces inside", () => {
406	    const result = check("  aaa 0565 ");
407	    assert.equal(result.original, "  aaa 0565 ");
408	    assert.equal(result.normalized, "AAA 0565");
409	    assert.equal(result.valid, false);
410	  });
411	
412	  test("a tab, a non-breaking space or many spaces are treated like a space", () => {
413	    for (const text of ["AAA\t0565", "AAA\u00A00565", `AAA${" ".repeat(20)}0565`]) {
414	      assert.match(rejected(text, "LLPIN", "LLPIN_HYPHEN"), /no spaces.*Did you mean AAA-0565\?$/s);
415	    }
416	  });
417	});
418	
419	describe("LLPIN format errors name every wrong part", () => {
420	  const FORMAT = "An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. ";
421	  const cases = [
422	    ["T20: first part", "AA-0565", 'The first part must be 3 letters. Found "AA".'],
423	    ["T20: last part", "AAA-056", 'The last part must be 4 digits. Found "056".'],
424	    ["T20: letter O", "AAA-O565", 'The last part must be 4 digits. Found "O565". Did you mean the number 0 instead of the letter O?'],
425	    ["letter I", "QRS-I234", 'The last part must be 4 digits. Found "I234". Did you mean the number 1 instead of the letter I?'],
426	    ["first and last", "A1-23", 'The first part must be 3 letters. Found "A1". The last part must be 4 digits. Found "23".'],
427	    ["all three", "AB–12X", 'The first part must be 3 letters. Found "AB". The middle must be one plain hyphen (-). Found "–". The last part must be 4 digits. Found "12X".'],
428	    ["two hyphens", "AAA--0565", 'The middle must be one plain hyphen (-). Found "--".'],
429	    ["a second hyphen later", "AAA-05-65", 'The last part must be 4 digits. Found "05-65".'],
430	    ["a missing part", "AAA-", "The last part must be 4 digits. Found nothing."],
431	    ["only a hyphen", "-", "The first part must be 3 letters. Found nothing. The last part must be 4 digits. Found nothing."],
432	    ["digits from another script", "AAA-०५६५", 'The last part must be 4 digits. Found "०५६५".'],
433	    ["an invisible character", "AAA\u200B-0565", 'The first part must be 3 letters. Found "AAA" with an invisible character.'],
434	  ];
435	  for (const [name, text, problems] of cases) {
436	    test(name, () => assert.equal(rejected(text, "LLPIN", "LLPIN_FORMAT"), FORMAT + problems));
437	  }
438	});
439	
440	describe("entries that are neither a CIN nor an LLPIN", () => {
441	  const ONE_PER_LINE = "Enter one identifier per line, without commas or semicolons.";
442	
443	  test("T22: a comma or semicolon means several identifiers", () => {
444	    for (const text of [`${CIN}, AAA-0565`, `${CIN};AAA-0565`, `${CIN},`]) {
445	      assert.equal(rejected(text, "UNKNOWN", "MULTIPLE_ON_LINE"), ONE_PER_LINE);
446	    }
447	  });
448	
449	  test("T64: complete identifiers separated by spaces mean several identifiers", () => {
450	    for (const text of [`${CIN} AAA-0565`, `${CIN}\t${CIN}`, "AAA-0565   AAA-0566"]) {
451	      assert.equal(rejected(text, "UNKNOWN", "MULTIPLE_ON_LINE"), ONE_PER_LINE);
452	    }
453	  });
454	
455	  test("one complete identifier beside other text is not several", () => {
456	    assert.equal(check(`${CIN} RELIANCE`).kind, "CIN");
457	    rejected("AAA-0565 Terra", "UNKNOWN", "NOT_RECOGNISED");
458	  });
459	
460	  test("T21, T65: a foreign company number is not supported, and has no CIN errors", () => {
461	    for (const text of ["F06315", " f06315 "]) {
462	      assert.match(rejected(text, "FOREIGN", "FOREIGN_NOT_SUPPORTED"), /does not support/);
463	    }
464	  });
465	
466	  test("T21: other text is not recognised", () => {
467	    for (const text of ["hello", "F063155", "F0631", "AAA_0565", "12345", "<b>test</b>", ""]) {
468	      rejected(text, "UNKNOWN", "NOT_RECOGNISED");
469	    }
470	  });
471	
472	  test("T59: input that is not text gives NOT_TEXT", () => {
473	    for (const input of [null, undefined, 565, ["AAA-0565"], { id: "AAA-0565" }]) {
474	      rejected(input, "UNKNOWN", "NOT_TEXT");
475	    }
476	  });
477	
478	  test("forgetting the current year always throws, even for an LLPIN", () => {
479	    assert.throws(() => checkIdentifier("AAA-0565"), TypeError);
480	  });
481	});
482	
483	describe("the 100-character limit", () => {
484	  test("allows exactly 100 characters, and rejects 101", () => {
485	    rejected("x".repeat(100), "UNKNOWN", "NOT_RECOGNISED");
486	    assert.equal(
487	      rejected("x".repeat(101), "UNKNOWN", "TOO_LONG"),
488	      "This line has 101 characters, which is too long for a CIN or LLPIN.",
489	    );
490	  });
491	
492	  test("T8: shows the real length, and keeps the full original", () => {
493	    assert.match(rejected("L1".repeat(2500), "UNKNOWN", "TOO_LONG"), /has 5,000 characters/);
494	  });
495	
496	  test("does not count spaces at the ends", () => {
497	    assert.equal(check(" ".repeat(200) + "AAA-0565").valid, true);
498	  });
499	
500	  test("counts an emoji as one character", () => {
501	    rejected("😀".repeat(100), "UNKNOWN", "NOT_RECOGNISED");
502	  });
503	});
504	
505	describe("T66: when several recognition rules match, the first one wins", () => {
506	  const cases = [
507	    ["too long, before several identifiers", `${CIN},`.repeat(5), "UNKNOWN", "TOO_LONG"],
508	    ["several identifiers, before a 21-character CIN (comma)", "AAA-0565,AAA-0566,AAA", "UNKNOWN", "MULTIPLE_ON_LINE"],
509	    ["several identifiers, before a 21-character CIN (spaces)", "AAA-0565     AAA-0566", "UNKNOWN", "MULTIPLE_ON_LINE"],
510	    ["several identifiers, before a short LLPIN", "AAA-0565,", "UNKNOWN", "MULTIPLE_ON_LINE"],
511	    ["an LLPIN with errors, before a CIN starting with L", "L12-0565", "LLPIN", "LLPIN_FORMAT"],
512	    ["an LLPIN with errors, before a foreign number", "F-06315", "LLPIN", "LLPIN_FORMAT"],
513	  ];
514	  for (const [name, text, kind, code] of cases) {
515	    test(name, () => rejected(text, kind, code));
516	  }
517	
518	  test("21 characters is a CIN, even with a dash or spaces inside", () => {
519	    assert.equal([..."L17110MH1973PLC0197-6"].length, 21);
520	    assert.equal(check("L17110MH1973PLC0197-6").kind, "CIN");
521	    assert.equal(check("L17110 H1973PLC019786").kind, "CIN");
522	  });
523	
524	  test("a CIN with the wrong length is still a CIN from 18 to 24 characters", () => {
525	    const text = "17110MH1973PLC019786999999";
526	    const kindAt = (length) => check(text.slice(0, length)).kind;
527	    assert.deepEqual([17, 18, 24, 25].map(kindAt), ["UNKNOWN", "CIN", "CIN", "UNKNOWN"]);
528	    assert.equal(check("L1").kind, "CIN"); // starts like a CIN, so any length counts
529	    assert.equal(check("ABCDEFGHIJKLMNOPQRST").kind, "UNKNOWN"); // 20 letters, but no digits
530	    assert.equal(check("AAA-0565 Terra Nova").kind, "CIN"); // 19 characters: a known limit of this rule
531	  });
532	
533	  test("a dash means an LLPIN up to 10 characters only", () => {
534	    assert.equal(check("ABCDE-1234").kind, "LLPIN");
535	    assert.equal(check("ABCDEF-1234").kind, "UNKNOWN");
536	  });
537	});
538	
```

</details>

<details>
<summary>Tool call 203 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\codes.js · 19:03:36</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\codes.js`

</details>

<details>
<summary>Output of tool call 203 · 19:03:36</summary>

```text
1	// Known codes that appear inside a CIN.
2	// Sources: docs/requirements.md, sections 4.3 and 4.4.
3	// Codes with an unconfirmed meaning are left out on purpose:
4	//   states: CG (one published list says Chhattisgarh)
5	//   types:  ULL, FLC and PLN
6	
7	export const STATES = {
8	  AN: "Andaman & Nicobar Islands",
9	  AP: "Andhra Pradesh",
10	  AR: "Arunachal Pradesh",
11	  AS: "Assam",
12	  BR: "Bihar",
13	  CH: "Chandigarh",
14	  // CT is supported by a real company's CIN (L27106CT1999PLC013756, from Raipur) and
15	  // secondary sources. It is not confirmed by an official MCA code list.
16	  CT: "Chhattisgarh",
17	  DC: "Delhi",
18	  DD: "Daman & Diu",
19	  DL: "Delhi",
20	  DN: "Dadra & Nagar Haveli",
21	  GA: "Goa",
22	  GJ: "Gujarat",
23	  HP: "Himachal Pradesh",
24	  HR: "Haryana",
25	  JH: "Jharkhand",
26	  JK: "Jammu & Kashmir",
27	  KA: "Karnataka",
28	  KL: "Kerala",
29	  LD: "Lakshadweep",
30	  LH: "Ladakh",
31	  ME: "Maharashtra",
32	  MH: "Maharashtra",
33	  ML: "Meghalaya",
34	  MN: "Manipur",
35	  MP: "Madhya Pradesh",
36	  MR: "Maharashtra",
37	  MZ: "Mizoram",
38	  NL: "Nagaland",
39	  OD: "Odisha",
40	  OR: "Odisha",
41	  PB: "Punjab",
42	  PN: "Maharashtra",
43	  PY: "Puducherry",
44	  RJ: "Rajasthan",
45	  SK: "Sikkim",
46	  TG: "Telangana",
47	  TN: "Tamil Nadu",
48	  TR: "Tripura",
49	  TS: "Telangana",
50	  TZ: "Tamil Nadu",
51	  UP: "Uttar Pradesh",
52	  UR: "Uttarakhand",
53	  UT: "Uttarakhand",
54	  UW: "Uttar Pradesh",
55	  WB: "West Bengal",
56	  WR: "West Bengal",
57	};
58	
59	export const COMPANY_TYPES = {
60	  FTC: "Private subsidiary of a foreign company",
61	  GAP: "Public guarantee and association company",
62	  GAT: "Private guarantee and association company",
63	  GOI: "Union government company",
64	  NPL: "Not-for-profit (Section 8) company",
65	  OPC: "One Person Company",
66	  PLC: "Public limited company",
67	  PTC: "Private limited company",
68	  SGC: "State government company",
69	  ULT: "Private company with unlimited liability",
70	};
71	
72	// Cautions that must be shown together with a type's meaning.
73	export const TYPE_NOTES = {
74	  NPL: "This meaning comes from secondary sources, not from official data.",
75	};
76	
```

</details>

<details>
<summary>Tool call 204 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\package.json · 19:03:37</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\package.json`

</details>

<details>
<summary>Output of tool call 204 · 19:03:37</summary>

```text
1	{
2	  "name": "cin-checker",
3	  "version": "0.1.0",
4	  "description": "Validates and explains Indian company (CIN) and LLP (LLPIN) numbers",
5	  "private": true,
6	  "type": "module",
7	  "engines": {
8	    "node": "24.x"
9	  },
10	  "scripts": {
11	    "test": "node --test"
12	  }
13	}
14	
```

</details>

<details>
<summary>Tool call 205 · Bash: Record the starting state · 19:03:37</summary>

**command:**

```bash
git status --short; git log -1 --oneline; sha256sum ai-chats/claude-code/cin-checker-full-chat.md
```

**description:** `Record the starting state`

</details>

<details>
<summary>Output of tool call 205 · 19:03:38</summary>

```text
?? ai-chats/claude-code/
117cd97 docs: define whole-list handling
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
```

</details>

**Progress note · 19:03:53**

The existing API already covers what I need: normalize() returns an empty string for blank lines, and checkIdentifier() depends only on the normalized text and year, so duplicates can safely reuse the first occurrence's status. I'm starting on the function now.



<details>
<summary>Tool call 206 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js · 19:04:00</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js`

**content:**

```text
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

```

</details>

<details>
<summary>Output of tool call 206 · 19:04:05</summary>

```text
File created successfully at: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\list.js (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 207 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\list.test.js · 19:04:51</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\list.test.js`

**content:**

```text
// Run with: npm test
// Numbers such as T67 refer to docs/requirements.md, section 14.1.
// T58 is a speed benchmark, so it is deliberately not here.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkIdentifier } from "../public/js/identifiers.js";
import { checkList } from "../public/js/list.js";

const YEAR = 2026; // a fixed "current year", so these tests never expire
const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const INVALID = "L17110MH1973PLC01978"; // 20 characters

// Made-up CINs with a valid format. cin(1) ends in 000001.
const cin = (number) => `U74999DL2020PTC${String(number).padStart(6, "0")}`;
// cins(1, 3) gives cin(1), cin(2) and cin(3).
const cins = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => cin(from + index));

const checkLines = (lines) => checkList(lines.join("\n"), YEAR);
const pick = (entries, key) => entries.map((entry) => entry[key]);
const entryAt = (entries, line) => entries.find((entry) => entry.line === line);
const linesWith = (entries, lookup) => entries.filter((entry) => entry.lookup === lookup).map((entry) => entry.line);

// What checkIdentifier() returned, without the three details checkList() adds.
const withoutListDetails = ({ line, sameAsLine, lookup, ...result }) => result;

describe("the result", () => {
  test("has every detail of a valid entry", () => {
    assert.deepEqual(checkList(` ${LLPIN.toLowerCase()} `, YEAR), {
      error: null,
      entries: [
        {
          line: 1,
          sameAsLine: null,
          lookup: "needed",
          kind: "LLPIN",
          original: " aaa-0565 ",
          normalized: "AAA-0565",
          valid: true,
          errors: [],
          warnings: [],
          decoded: { entity: "LLP" },
        },
      ],
      identifiersToLookUp: ["AAA-0565"],
    });
  });

  test("T3: a lowercase CIN with outer spaces is valid, and its original text is kept", () => {
    const { entries, identifiersToLookUp } = checkList("  l17110mh1973plc019786  ", YEAR);
    assert.equal(entries[0].valid, true);
    assert.equal(entries[0].original, "  l17110mh1973plc019786  ");
    assert.equal(entries[0].normalized, CIN);
    assert.deepEqual(identifiersToLookUp, [CIN]);
  });

  test("T9: HTML is kept as plain text", () => {
    assert.equal(checkList("<b>test</b>", YEAR).entries[0].original, "<b>test</b>");
  });

  test("the current year is passed on, so future years warn correctly", () => {
    const text = "U74999DL2027PTC123456";
    assert.deepEqual(pick(checkList(text, 2026).entries[0].warnings, "code"), ["FUTURE_YEAR"]);
    assert.deepEqual(checkList(text, 2027).entries[0].warnings, []);
  });

  test("checking one list does not affect the next", () => {
    const text = cins(1, 26).join("\n");
    assert.deepEqual(checkList(text, YEAR), checkList(text, YEAR));
  });
});

describe("splitting into lines", () => {
  const expected = [
    { line: 1, original: ` ${CIN}` },
    { line: 3, original: `${LLPIN}\t` },
    { line: 4, original: "hello" },
  ];
  const endings = [
    ["Windows (CRLF)", ["\r\n", "\r\n", "\r\n"]],
    ["Linux and Mac (LF)", ["\n", "\n", "\n"]],
    ["old Mac (CR)", ["\r", "\r", "\r"]],
    ["mixed: CRLF, LF, CR", ["\r\n", "\n", "\r"]],
    ["mixed: LF, CRLF, CR", ["\n", "\r\n", "\r"]],
    ["mixed: CR, CRLF, LF", ["\r", "\r\n", "\n"]],
  ];
  for (const [name, [a, b, c]] of endings) {
    test(`T67: ${name}`, () => {
      const { entries } = checkList(` ${CIN}${a}${b}${LLPIN}\t${c}hello`, YEAR);
      assert.deepEqual(entries.map(({ line, original }) => ({ line, original })), expected);
    });
  }

  test("LIST-1: no other character ends a line", () => {
    for (const character of ["\u2028", "\u2029", "\u0085", "\v", "\f"]) {
      const { entries } = checkList(`AAA${character}BBB`, YEAR);
      assert.deepEqual(pick(entries, "original"), [`AAA${character}BBB`]);
    }
  });

  test("T2: a blank line is skipped, but still counted", () => {
    const { entries } = checkLines([CIN, "", LLPIN]);
    assert.deepEqual(pick(entries, "line"), [1, 3]);
    assert.deepEqual(pick(entries, "kind"), ["CIN", "LLPIN"]);
  });

  test("T68: blank lines at the start, in the middle and at the end", () => {
    const { entries } = checkLines(["", "  ", CIN, "", "\t", "", LLPIN, "", ""]);
    assert.deepEqual(pick(entries, "line"), [3, 7]);
  });

  test("a line ending after the last entry adds nothing", () => {
    assert.equal(checkList(`${CIN}\n`, YEAR).entries.length, 1);
    assert.equal(checkList(`${CIN}\r\n`, YEAR).entries.length, 1);
  });
});

describe("T69: which lines are blank", () => {
  const blank = [
    ["spaces", "   "],
    ["tabs", "\t\t"],
    ["a non-breaking space", "\u00A0"],
    ["a wide space", "\u3000"],
    ["a line separator", "\u2028"],
    ["a zero-width space", "\u200B"],
    ["a byte order mark", "\uFEFF"],
    ["a control character", "\u0000"],
    ["a mixture", " \t\u00A0\u200B\uFEFF "],
  ];
  for (const [name, text] of blank) {
    test(`(a) ${name}: skipped`, () => {
      const { entries, identifiersToLookUp } = checkLines([CIN, text, LLPIN]);
      assert.deepEqual(pick(entries, "line"), [1, 3]);
      assert.deepEqual(identifiersToLookUp, [CIN, LLPIN]);
    });
  }

  for (const [name, text] of [["Braille blank U+2800", "\u2800"], ["Hangul filler U+3164", "\u3164"]]) {
    test(`(b) ${name}: not blank, so it is checked and not recognised`, () => {
      const { entries } = checkLines([CIN, text, LLPIN]);
      assert.deepEqual(pick(entries, "line"), [1, 2, 3]);
      assert.equal(entries[1].original, text);
      assert.equal(entries[1].valid, false);
      assert.equal(entries[1].lookup, "none");
      assert.deepEqual(pick(entries[1].errors, "code"), ["NOT_RECOGNISED"]);

      const alone = checkList(text, YEAR); // not EMPTY_INPUT
      assert.equal(alone.error, null);
      assert.equal(alone.entries.length, 1);
    });
  }
});

// The lists for T70 to T80. T81 checks all of them again.
const LISTS = {
  T70: [CIN, LLPIN, "F06315", "hello"],
  "T71 (24)": cins(1, 24),
  "T71 (25)": cins(1, 25),
  "T71 (26)": cins(1, 26),
  T72: [...cins(1, 26), cin(26), cin(3)],
  T73: [...cins(1, 25), cin(1), cin(26)],
  T74: [...Array(25).fill(cin(1)), ...cins(2, 26)],
  T75: [...cins(1, 25), INVALID, INVALID, cin(26)],
  T76: [...cins(1, 26), ` ${cin(25).toLowerCase()} `, `\t${cin(26).toLowerCase()} `],
  T77: [...cins(1, 25), LLPIN],
  T78: [...cins(1, 24), "U74999XX2020PTC123456", cin(25)],
  T79: [CIN, ` ${CIN}`, CIN.toLowerCase(), `\u200B${CIN}\t`],
  T80: ["AAA0565", "AAA-0565"],
};

describe("checking entries", () => {
  test("T70: each result is exactly what checkIdentifier() gives, in order", () => {
    const lines = [...LISTS.T70, INVALID, "U74999XX2099XYZ123456", "AAA0565", `${CIN}, ${LLPIN}`];
    const { error, entries } = checkLines(lines);
    assert.equal(error, null);
    assert.deepEqual(entries.map(withoutListDetails), lines.map((line) => checkIdentifier(line, YEAR)));
    assert.deepEqual(pick(entries, "kind").slice(0, 4), ["CIN", "LLPIN", "FOREIGN", "UNKNOWN"]);
    assert.deepEqual(pick(entries, "lookup").slice(0, 4), ["needed", "needed", "none", "none"]);
  });

  test("T8: a very long line is rejected and kept in full, and the next line still works", () => {
    const long = "x".repeat(5000);
    const { error, entries, identifiersToLookUp } = checkLines([long, CIN]);
    assert.equal(error, null);
    assert.deepEqual(pick(entries[0].errors, "code"), ["TOO_LONG"]);
    assert.equal(entries[0].original, long);
    assert.deepEqual(identifiersToLookUp, [CIN]);
  });

  test("the 100-character limit applies to each line", () => {
    const { entries } = checkLines(["x".repeat(100), "x".repeat(101)]);
    assert.deepEqual(entries.map((entry) => entry.errors[0].code), ["NOT_RECOGNISED", "TOO_LONG"]);
  });
});

describe("duplicates", () => {
  test("T4: the same CIN three times gives three results and one lookup", () => {
    const { entries, identifiersToLookUp } = checkLines([CIN, CIN.toLowerCase(), CIN]);
    assert.deepEqual(pick(entries, "original"), [CIN, CIN.toLowerCase(), CIN]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, 1, 1]);
    assert.deepEqual(pick(entries, "lookup"), ["needed", "needed", "needed"]);
    assert.deepEqual(identifiersToLookUp, [CIN]);
  });

  test("T79: every duplicate points to the first occurrence, not the previous one", () => {
    const { entries } = checkLines(LISTS.T79);
    assert.deepEqual(pick(entries, "line"), [1, 2, 3, 4]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, 1, 1, 1]);
    assert.deepEqual(pick(entries, "original"), LISTS.T79);
  });

  test("points to the line number in the text box, counting blank lines", () => {
    const { entries } = checkLines(["", CIN, "", LLPIN, "", CIN, LLPIN]);
    assert.deepEqual(pick(entries, "line"), [2, 4, 6, 7]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, null, 2, 4]);
  });

  test("invalid duplicates are marked too, and never looked up", () => {
    const { entries, identifiersToLookUp } = checkLines(["hello", INVALID, " HELLO ", INVALID]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, null, 1, 2]);
    assert.deepEqual(pick(entries, "lookup"), ["none", "none", "none", "none"]);
    assert.deepEqual(identifiersToLookUp, []);
  });

  test("T80: a mistyped LLPIN is not a duplicate of the correct one", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T80);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, null]);
    assert.deepEqual(pick(entries, "lookup"), ["none", "needed"]);
    assert.deepEqual(identifiersToLookUp, ["AAA-0565"]);
  });
});

describe("the limit of 25 lookups", () => {
  for (const [count, toLookUp, pastLimit] of [[24, 24, []], [25, 25, []], [26, 25, [26]]]) {
    test(`T71: ${count} different valid identifiers`, () => {
      const { entries, identifiersToLookUp } = checkLines(cins(1, count));
      assert.equal(entries.length, count);
      assert.deepEqual(identifiersToLookUp, cins(1, toLookUp));
      assert.deepEqual(linesWith(entries, "limit_reached"), pastLimit);
    });
  }

  test("T71: an entry past the limit is still valid and decoded", () => {
    const last = checkLines(cins(1, 26)).entries[25];
    assert.equal(last.lookup, "limit_reached");
    assert.deepEqual(withoutListDetails(last), checkIdentifier(cin(26), YEAR));
    assert.equal(last.valid, true);
    assert.equal(last.decoded.state.name, "Delhi");
  });

  test("T5, T6: with 30 different identifiers, the first 25 are looked up", () => {
    const { entries, identifiersToLookUp } = checkLines(cins(1, 30));
    assert.equal(entries.length, 30);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
    assert.deepEqual(linesWith(entries, "limit_reached"), [26, 27, 28, 29, 30]);
  });

  test("T7: 30 lines with only 20 different identifiers need 20 lookups", () => {
    const { entries, identifiersToLookUp } = checkLines([...cins(1, 20), ...cins(1, 10)]);
    assert.equal(entries.length, 30);
    assert.deepEqual(identifiersToLookUp, cins(1, 20));
    assert.deepEqual(linesWith(entries, "limit_reached"), []);
  });

  test("T56: invalid entries use no places", () => {
    const invalid = Array.from({ length: 10 }, (_, index) => `wrong ${index}`);
    const { entries, identifiersToLookUp } = checkLines([...invalid, ...cins(1, 25)]);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
    assert.deepEqual(linesWith(entries, "none"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("T72: duplicates after the limit copy their first occurrence", () => {
    const { entries } = checkLines(LISTS.T72);
    assert.equal(entryAt(entries, 27).lookup, "limit_reached");
    assert.equal(entryAt(entries, 27).sameAsLine, 26);
    assert.equal(entryAt(entries, 28).lookup, "needed");
    assert.equal(entryAt(entries, 28).sameAsLine, 3);
  });

  test("T73: a duplicate uses no place", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T73);
    assert.equal(entryAt(entries, 26).lookup, "needed");
    assert.deepEqual(linesWith(entries, "limit_reached"), [27]);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
  });

  test("T74: the same CIN 25 times uses one place", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T74);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
    assert.deepEqual(linesWith(entries, "limit_reached"), [50]);
  });

  test("T75: invalid duplicates at the limit", () => {
    const { entries } = checkLines(LISTS.T75);
    assert.deepEqual(linesWith(entries, "none"), [26, 27]);
    assert.equal(entryAt(entries, 26).sameAsLine, null);
    assert.equal(entryAt(entries, 27).sameAsLine, 26);
    assert.deepEqual(linesWith(entries, "limit_reached"), [28]);
  });

  test("T76: differently written duplicates on both sides of the limit", () => {
    const { entries } = checkLines(LISTS.T76);
    assert.equal(entryAt(entries, 27).lookup, "needed");
    assert.equal(entryAt(entries, 27).sameAsLine, 25);
    assert.equal(entryAt(entries, 28).lookup, "limit_reached");
    assert.equal(entryAt(entries, 28).sameAsLine, 26);
  });

  test("T77: CINs and LLPINs share the limit", () => {
    const { entries } = checkLines(LISTS.T77);
    assert.equal(entryAt(entries, 26).kind, "LLPIN");
    assert.equal(entryAt(entries, 26).valid, true);
    assert.deepEqual(linesWith(entries, "limit_reached"), [26]);
  });

  test("T78: a valid CIN with a warning uses a place", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T78);
    assert.equal(entryAt(entries, 25).warnings.length, 1);
    assert.equal(entryAt(entries, 25).lookup, "needed");
    assert.equal(identifiersToLookUp[24], "U74999XX2020PTC123456");
    assert.deepEqual(linesWith(entries, "limit_reached"), [26]);
  });
});

describe("T81: rules that hold for every list", () => {
  for (const [name, lines] of Object.entries(LISTS)) {
    test(name, () => {
      const { entries, identifiersToLookUp } = checkLines(lines);
      const firsts = entries.filter((entry) => entry.sameAsLine === null);

      assert.equal(entries.length, lines.length); // nothing is discarded
      assert.equal(new Set(identifiersToLookUp).size, identifiersToLookUp.length);
      assert.deepEqual(identifiersToLookUp, pick(firsts.filter((entry) => entry.valid), "normalized").slice(0, 25));
      assert.deepEqual(identifiersToLookUp, pick(firsts.filter((entry) => entry.lookup === "needed"), "normalized"));

      for (const entry of entries) {
        assert.equal(entry.lookup === "none", !entry.valid);
        if (entry.sameAsLine === null) continue;
        const first = entryAt(entries, entry.sameAsLine);
        assert.equal(first.sameAsLine, null);
        assert.equal(entry.normalized, first.normalized);
        assert.equal(entry.lookup, first.lookup);
      }
    });
  }
});

describe("problems with the whole input", () => {
  // T86: every whole-list error has exactly this shape, with both lists empty.
  const rejected = (text, code, message) => {
    assert.deepEqual(checkList(text, YEAR), { error: { code, message }, entries: [], identifiersToLookUp: [] });
  };
  const assertEmpty = (text) => rejected(text, "EMPTY_INPUT", "Enter at least one CIN or LLPIN, one per line.");
  const assertTooLong = (text) =>
    rejected(text, "INPUT_TOO_LONG", "This text is too long to check. The limit is 50,000 characters.");
  const assertNotText = (input) => rejected(input, "NOT_TEXT", "This input is not text, so it cannot be checked.");

  test("T1: empty input, or only blank lines", () => {
    for (const text of ["", "   ", "\n", "\r\n\r\n", " \n\t\r\n\u200B\r"]) assertEmpty(text);
  });

  test("T57, T82: accepts exactly 50,000 characters, and rejects 50,001", () => {
    const text = CIN + " ".repeat(50_000 - CIN.length);
    assert.equal(text.length, 50_000);
    assert.equal(checkList(text, YEAR).entries[0].valid, true);
    assertTooLong(`${text} `);
  });

  test("T82: line endings count, and CRLF counts as 2", () => {
    const text = `${CIN} ${"\r\n".repeat(24_989)}`; // 21 + 1 + 49,978
    assert.equal(text.length, 50_000);
    assert.equal(checkList(text, YEAR).entries.length, 1);
    assertTooLong(`${text} `);
  });

  test("LIST-10: an emoji counts as 2", () => {
    const text = "😀".repeat(25_000);
    assert.equal(checkList(text, YEAR).error, null);
    assertTooLong(`${text}x`);
  });

  test("T83: 50,001 spaces are too long, not empty", () => {
    assertTooLong(" ".repeat(50_001));
    assertEmpty(" ".repeat(50_000));
  });

  test("T84: input that is not text", () => {
    const neverConvert = { toString: () => assert.fail("the input was converted to text") };
    for (const input of [null, undefined, 17110, true, [], [CIN], { text: CIN }, neverConvert, new String(CIN)]) {
      assertNotText(input);
    }
  });

  test("T85: a missing or wrong current year always throws, whatever the input is", () => {
    for (const text of [CIN, "", " \n ", " ".repeat(50_001), null]) {
      assert.throws(() => checkList(text), TypeError);
      for (const year of [null, "2026", 2026.5, NaN, Infinity]) {
        assert.throws(() => checkList(text, year), { name: "TypeError", message: /^checkList needs the current year/ });
      }
    }
  });
});

```

</details>

<details>
<summary>Tool call 208 · Bash: Run the full test suite, then each file separately · 19:04:52</summary>

**command:**

```bash
npm test 2>&1 | grep -E "✖|ℹ|Error|expected|actual" | head -40; echo "== new file only"; node --test tests/list.test.js 2>&1 | grep -E "^ℹ (tests|suites|pass|fail)"; echo "== old file only"; node --test tests/identifiers.test.js 2>&1 | grep -E "^ℹ (tests|suites|pass|fail)"
```

**description:** `Run the full test suite, then each file separately`

</details>

<details>
<summary>Output of tool call 207 · 19:06:03</summary>

```text
File created successfully at: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\list.test.js (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 208 · 19:06:07</summary>

```text
ℹ tests 165
ℹ suites 23
ℹ pass 165
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 304.7826
== new file only
ℹ tests 68
ℹ suites 8
ℹ pass 68
ℹ fail 0
== old file only
ℹ tests 97
ℹ suites 15
ℹ pass 97
ℹ fail 0
```

</details>

**Progress note · 19:06:10**

All 165 tests pass, 68 of them new, and I'm checking those new tests against deliberately broken copies next, with the T58 benchmark run separately.



<details>
<summary>Tool call 209 · Bash: Test deliberate mistakes in a temporary copy, run the benchmark, and check the project state · 19:06:24</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
rm -rf "$S/mut"; mkdir -p "$S/mut/tests"; cp -r public package.json "$S/mut/"; cp tests/list.test.js "$S/mut/tests/"
cat > "$S/mutate.mjs" <<'EOF'
import fs from "node:fs"; import { spawnSync } from "node:child_process";
const dir = process.argv[2], f = dir + "/public/js/list.js", src = fs.readFileSync(f, "utf8");
const M = [
 ["CRLF counted twice", "/\\r\\n|\\r|\\n/", "/\\r|\\n/"],
 ["CR not a line ending", "/\\r\\n|\\r|\\n/", "/\\r\\n|\\n/"],
 ["U+2028 ends a line", "/\\r\\n|\\r|\\n/", "/\\r\\n|\\r|\\n|\\u2028/"],
 ["length limit off by one", "text.length > MAX", "text.length >= MAX"],
 ["length counts emoji as 1", "text.length > MAX", "[...text].length > MAX"],
 ["lookup limit 26", "MAX_LOOKUPS = 25", "MAX_LOOKUPS = 26"],
 ["lookup limit 24", "MAX_LOOKUPS = 25", "MAX_LOOKUPS = 24"],
 ["lines from 0", "index + 1", "index"],
 ["trim() for blanks", 'normalize(original) !== ""', 'original.trim() !== ""'],
 ["blank lines kept", 'normalize(original) !== ""', "true"],
 ["original trimmed", "line: index + 1, original }", "line: index + 1, original: original.trim() }"],
 ["points to previous duplicate", "if (!first) firstEntries", "firstEntries"],
 ["duplicates by original text", "firstEntries.get(result.normalized)", "firstEntries.get(original)"],
 ["duplicate always needed", "lookup = first.lookup", 'lookup = first.valid ? "needed" : "none"'],
 ["duplicate gets none", "lookup = first.lookup", 'lookup = "none"'],
 ["invalid uses a place", "else if (result.valid)", "else if (true)"],
 ["warnings block lookup", "else if (result.valid)", "else if (result.valid && !result.warnings.length)"],
 ["original in lookup list", "push(result.normalized)", "push(original)"],
 ["limit by line, not lookups", "identifiersToLookUp.length < MAX", "entries.length < MAX"],
 ["year not checked", "!Number.isInteger(currentYear)", "false"],
 ["year not passed on", "checkIdentifier(original, currentYear)", "checkIdentifier(original, 2026)"],
 ["text not checked", 'typeof text !== "string"', "false"],
 ["text converted", 'if (typeof text !== "string") {', 'text = String(text); if (typeof text !== "string") {'],
 ["empty not reported", "lines.length === 0", "false"],
];
let missed = 0;
try { for (const [name, a, b] of M) {
  if (src.split(a).length !== 2) { console.log("BAD PATTERN", name); missed++; continue; }
  fs.writeFileSync(f, src.replace(a, () => b));
  const ok = spawnSync("node", ["--test", "tests/list.test.js"], { cwd: dir }).status !== 0;
  if (!ok) missed++; console.log(ok ? "caught" : "MISSED", name);
}
 // order of checks: year after text, empty before too long
 const y = src.match(/  if \(!Number[\s\S]*?\n  }\n/)[0], t = src.match(/  if \(typeof text[\s\S]*?\n  }\n/)[0];
 const l = src.match(/  if \(text\.length >[\s\S]*?\n  }\n/)[0];
 const e = src.match(/  const lines = [\s\S]*?\n  }\n/)[0];
 for (const [name, m] of [["text before year", src.replace(y+t, () => t+y)], ["empty before too long", src.replace(l, "").replace(e, () => e+l)]]) {
  if (m === src) { console.log("BAD", name); missed++; continue; }
  fs.writeFileSync(f, m);
  const ok = spawnSync("node", ["--test", "tests/list.test.js"], { cwd: dir }).status !== 0;
  if (!ok) missed++; console.log(ok ? "caught" : "MISSED", name);
 }
 console.log("total", M.length + 2, "missed", missed);
} finally { fs.writeFileSync(f, src); }
EOF
node "$S/mutate.mjs" "$S/mut"
echo "== benchmark"
node --input-type=module -e '
import { checkList } from "./public/js/list.js";
const c=n=>"U74999DL2020PTC"+String(n).padStart(6,"0"); const list=n=>Array.from({length:n},(_,i)=>c(i)).join("\n");
for (const [name,t] of [["500 CINs",list(500)],["2,272 CINs",list(2272)],["25,000 one-letter lines",Array(25000).fill("x").join("\n")]]) { const s=performance.now(); const r=checkList(t,2026); console.log(name, t.length+" chars", r.entries.length+" entries", (performance.now()-s).toFixed(1)+" ms"); }'
echo "== project state"
git diff --check; echo "diff --check exit $?"
for f in public/js/list.js tests/list.test.js; do git diff --no-index --check /dev/null $f 2>/dev/null; echo "$f whitespace problems: $(git diff --no-index --check /dev/null $f 2>/dev/null | wc -l)"; done
git diff --quiet HEAD && echo "tracked files unchanged"; git diff --cached --quiet && echo "nothing staged"
git status --short; git log -1 --oneline
sha256sum ai-chats/claude-code/cin-checker-full-chat.md; wc -l public/js/list.js tests/list.test.js
```

**description:** `Test deliberate mistakes in a temporary copy, run the benchmark, and check the project state`

**timeout:** `180000`

</details>

<details>
<summary>Output of tool call 209 · 19:07:04</summary>

```text
caught CRLF counted twice
caught CR not a line ending
caught U+2028 ends a line
caught length limit off by one
caught length counts emoji as 1
caught lookup limit 26
caught lookup limit 24
caught lines from 0
caught trim() for blanks
caught blank lines kept
caught original trimmed
caught points to previous duplicate
caught duplicates by original text
caught duplicate always needed
caught duplicate gets none
caught invalid uses a place
caught warnings block lookup
caught original in lookup list
caught limit by line, not lookups
caught year not checked
caught year not passed on
caught text not checked
caught text converted
caught empty not reported
caught text before year
caught empty before too long
total 26 missed 0
== benchmark
500 CINs 10999 chars 500 entries 8.7 ms
2,272 CINs 49983 chars 2272 entries 25.0 ms
25,000 one-letter lines 49999 chars 25000 entries 69.0 ms
== project state
diff --check exit 0
public/js/list.js whitespace problems: 0
tests/list.test.js whitespace problems: 0
tracked files unchanged
nothing staged
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
117cd97 docs: define whole-list handling
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
   71 public/js/list.js
  403 tests/list.test.js
  474 total
```

</details>

### Claude · 29 December 2026, 19:07:18 IST

Phase D is implemented, and all 165 tests pass: the previous 97 plus 68 new ones. Nothing is staged, committed, pushed or deployed.

## 1. Files

| File | Change |
|---|---|
| [public/js/list.js](public/js/list.js) | Created, 71 lines |
| [tests/list.test.js](tests/list.test.js) | Created, 403 lines |

No tracked file changed, and your chat export is untouched.

## 2. How `checkList()` works

**First it checks the whole input**, in the documented order. The first problem stops the rest:

1. If the year is not a whole number, it throws a `TypeError`.
2. If the input is not text, it returns `NOT_TEXT`.
3. If the text is over 50,000 characters, it returns `INPUT_TOO_LONG`, before any splitting.
4. If every line is blank, it returns `EMPTY_INPUT`.

**Then it goes through the lines:**

1. **Number, then filter.** Lines get their numbers before blank ones are removed, so the numbers match the text box.
2. **Check.** Each line goes to `checkIdentifier()`, and its result is kept unchanged.
3. **Find duplicates.** A `Map` (a list of keys, each with a value) remembers the first entry for each normalized text. This is the main part of the loop, at [list.js:55-63](public/js/list.js#L55-L63):

```js
const first = firstEntries.get(result.normalized);

let lookup = "none"; // invalid entries are never looked up
if (first) {
  lookup = first.lookup; // a duplicate shares the first one's lookup (LIST-8)
} else if (result.valid) {
  lookup = identifiersToLookUp.length < MAX_LOOKUPS ? "needed" : "limit_reached";
  if (lookup === "needed") identifiersToLookUp.push(result.normalized);
}
```

Only a valid first occurrence can reach `push`, so duplicates and invalid entries never use one of the 25 places.

## 3. Assumptions and ambiguities

Nothing blocked the work, and I added no new validation rules.

- **Limits are private to `list.js`.** The backend must also enforce 25, so we need to decide how to share that number in the backend phase.
- **T57's "text kept" and T8's "shortened on screen" are page behaviour.** `checkList()` can't do either, so they still need testing when we build the page.
- **`CLAUDE.md` still says Phase D is "not started".** You asked for no documentation changes, so it needs updating after your review.

## 4. New test coverage

- **Documented cases:** T67–T86, plus the list parts of T1–T9, T56 and T57. T81's general rules run against all 13 lists from T70–T80.
- **Extra cases:**
  - Characters that must not end a line.
  - An emoji counting as 2 characters.
  - Duplicate line numbers when there are blank lines.
  - Input objects that would turn into text if converted.
- **Do the tests catch mistakes?** I made 26 deliberate mistakes, one at a time, in a temporary copy outside the project. The new tests caught all 26.

## 5. Test results

| | Tests | Passed | Failed |
|---|---|---|---|
| Existing (`identifiers.test.js`) | 97 | 97 | 0 |
| New (`list.test.js`) | 68 | 68 | 0 |
| **Total (`npm test`)** | **165** | **165** | **0** |

**Benchmark (T58), run separately:** 500 CINs took about 9 ms on this computer, against a target of 1 second. The slowest input I tried, 25,000 one-letter lines, took about 69 ms. That covers checking only; showing that many results on a page is still untested.

## 6. `git diff --check`

It found no problems (exit code 0). That command ignores untracked files, so I checked the two new files separately, and they have no whitespace problems either.

## 7. `git status --short`

```
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
```

## Questions to check your understanding

1. Why do we number the lines before removing the blank ones?
2. If line 27 repeats line 26, and line 26 is past the limit, what is line 27's `lookup`, and why isn't it `needed`?

I've stopped here for your review. Once you approve, I suggest updating the Phase D status in `CLAUDE.md` and committing it with these two files.

## User message 33 · 29 December 2026, 19:14:42 IST



<pasted_content id="54b1">
Perform a **final verification of Phase D** of the FileSure CIN/LLPIN Checker project.

We have reviewed the following source files:

- `public/js/list.js`
- `tests/list.test.js`
- `public/js/identifiers.js`

The static review found no blocking functional or integration issues. Do not make unnecessary changes.

### Tasks

**1. Run the complete test suite**

- Run `npm test`.
- Confirm the exact number of passed and failed tests.
- Verify that all existing Phase A–C tests still pass alongside Phase D tests.
- Report any failures with their test names and error messages.

**2. Check formatting and whitespace**

- Run `git diff --check`.
- Also inspect the new untracked Phase D files for whitespace or formatting problems, since ordinary `git diff --check` may not include untracked files.

**3. Verify Git status**
Run:

- `git status --short`
- `git diff --stat`
- `git diff --name-only`

Confirm:

- `public/js/list.js` and `tests/list.test.js` are the expected new Phase D files.
- `ai-chats/claude-code/cin-checker-full-chat.md` remains untouched.
- No existing Phase A–C implementation or test files have been modified unexpectedly.
- No unrelated files have been created or changed.

**4. Check implementation boundaries**
Confirm:

- No API requests were introduced.
- No dependencies were added.
- No secrets or API keys were exposed.
- No existing Phase A–C behaviour was changed.
- No staging, committing, pushing or deployment has occurred.

### Important restrictions

- Do NOT modify any files.
- Do NOT stage anything.
- Do NOT commit.
- Do NOT push to GitHub.
- Do NOT deploy.
- Do NOT update documentation or `CLAUDE.md` as part of this verification.

If you discover an issue, report it instead of fixing it.

### Final report

Provide:

1. Test results (exact counts).
2. `git diff --check` result.
3. Git working-tree status.
4. Confirmation that the chat export remains untouched.
5. Any unexpected changes or issues.
6. A clear verdict: **PASS** or **NEEDS ATTENTION**.

Stop after reporting. Wait for my approval before making any changes or proceeding to the commit.
</pasted_content id="54b1">


<details>
<summary>Tool call 210 · Bash: Run the full suite, then each test file separately · 19:14:45</summary>

**command:**

```bash
OUT=$(npm test 2>&1); echo "npm test exit: $?"; echo "$OUT" | grep -E "^ℹ|✖"
for f in tests/*.test.js; do echo "-- $f"; node --test $f 2>&1 | grep -E "^ℹ (tests|pass|fail|skipped|todo)|✖"; done
```

**description:** `Run the full suite, then each test file separately`

</details>

<details>
<summary>Tool call 211 · Bash: Check whitespace, formatting and syntax, including untracked files · 19:14:48</summary>

**command:**

```bash
git diff --check; echo "git diff --check exit: $?"
node -e '
const fs=require("fs");
for (const f of ["public/js/list.js","tests/list.test.js"]) { const b=fs.readFileSync(f), t=b.toString("utf8"), L=t.split("\n");
console.log(f, {lines:L.length-1, trailingSpaces:L.filter(l=>/[ \t]\r?$/.test(l)).length, tabs:L.filter(l=>/\t/.test(l)).length, oddIndent:L.filter(l=>/^( {2})* \S/.test(l)).length, CRLF:/\r/.test(t), BOM:b[0]===0xEF, endsWithOneNewline:/[^\n]\n$/.test(t), validUtf8:!t.includes("\uFFFD"), hiddenChars:/[\u200B-\u200F\u2028-\u202E\u2060\uFEFF\u00A0]/.test(t), longestLine:Math.max(...L.map(l=>l.length))}); }'
for f in public/js/list.js tests/list.test.js; do node --check $f && echo "$f syntax ok"; echo "git whitespace problems: $(git diff --no-index --check /dev/null $f 2>/dev/null | wc -l)"; done
```

**description:** `Check whitespace, formatting and syntax, including untracked files`

</details>

<details>
<summary>Output of tool call 210 · 19:14:49</summary>

```text
npm test exit: 0
ℹ tests 165
ℹ suites 23
ℹ pass 165
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 285.8831
-- tests/identifiers.test.js
ℹ tests 97
ℹ pass 97
ℹ fail 0
ℹ skipped 0
ℹ todo 0
-- tests/list.test.js
ℹ tests 68
ℹ pass 68
ℹ fail 0
ℹ skipped 0
ℹ todo 0
```

</details>

<details>
<summary>Output of tool call 211 · 19:14:51</summary>

```text
git diff --check exit: 0
public/js/list.js {
  lines: 71,
  trailingSpaces: 0,
  tabs: 0,
  oddIndent: 0,
  CRLF: false,
  BOM: false,
  endsWithOneNewline: true,
  validUtf8: true,
  hiddenChars: false,
  longestLine: 110
}
tests/list.test.js {
  lines: 403,
  trailingSpaces: 0,
  tabs: 0,
  oddIndent: 0,
  CRLF: false,
  BOM: false,
  endsWithOneNewline: true,
  validUtf8: true,
  hiddenChars: false,
  longestLine: 120
}
public/js/list.js syntax ok
git whitespace problems: 0
tests/list.test.js syntax ok
git whitespace problems: 0
```

</details>

<details>
<summary>Tool call 212 · Bash: Show Git state and compare Phase A–C files with their commits · 19:14:52</summary>

**command:**

```bash
echo "== status --short"; git status --short
echo "== diff --stat"; git diff --stat; echo "== diff --name-only"; git diff --name-only
echo "== every untracked file"; git ls-files --others --exclude-standard
echo "== ignored files"; git ls-files --others --ignored --exclude-standard
echo "== staged"; git diff --cached --name-only
echo "== HEAD"; git log -1 --format='%h %s'; git reflog -3
echo "== remotes, branches"; git remote -v; git branch -a
echo "== blob hashes, disk vs commits"
for f in public/js/identifiers.js public/js/codes.js tests/identifiers.test.js package.json CLAUDE.md; do echo "$f disk=$(git hash-object $f | cut -c1-10) HEAD=$(git rev-parse HEAD:$f | cut -c1-10) phaseC=$(git rev-parse 2ca654b:$f | cut -c1-10)"; done
echo "== chat export"; sha256sum ai-chats/claude-code/cin-checker-full-chat.md; stat -c '%s bytes, modified %y' ai-chats/claude-code/cin-checker-full-chat.md
echo "== deploy/dependency traces"; ls -d node_modules .vercel vercel.json package-lock.json api src/*.js 2>/dev/null || echo none
```

**description:** `Show Git state and compare Phase A–C files with their commits`

</details>

<details>
<summary>Tool call 213 · Bash: Check for network code, dependencies and the API key without printing it · 19:14:55</summary>

**command:**

```bash
echo "== imports"; grep -nE "import|require\(" public/js/list.js tests/list.test.js
echo "== network, env or secret patterns"; grep -nEi "fetch|XMLHttpRequest|WebSocket|sendBeacon|https?:|process\.env|api[-_ ]?key|data\.gov" public/js/*.js tests/list.test.js || echo none
echo "== dependencies"; node -p 'const p=require("./package.json"); JSON.stringify({dependencies:p.dependencies,devDependencies:p.devDependencies})'
node -e '
const fs=require("fs"),{execSync}=require("child_process");
const m=fs.readFileSync(".env","utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["\x27]?([^"\x27\r\n]+)/m); if(!m){console.log("key not readable");process.exit(1)}
const k=m[1].trim(); const files=execSync("git ls-files --cached --others --exclude-standard").toString().trim().split("\n");
console.log("files scanned:",files.length,"containing key:",files.filter(f=>fs.readFileSync(f).includes(k)));
console.log("key in Git history:",execSync("git log -p --all",{maxBuffer:1e8}).includes(k));'
git check-ignore .env
```

**description:** `Check for network code, dependencies and the API key without printing it`

</details>

<details>
<summary>Output of tool call 212 · 19:14:55</summary>

```text
== status --short
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
== diff --stat
== diff --name-only
== every untracked file
ai-chats/claude-code/cin-checker-full-chat.md
public/js/list.js
tests/list.test.js
== ignored files
.env
== staged
== HEAD
117cd97 docs: define whole-list handling
117cd97 HEAD@{0}: commit: docs: define whole-list handling
2ca654b HEAD@{1}: commit: feat: add LLPIN checks and entry recognition
36d5203 HEAD@{2}: commit: feat: add CIN warnings
== remotes, branches
* main
== blob hashes, disk vs commits
public/js/identifiers.js disk=f84a204a86 HEAD=f84a204a86 phaseC=f84a204a86
public/js/codes.js disk=bdff36dbb3 HEAD=bdff36dbb3 phaseC=bdff36dbb3
tests/identifiers.test.js disk=8cf3bbe346 HEAD=8cf3bbe346 phaseC=8cf3bbe346
package.json disk=2cdbab8116 HEAD=2cdbab8116 phaseC=2cdbab8116
CLAUDE.md disk=ba4fc174ec HEAD=ba4fc174ec phaseC=ba4fc174ec
== chat export
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
180593 bytes, modified 2026-12-29 18:31:46.223097000 +0530
== deploy/dependency traces
none
```

</details>

<details>
<summary>Output of tool call 213 · 19:14:57</summary>

```text
== imports
public/js/list.js:6:import { checkIdentifier, normalize } from "./identifiers.js";
tests/list.test.js:5:import { describe, test } from "node:test";
tests/list.test.js:6:import assert from "node:assert/strict";
tests/list.test.js:7:import { checkIdentifier } from "../public/js/identifiers.js";
tests/list.test.js:8:import { checkList } from "../public/js/list.js";
== network, env or secret patterns
public/js/identifiers.js:2:// Use only plain JavaScript here: no document, no process.env, no secrets.
== dependencies
{}
files scanned: 17 containing key: []
key in Git history: false
.env
```

</details>

### Claude · 29 December 2026, 19:15:05 IST

## Verdict: PASS

Phase D has no failures, unexpected changes or issues. I changed nothing during this verification.

## 1. Test results

`npm test` finished successfully (exit code 0).

| | Tests | Passed | Failed | Skipped |
|---|---|---|---|---|
| Phases A–C (`identifiers.test.js`) | 97 | 97 | 0 | 0 |
| Phase D (`list.test.js`) | 68 | 68 | 0 | 0 |
| **Total** | **165** | **165** | **0** | **0** |

## 2. `git diff --check` and formatting

- **`git diff --check`:** no problems (exit code 0).
- **The two untracked files, checked separately:** no trailing spaces, tabs, uneven indentation, mixed line endings or hidden characters. Both end with a single newline and have valid syntax.

## 3. Git working tree

`git status --short`:

```
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
```

`git diff --stat` and `git diff --name-only` both print nothing, because no tracked file has changed.

- **New files:** [public/js/list.js](public/js/list.js) and [tests/list.test.js](tests/list.test.js) are the only Phase D files. The only other untracked file is your chat export.
- **Phase A–C files:** `identifiers.js`, `codes.js` and `identifiers.test.js` are identical to the Phase C commit (`2ca654b`), so their behaviour can't have changed.

## 4. Chat export

`cin-checker-full-chat.md` is untouched. Its fingerprint (SHA-256 hash) matches the one I took before starting Phase D, and it is still 180,593 bytes.

## 5. Boundaries

| Check | Result |
|---|---|
| API requests | None. `list.js` imports only `identifiers.js` and has no network code |
| Dependencies | None. `package.json` is unchanged |
| API key | Not in any of the 17 project files Git can see, or in the Git history. `.env` is still ignored |
| Staged | Nothing |
| Committed | Nothing new. The latest commit is still `117cd97` |
| Pushed or deployed | No. The repository has no remote, and there are no deployment files |

## 6. Known follow-ups

These don't affect the verdict:

- `CLAUDE.md` still says Phase D is "not started". I left it alone, as you asked.
- "Text kept" (T57) and "shortened on screen" (T8) can only be tested once the page exists.

## Decision for you

**Should the Phase D commit include the `CLAUDE.md` status update?** I recommend yes, so the status matches the code in the same commit, as in earlier phases. The commit would then have three files, and I suggest the message `feat: add whole-list handling`. Your chat export would stay out of it.

I'll wait for your approval before changing or committing anything.

## User message 34 · 29 December 2026, 19:19:57 IST



<pasted_content id="54b1">
Phase D has passed final verification: all 165 tests pass.

I approve updating `CLAUDE.md` so that its Phase D status accurately reflects the completed implementation.

### Do the following:

1. Update only the relevant Phase D status in `CLAUDE.md`.
2. Do not rewrite unrelated documentation or change other phase statuses.
3. Show me the exact changes using `git diff`.
4. Run `npm test` again after the documentation update.
5. Show the final `git status --short`.

### Strict restrictions

- Do NOT stage files.
- Do NOT commit.
- Do NOT push.
- Do NOT deploy.
- Do NOT modify the chat export.
- Do NOT change `public/js/list.js` or `tests/list.test.js`.

Stop after reporting. Wait for my approval before staging or committing.

The intended eventual commit will contain exactly:
- `public/js/list.js`
- `tests/list.test.js`
- `CLAUDE.md`

Commit message: `feat: add whole-list handling`
</pasted_content id="54b1">


<details>
<summary>Tool call 214 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 19:20:00</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**offset:** `42`

**limit:** `18`

</details>

<details>
<summary>Output of tool call 214 · 19:20:00</summary>

```text
42	- **Requirements:** approved (29 December 2026) and checked against the original assignment. See `docs/requirements.md`; how to export the chats is still open (section 16.1). Where that file and this one disagree, follow that file.
43	- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
44	- **Architecture and tech stack:** approved (29 December 2026). See `docs/architecture.md`.
45	- **Implementation:** the validation rules are built in four phases. Do not start one until the developer has approved the previous one.
46	  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
47	  - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
48	  - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
49	  - **D. Whole list** (blank lines, repeats, limits): not started.
50	- **Tests:** run `npm test`. There are no dependencies to install.
51	
52	Update this section when the phase changes.
53	
54	## About the developer
55	
56	The developer is learning JavaScript and backend development and is not an experienced software engineer. AI helps build the application, but the developer must understand and be able to explain the code, architecture, validation logic and important technical decisions.
57	
58	## Claude's role
59	
```

</details>

<details>
<summary>Tool call 215 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 19:20:01</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:**

```text
  - **D. Whole list** (blank lines, repeats, limits): not started.
```

**new_string:**

```text
  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
```

</details>

<details>
<summary>Tool call 216 · Bash: Show the diff, run the tests and show the final status · 19:20:03</summary>

**command:**

```bash
git diff 2>/dev/null; echo "== check"; git diff --check 2>/dev/null; echo "exit $?"; echo "== tests"; npm test 2>&1 | grep -E "^ℹ|✖"; echo "== status"; git status --short; echo "== staged:"; git diff --cached --name-only; git log -1 --oneline; sha256sum ai-chats/claude-code/cin-checker-full-chat.md; wc -l public/js/list.js tests/list.test.js; git diff --stat 2>/dev/null
```

**description:** `Show the diff, run the tests and show the final status`

</details>

<details>
<summary>Output of tool call 215 · 19:21:00</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.
```

</details>

<details>
<summary>Output of tool call 216 · 19:21:09</summary>

```text
diff --git a/CLAUDE.md b/CLAUDE.md
index ba4fc17..d3ce3a5 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -46,7 +46,7 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
   - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
   - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
-  - **D. Whole list** (blank lines, repeats, limits): not started.
+  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
 - **Tests:** run `npm test`. There are no dependencies to install.
 
 Update this section when the phase changes.
== check
exit 0
== tests
ℹ tests 165
ℹ suites 23
ℹ pass 165
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 305.7556
== status
 M CLAUDE.md
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
== staged:
117cd97 docs: define whole-list handling
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
   71 public/js/list.js
  403 tests/list.test.js
  474 total
 CLAUDE.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

</details>

### Claude · 29 December 2026, 19:21:12 IST

The reference to "section 3.1" doesn't say which document it means, so I'll fix that and repeat the checks.

<details>
<summary>Tool call 217 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md · 19:21:13</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md`

**old_string:** `(rules in section 3.1)`

**new_string:**

```text
(rules in `docs/requirements.md`, section 3.1)
```

</details>

<details>
<summary>Tool call 218 · Bash: Show the final diff, rerun the tests and show the status · 19:21:14</summary>

**command:**

```bash
git diff 2>/dev/null; git diff --check 2>/dev/null; echo "check exit $?"; npm test 2>&1 | grep -E "^ℹ (tests|pass|fail|skipped)|✖"; git status --short; echo "staged: [$(git diff --cached --name-only)]"; git log -1 --oneline; sha256sum ai-chats/claude-code/cin-checker-full-chat.md
```

**description:** `Show the final diff, rerun the tests and show the status`

</details>

<details>
<summary>Output of tool call 217 · 19:21:23</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\CLAUDE.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker
2	
3	## Objective
...
46	  - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
47	  - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearI… [+10 chars]
48	  - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for any… [+19 chars]
49	  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 ident… [+81 chars]
50	- **Tests:** run `npm test`. There are no dependencies to install.
51	
52	Update this section when the phase changes.
```

</details>

<details>
<summary>Output of tool call 218 · 19:21:28</summary>

```text
diff --git a/CLAUDE.md b/CLAUDE.md
index ba4fc17..5e44fca 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -46,7 +46,7 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
   - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
   - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
-  - **D. Whole list** (blank lines, repeats, limits): not started.
+  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
 - **Tests:** run `npm test`. There are no dependencies to install.
 
 Update this section when the phase changes.
check exit 0
ℹ tests 165
ℹ pass 165
ℹ fail 0
ℹ skipped 0
 M CLAUDE.md
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
staged: []
117cd97 docs: define whole-list handling
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
```

</details>

### Claude · 29 December 2026, 19:21:34 IST

`CLAUDE.md` now shows Phase D as complete, and all 165 tests still pass. Only that one line changed, and nothing is staged, committed, pushed or deployed.

## `git diff`

```diff
diff --git a/CLAUDE.md b/CLAUDE.md
index ba4fc17..5e44fca 100644
--- a/CLAUDE.md
+++ b/CLAUDE.md
@@ -46,7 +46,7 @@ We also keep Markdown documentation in `docs/`. This is our choice, not an assig
   - **A. One CIN:** complete. `checkCin()` in `public/js/identifiers.js` finds format errors and decodes listing, state, year and type. Future, very old and unknown values stay valid.
   - **B. Warnings:** complete. `checkCin()` also returns `warnings` for unknown state and type codes, and for future and pre-1850 years. They never affect validity. Pass it the year from `currentYearInIndia()`.
   - **C. LLPINs and unrecognised text:** complete. `checkIdentifier()` decides what one entry is (rules in ID-1, first match wins) and adds `kind` to the result. Use it instead of `checkCin()` for anything a user typed.
-  - **D. Whole list** (blank lines, repeats, limits): not started.
+  - **D. Whole list:** complete. `checkList()` in `public/js/list.js` handles line numbers, blank lines, duplicates and limits (rules in `docs/requirements.md`, section 3.1). It chooses up to 25 identifiers to look up but sends no requests. Use it for the full text a user submits.
 - **Tests:** run `npm test`. There are no dependencies to install.
 
 Update this section when the phase changes.
```

`git diff` doesn't show `list.js` or `list.test.js` because they are still untracked. I didn't touch either of them.

## Tests

`npm test`: 165 passed, 0 failed, 0 skipped. `git diff --check` found no problems.

## `git status --short`

```
 M CLAUDE.md
?? ai-chats/claude-code/
?? public/js/list.js
?? tests/list.test.js
```

The chat export is unchanged.

## Ready to commit

With your approval, I'll stage exactly `CLAUDE.md`, `public/js/list.js` and `tests/list.test.js`, and commit them as `feat: add whole-list handling`. The chat export will stay out.

## User message 35 · 29 December 2026, 19:22:48 IST

approved.

<details>
<summary>Tool call 219 · Bash: Test, stage the three approved files, check for the API key and commit · 19:22:53</summary>

**command:**

```bash
set -e
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)|✖"
git add -- CLAUDE.md public/js/list.js tests/list.test.js 2>/dev/null
STAGED=$(git diff --cached --name-only); echo "staged:"; echo "$STAGED"
[ "$STAGED" = "$(printf 'CLAUDE.md\npublic/js/list.js\ntests/list.test.js')" ] || { echo "UNEXPECTED STAGED FILES"; exit 1; }
git diff --cached --check
git diff --cached | node -e '
const fs=require("fs");const m=fs.readFileSync(".env","utf8").match(/^DATA_GOV_IN_API_KEY\s*=\s*["\x27]?([^"\x27\r\n]+)/m);
if(!m){console.log("key not readable: stop");process.exit(1)}
const found=fs.readFileSync(0,"utf8").includes(m[1].trim());console.log("API key in staged changes:",found);process.exit(found?1:0)'
git commit -q -m "feat: add whole-list handling"
echo "== commit"; git log -1 --format='%h %H%n%B'; git show --stat --format= HEAD
echo "== status"; git status --short; git ls-files --others --exclude-standard
echo "== remotes: [$(git remote)]"; sha256sum ai-chats/claude-code/cin-checker-full-chat.md
```

**description:** `Test, stage the three approved files, check for the API key and commit`

</details>

<details>
<summary>Output of tool call 219 · 19:22:59</summary>

```text
ℹ tests 165
ℹ pass 165
ℹ fail 0
staged:
CLAUDE.md
public/js/list.js
tests/list.test.js
API key in staged changes: false
== commit
a59c455 a59c45524386a3d2152976f0fd3174d5e18643e6
feat: add whole-list handling

 CLAUDE.md          |   2 +-
 public/js/list.js  |  71 ++++++++++
 tests/list.test.js | 403 +++++++++++++++++++++++++++++++++++++++++++++++++++++
 3 files changed, 475 insertions(+), 1 deletion(-)
== status
?? ai-chats/claude-code/
ai-chats/claude-code/cin-checker-full-chat.md
== remotes: []
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
```

</details>

### Claude · 29 December 2026, 19:23:04 IST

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

## User message 36 · 29 December 2026, 19:25:12 IST



<pasted_content id="54b1">
We have completed all four validation phases of the FileSure Filing Evidence Finder project.

## Current project status

- Phase A, B, C and D are implemented and committed locally.
- Latest commit: `a59c455` — `feat: add whole-list handling`
- All 165 tests pass.
- `checkList()` is implemented and tested.
- No register lookups have been implemented yet.
- Nothing has been pushed to GitHub or deployed.
- The only untracked file is the existing chat export. Do not modify it.

## Your task: Plan the Core Page

We are now moving to the next approved development stage: building the core user-facing page.

**IMPORTANT: This is a planning-only task. Do not write code, create files, modify existing files, install packages, or change the Git state.**

First, inspect the existing project structure, `CLAUDE.md`, validation implementation, tests and existing frontend code.

Then prepare a concise implementation plan covering the following areas.

### 1. Page layout and UI

Design a clean, professional interface suitable for a real-world filing evidence tool.

Consider:
- Responsive layout for mobile phones, tablets and laptops.
- Text area for pasting multiple CINs and LLPINs.
- Clear instructions and example input.
- A Check/Validate button.
- Loading and processing states.
- Clear results section.
- Empty-input and error states.

Avoid unnecessary animations and excessive UI elements.

### 2. Results presentation

Explain how the interface should display:
- Valid CINs.
- Valid LLPINs.
- Invalid identifiers.
- Duplicate identifiers.
- Warnings and relevant validation details.

The results should be easy to scan, especially when users submit multiple identifiers.

Use the existing `checkList()` functionality as the source of validation results. Do not independently reimplement validation logic in the frontend.

### 3. Large-list handling and performance

This is particularly important because very long lists have not yet been tested in the browser.

Propose an approach for:
- Processing large input lists.
- Preventing the browser UI from freezing.
- Rendering large result sets efficiently.
- Handling repeated identifiers.
- Avoiding unnecessary DOM operations.

Identify potential performance bottlenecks and explain how you would address them.

Do not introduce unnecessary dependencies.

### 4. Architecture and file structure

Identify:
- Which existing files can be reused.
- Which new files may be needed.
- How the frontend will call `checkList()`.
- How responsibilities should be separated between HTML, CSS and JavaScript.

Preserve the existing project architecture wherever possible.

### 5. Testing strategy

Propose tests for:
- Empty input.
- Single CIN.
- Single LLPIN.
- Mixed CIN and LLPIN lists.
- Invalid identifiers.
- Duplicate identifiers.
- Very large lists.
- Unexpected input and edge cases.
- Mobile and desktop responsiveness.

All existing 165 tests must continue passing.

### 6. Scope restrictions

For this stage:

- NO register lookups.
- NO external API calls.
- NO backend expansion unless absolutely necessary.
- NO authentication.
- NO database changes.
- NO deployment.
- NO Git commits or pushes.
- Do not modify existing validation functionality.
- Do not modify or delete the chat export.

The objective is to build the core page around the already-tested validation engine.

## Expected output

Present:

1. Your understanding of the current architecture.
2. Proposed page layout.
3. Proposed results presentation.
4. Large-list performance strategy.
5. Proposed file changes.
6. Testing strategy.
7. Potential risks and edge cases.
8. A clear implementation sequence.

For every proposed file change, explain why it is needed.

Finally, identify any decisions that require my approval.

**STOP after presenting the plan. Wait for my explicit approval before implementing anything.**
</pasted_content id="54b1">


### Claude · 29 December 2026, 19:25:14 IST

I'll read the approved output, design, mobile and accessibility requirements first, so the plan follows them.

<details>
<summary>Tool call 220 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:25:15</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `204`

**limit:** `356`

</details>

<details>
<summary>Output of tool call 220 · 19:25:15</summary>

```text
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
495	
496	### Design and first use
497	
498	| ID | Level | Requirement | Source |
499	|---|---|---|---|
500	| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
501	| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
502	| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
503	| DES-4 | MUST | The text box has a visible label and shows an example CIN and LLPIN | [D] |
504	| DES-5 | SHOULD | A "Try an example" button fills in a few sample identifiers | [D] |
505	| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |
506	
507	### Responsive design and mobile use
508	
509	"Responsive" means that the layout adapts to the screen size.
510	
511	| ID | Level | Requirement | Source |
512	|---|---|---|---|
513	| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
514	| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
515	| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
516	| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
517	| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
518	| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |
519	
520	## 11. Security and privacy
521	
522	| ID | Level | Requirement | Source |
523	|---|---|---|---|
524	| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
525	| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
526	| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
527	| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
528	| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
529	| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
530	| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
531	| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
532	
533	## 12. Performance and reliability
534	
535	| ID | Level | Requirement | Source |
536	|---|---|---|---|
537	| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
538	| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
539	| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
540	| REL-4 | MUST | One failed lookup does not affect other results | [D] |
541	| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
542	| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
543	| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
544	| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |
545	
546	**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
547	
548	## 13. Out of scope for the MVP
549	
550	- Searching by company name
551	- Foreign company numbers, director numbers (DIN) or GST numbers
552	- Extra register details: capital, address, directors, charges or filings
553	- Live MCA data, scraping, or bypassing any captcha
554	- Paid data providers, including FileSure's API
555	- User accounts, saved history or a database
556	- File upload, or export to CSV or Excel
557	- Automatic correction of identifiers
558	- Decoding the industry code
559	- Caching, until the core application works
```

</details>

<details>
<summary>Tool call 221 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:25:15</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `606`

**limit:** `265`

</details>

<details>
<summary>Output of tool call 221 · 19:25:15</summary>

```text
606	
607	### 14.2 Validation without the API
608	
609	| # | Input | Expected result |
610	|---|---|---|
611	| T10 | `L17110MH1973PLC01978` | `CIN_LENGTH` only: 20 characters |
612	| T11 | `L17110MH1973PLC0197866` | `CIN_LENGTH` only: 22 characters |
613	| T12 | `X1711OMH19A3PLC019786` | Three errors: listing, industry and year |
614	| T13 | `L17110 MH1973PLC019786` | `CIN_LENGTH` and `CIN_CHARACTERS` |
615	| T14 | `U74999XX2020PTC123456` | Valid, with an unknown state warning |
616	| T15 | `U74999DL2020XYZ123456` | Valid, with an unknown type warning |
617	| T16 | `U74999DL2099PTC123456` | Valid. Year 2099 is kept, with a future year warning |
618	| T62 | `U74999DL1073PTC123456` | Valid. Year 1073 is kept, with a very old year warning |
619	| T17 | A CIN from 2027, at 1:00 AM IST on 1 January 2027 | No future year warning |
620	| T18 | `AAA0565` | `LLPIN_HYPHEN`, suggesting `AAA-0565` |
621	| T19 | `AAA–0565` with a long dash | `LLPIN_HYPHEN` |
622	| T20 | `AA-0565`, `AAA-056`, `AAA-O565` | `LLPIN_FORMAT` for each, naming the part that is wrong and showing what was entered |
623	| T21 | `hello` and `F06315` | "Not recognised" and "foreign company" |
624	| T22 | `L17110MH1973PLC019786, AAA-0565` on one line | `MULTIPLE_ON_LINE` |
625	| T59 | `null`, a number, a list or an object, passed directly to the validation code | `NOT_TEXT`, without crashing. A list holding a valid CIN is also invalid |
626	| T60 | State codes `CT` and `CG` | Both valid. `CT` is Chhattisgarh. `CG` has no state name, and gives an unknown state warning |
627	| T63 | `AAA 0565`, `AAA - 0565` | Invalid. `LLPIN_HYPHEN`, suggesting `AAA-0565`. The original entry is unchanged |
628	| T64 | `L17110MH1973PLC019786 AAA-0565` | `MULTIPLE_ON_LINE` only |
629	| T65 | `F06315` | Labelled "Not supported", with no CIN errors |
630	| T66 | Entries that match several recognition rules | The first matching rule in ID-1 wins |
631	| T61 | `U74999DL2020NPL123456` | Not-for-profit (Section 8) company, always with the note about its source |
632	
633	### 14.3 Lookups with the real API
634	
635	Expected results come from our tests on 29 December 2026. They may change when the dataset is updated.
636	
637	| # | Input | Expected result |
638	|---|---|---|
639	| T23 | `L17110MH1973PLC019786` | Found: Reliance Industries Limited, Listed, Maharashtra, 1973, Public |
640	| T24 | `AAA-0565` | Found: Terra Nova Supply Services LLP, Haryana, 2010. Listing "Not applicable". **Not** marked as missing details |
641	| T25 | `U99999MH2020PTC999999` | Not found. Decoded: Unlisted, Maharashtra, 2020, Private limited |
642	| T26 | `ZZZ-9999` | Not found. Name, state and year "Not available" |
643	| T27 | `L27106CT1999PLC013756` | Not found, although the company is real. Wording does not suggest otherwise. State is still decoded as Chhattisgarh |
644	| T28 | `U14107ML2006PTC008239` | Found. Year 2008 from the register, with a note that the CIN says 2006 |
645	| T29 | `U99999DL9999PLC905030` | Found with missing details. Year 9999 is decoded from the CIN, with a future year warning and a note that the register's date is not usable |
646	
647	**T23 also protects against a hidden bug.** A misspelled filter name makes the API return an empty list, which looks the same as "not found" [R 11.7].
648	
649	### 14.4 API failures (simulated)
650	
651	| # | Situation | Expected result |
652	|---|---|---|
653	| T30 | API unreachable | Validation still shown. Two attempts, then "Register unavailable" |
654	| T31 | First attempt times out, second succeeds | Record found |
655	| T32 | Empty list | "Not found". Exactly one attempt |
656	| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
657	| T34 | HTTP 403, or no key set | One attempt or none. "Unavailable", without technical details |
658	| T35 | Record returned for a different CIN | Not shown. "Register unavailable" |
659	| T36 | Every lookup hangs, with 25 identifiers | Finished within about 30 seconds |
660	| T37 | Company record with an empty state | Found with missing details. State decoded and labelled |
661	| T38 | 10 lookups | Never more than 3 at once |
662	
663	### 14.5 Security and deployment
664	
665	| # | Test | Expected result |
666	|---|---|---|
667	| T39 | Search the page's files and all browser traffic for the key | Not found |
668	| T40 | Search the logs for the key after a failed lookup | Not found |
669	| T41 | Search the Git history for the key | Not found |
670	| T42 | Send 26 identifiers straight to the backend, skipping the page | Never more than 25 lookups |
671	| T43 | Run T23 and T24 on the **public website** | Same results as on the developer's computer |
672	| T44 | Read every message on the page | Nothing says "live" or claims that a company or LLP does not exist |
673	
674	### 14.6 Mobile and output details
675	
676	| # | Test | Expected result |
677	|---|---|---|
678	| T45 | Open the page 360 pixels wide and check T12, T23 and T24 | No sideways scrolling. Everything is readable and usable |
679	| T46 | Repeat T23 on a real phone, using mobile data | Works |
680	| T47 | Check `AAA-0565` with the API unavailable (simulated) | Valid format, LLP. Listing "Not applicable". Name, state and year "Not available" |
681	| T48 | Compare T23 and T24 with section 8 | All seven details, the name and the status are present, each with its source |
682	| T53 | `AAA-0072` | Found, with status "Strike Off". Still "Valid format". Seen in the third-party mirror only, so confirm it first |
683	| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
684	| T55 | Ask someone who has never seen the page to check a CIN | They succeed without help |
685	
686	### 14.7 Delivery
687	
688	| # | Test | Expected result |
689	|---|---|---|
690	| T49 | Open the public website in a private browser window | Works without signing in to anything |
691	| T50 | Open the GitHub repository in a private browser window | Visible, including `docs/` and `ai-chats/` |
692	| T51 | Open every file in `ai-chats/` | Each is Markdown, shows the developer's own messages in full, and matches its export. Every conversation is included |
693	| T52 | Check the video | Screen and camera are both visible, it is 10 minutes or less, and its link opens without special access |
694	
695	## 15. Delivery requirements
696	
697	| ID | Level | Requirement | Source |
698	|---|---|---|---|
699	| DEL-1 | MUST | The page is online, on a **free host** | [A] |
700	| DEL-2 | MUST | The link opens for anyone, **without signing in** | [A] |
701	| DEL-3 | MUST | All code is pushed to a public GitHub repository | [A] |
702	| DEL-4 | MUST | **Every** AI conversation about this task is included, unedited | [A] |
703	| DEL-5 | MUST | Each conversation is saved as **Markdown (`.md`)** in `ai-chats/`. PDFs and screenshots are not accepted | [A] |
704	| DEL-6 | MUST | Claude.ai and ChatGPT conversations also have share links | [A] |
705	| DEL-7 | MUST | A video shows the project as in a live interview, with screen shared and camera on. **About 5 minutes, 10 at most** | [A] |
706	| DEL-8 | MUST | Everything is sent through the "Send your work" tab by Thursday 31 December 2026, 11:59 PM IST | [A] |
707	| DEL-9 | MUST | Research and requirements are documented in Markdown | [D] |
708	
709	**Without the AI chats and the video, the project is not reviewed** [A].
710	
711	### AI conversations
712	
713	- **Do not ask an AI to write out the chat.** The assignment treats that as a rewrite [A]. Use an export tool.
714	- Open each file and check that your own messages appear in full [A].
715	- Include conversations with **any** AI tool used for this task, including any used to plan or write prompts [A].
716	- Export last, so the final messages are included [D].
717	- Before publishing, search the files for the API key. **If it is there, do not edit the log.** Revoke or replace the key [D].
718	- The logs contain the developer's email address and Windows username. The developer accepts both becoming public [D].
719	
720	### Video
721	
722	The assignment asks for the story of the project [A]: what you built, how the parts connect, the decisions you made, how you steered the AI, what the AI got wrong, and how you fixed it.
723	
724	**Reading from a script disqualifies the project** [A], so this project will not include one. A few points on paper are allowed.
725	
726	### Build order [D]
727	
728	1. **Core page:** validation and decoding. This covers every assignment detail for CINs.
729	2. **Early hosting test:** put the core page online as soon as it works, and test one API lookup from there.
730	3. **Register integration:** name, status, and LLP state and year.
731	4. **Final deployment and full tests.**
732	
733	### How the project is scored
734	
735	| Area | Points |
736	|---|---|
737	| AI steering | 35 |
738	| System architecture | 20 |
739	| Functionality | 20 |
740	| Presentation | 15 |
741	| Design | 10 |
742	
743	Shortlisted candidates change their own page live, using AI tools. The code should therefore be simple to explain and easy to change.
744	
745	## 16. Decisions
746	
747	### 16.1 Still open
748	
749	| # | Question | Status |
750	|---|---|---|
751	| 1 | **How is the Claude Code conversation exported as Markdown?** (DEL-5) | Open. Try an export tool first. A script that copies the text exactly is the fallback, after asking FileSure whether it is acceptable |
752	
753	### 16.2 Approved proposals
754	
755	The developer approved all 46 proposals on 29 December 2026, with the conditions shown.
756	
757	| # | ID | Proposal | Condition |
758	|---|---|---|---|
759	| 1 | ID-1 | Use a fixed order of rules to tell CINs and LLPINs apart |  |
760	| 2 | IN-8 | Mark repeats with wording such as "Same as line 1" |  |
761	| 3 | IN-9 | Keep the submitted order and show line numbers |  |
762	| 4 | IN-12 | Treat a line over 100 characters as too long, and shorten it on screen | Shortened on screen only. The original is kept |
763	| 5 | IN-13 | Safety limit of 50,000 characters in total |  |
764	| 6 | IN-14 | One bad entry does not stop the others |  |
765	| 7 | IN-15 | The backend enforces the limits too |  |
766	| 8 | CIN-10 | When the length is wrong, show only length and character errors |  |
767	| 9 | CIN-11 | Don't claim to catch typing mistakes |  |
768	| 10 | CIN-13 | Warn for `ULL`, `FLC` and `PLN`, and show no meaning |  |
769	| 11 | CIN-15 | Warn for years before 1850 | Warns only, never rejects |
770	| 12 | CIN-17 | Use Indian time to decide what is a future year |  |
771	| 13 | LLP-2 | If the hyphen is missing, suggest the corrected form |  |
772	| 14 | LLP-3 | If a long dash was used, ask for a plain hyphen |  |
773	| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
774	| 16 | API-8 | Use a record only if its CIN matches the request |  |
775	| 17 | ST-1 | Show "Checking the register…" during lookups |  |
776	| 18 | ST-3 | "Not applicable" does not count as missing |  |
777	| 19 | ST-4 | Show a summary line above the results |  |
778	| 20 | OUT-2 | If a register value is missing, show the decoded one, labelled |  |
779	| 21 | OUT-3 | If the register and CIN disagree, add a note |  |
780	| 22 | OUT-4 | Show the register's class and the decoded type together |  |
781	| 23 | OUT-5 | Ignore register dates that are not real, in the future, or before 1850 | Keep the CIN's year and explain the difference |
782	| 24 | DATA-6 | Show the dataset's publication date from the API | Only if reliable. Not a sign of data coverage |
783	| 25 | UX-1 | Plain messages without technical details |  |
784	| 26 | UX-2 | Suggest 0 or 1 when `O` or `I` appears in a number |  |
785	| 27 | UX-3 | Keep the user's text after submitting |  |
786	| 28 | UX-4 | Prevent sending the same submission twice at once |  |
787	| 29 | UX-5 | Don't rely on colour alone, and support the keyboard |  |
788	| 30 | DES-4 | Label the text box and show example identifiers |  |
789	| 31 | DES-5 | Add a "Try an example" button |  |
790	| 32 | DES-6 | Don't use FileSure's logo or claim to be official |  |
791	| 33 | MOB-2 | No sideways scrolling at 360 pixels wide |  |
792	| 34 | MOB-3 | Results read from top to bottom on narrow screens |  |
793	| 35 | MOB-4 | Wrap long text instead of cutting it off |  |
794	| 36 | MOB-5 | Buttons at least 44 pixels high |  |
795	| 37 | MOB-6 | Text box text at least 16 pixels |  |
796	| 38 | SEC-5 | The backend validates every entry itself |  |
797	| 39 | SEC-6 | Show all input and register text as plain text |  |
798	| 40 | SEC-7 | Don't send registered addresses to the browser |  |
799	| 41 | SEC-8 | Don't store submitted identifiers |  |
800	| 42 | REL-3 | Validate 500 identifiers within 1 second | A target for local validation, not a guarantee |
801	| 43 | REL-4 | One failed lookup does not affect other results |  |
802	| 44 | n/a | Export the AI chats last |  |
803	| 45 | n/a | Search the chats for the API key before publishing. If found, replace the key and leave the chat unedited | Revoke or replace the key. Never edit the chat |
804	| 46 | n/a | The developer's email address and Windows username may appear in the public repository and AI chats | The Git name and email stay as they are, and existing commits are not rewritten |
805	
806	### 16.3 Not yet known
807	
808	1. Does the API work from a free host with servers in India? (REL-5)
809	2. What exact attribution text does the open data licence require? (DATA-7)
810	3. What do `ULL`, `FLC` and `PLN` officially mean?
811	4. Is there an official MCA list of state codes, to confirm `CT` and settle `CG`?
812	
813	## 17. Where the assignment and research conflict
814	
815	None of these prevents us from meeting the assignment.
816	
817	| Assignment expects | Research found | How we handle it |
818	|---|---|---|
819	| State and year for each identifier | An LLPIN contains neither [R 3] | Get them from the register, or show "Not available" |
820	| Listed or unlisted for each identifier | The register has no listing status for LLPs [R 10.5] | "Not applicable to LLPs" |
821	| Valid or not | A correct format does not prove that a company exists [R 5] | Two separate answers (section 1.1) |
822	| "Every Indian company has a 21-character CIN" | Correct, but some real companies are missing from the register copy [R 11.11] | "Not found" never means "does not exist" |
823	| One state, year and type | The CIN and the register sometimes disagree [R 2.4, 2.5] | Register first, with a note |
824	| Any free host | The API may block servers outside India [R 10.8] | Test it. The core works on any host |
825	
826	**Older research statement that no longer applies:** research section 5 proposed rejecting future years. Section 11.12 replaced that with a warning, which this document follows.
827	
828	### Corrections to our own earlier documents
829	
830	| Earlier statement | Original assignment |
831	|---|---|
832	| The assignment asks for the company or LLP **name** | It asks for "Company or LLP". The name is our addition |
833	| The video must be 5–10 minutes | "About 5 minutes, 10 at most" |
834	| Markdown documentation is a deliverable | Not requested. We keep it by choice |
835	| Chat logs can be any text format | They must be Markdown |
836	
837	## 18. Assignment checklist
838	
839	Every requirement in the original assignment:
840	
841	| Original wording | Covered by | Tests |
842	|---|---|---|
843	| "pastes a list of CINs and LLPINs, one per line" | IN-1, IN-10, section 3.1 | T2, T5, T6, T67–T81 |
844	| "Valid or not (and if not, exactly what is wrong)" | VAL-1, CIN-9, LLP-7, sections 4, 5 and 10 | T10–T22, T63–T66 |
845	| "Company or LLP" | OUT-8 | T47, T48 |
846	| "Listed or unlisted" | Section 8 | T23–T25 |
847	| "State" | Section 8, table 4.3 | T14, T23–T26, T60 |
848	| "Year of incorporation" | Section 8, CIN-18 | T16, T23–T29, T62 |
849	| "Company type (public, private, one-person company, government company, …)" | OUT-4, table 4.4 | T15, T23, T25, T61 |
850	| "Research the CIN format yourself" | research.md | n/a |
851	| "any free host" | DEL-1 | T43 |
852	| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
853	| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
854	| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
855	| "on a phone as well as on a laptop" | MOB-1 to MOB-6 | T45, T46 |
856	| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
857	| "open for anyone, without signing in" | DEL-2 | T49 |
858	| "A public GitHub link, with all your code pushed" | DEL-3 | T50 |
859	| "Every conversation you had with AI for this task, unedited" | DEL-4, DEL-6 | T51 |
860	| "as a Markdown file (.md) in a folder named ai-chats" | DEL-5 | T51 |
861	| "A video … About 5 minutes, 10 at most" | DEL-7 | T52 |
862	| "by Thursday, 31 December at 11:59 pm India time" | DEL-8 | n/a |
863	
```

</details>

<details>
<summary>Tool call 222 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 19:25:16</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

</details>

<details>
<summary>Output of tool call 222 · 19:25:16</summary>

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
<summary>Tool call 223 · Bash: Show Git state, tracked files and which browsers are installed · 19:25:17</summary>

**command:**

```bash
git status --short; git log -1 --oneline; git ls-files; ls "/c/Program Files/Google/Chrome/Application/chrome.exe" "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" 2>/dev/null
```

**description:** `Show Git state, tracked files and which browsers are installed`

</details>

<details>
<summary>Output of tool call 223 · 19:25:18</summary>

```text
?? ai-chats/claude-code/
a59c455 feat: add whole-list handling
.gitignore
CLAUDE.md
ai-chats/.gitkeep
docs/.gitkeep
docs/architecture.md
docs/requirements.md
docs/research.md
package.json
public/.gitkeep
public/js/codes.js
public/js/identifiers.js
public/js/list.js
src/.gitkeep
tests/.gitkeep
tests/identifiers.test.js
tests/list.test.js
/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe
/c/Program Files/Google/Chrome/Application/chrome.exe
```

</details>

### Claude · 29 December 2026, 19:26:28 IST

This is the plan for the core page. It is planning only: I have not created or changed any files.

**Please check the project name first.** Your message calls this the "Filing Evidence Finder", but the approved documents say **CIN Checker**. I've assumed the name is a slip and the scope is unchanged.

## 1. Current architecture

```
index.html + styles.css
        │
     app.js ──► list.js ──► identifiers.js ──► codes.js      (last three: done, tested)
        │
        └────► results.js
```

- `checkList(text, currentYear)` returns `{ error, entries, identifiersToLookUp }`. It already handles lines, duplicates, errors, warnings and decoding, so the page only has to **display** the result.
- There is no frontend code yet. `index.html`, `styles.css`, `app.js` and `results.js` are in the approved architecture but not yet written.
- The page needs no backend at this stage.

## 2. Page layout

One column, with a maximum width of about 960 pixels. It uses the device's own fonts, a neutral background, one blue accent and no animations.

**Laptop**
```
CIN Checker
Check company (CIN) and LLP (LLPIN) numbers and see what they mean.

CINs and LLPINs, one per line
Example: L17110MH1973PLC019786 or AAA-0565
┌────────────────────────────────────────────────────────┐
│                                                        │
└────────────────────────────────────────────────────────┘
[ Check ]  [ Try an example ]

Results
4 entries: 2 valid, 2 invalid. 1 repeat.
"Valid" means the format is correct. It does not confirm that the company or LLP exists.
( All )  ( Needs attention )
┌────────────────────────────────────────────────────────┐
│ Line 1   L17110MH1973PLC019786          ✓ Valid format │
│ Company  Listed   Maharashtra   1973   Public limited  │
├────────────────────────────────────────────────────────┤
│ Line 2   L17110MH1973PLC01978         ✕ Invalid format │
│ • A CIN has 21 characters. This one has 20.            │
└────────────────────────────────────────────────────────┘
```

**Phone:** the same HTML, with CSS stacking each detail under the previous one. There is no sideways scrolling at 360 pixels, buttons are at least 44 pixels high, and the text box uses 16-pixel text.

| State | What happens |
|---|---|
| Before use | Label, example and buttons. No empty results box |
| Empty or too long | The message from `checkList()` appears beside the text box. The text is kept, and old results are removed |
| Processing | No loading message at this stage, because checking takes milliseconds. "Checking the register…" arrives with the lookups |
| Done | The page moves to the results heading, because on a phone the results are below the screen |

## 3. Results

| Entry | What is shown |
|---|---|
| **Valid CIN** | "Valid format", Company, listing, state, year and type, labelled "Decoded from the CIN" |
| **Valid LLPIN** | "Valid format", LLP. Listing: "Not applicable to LLPs". State and year: "Not available", because an LLPIN doesn't contain them |
| **Invalid** | "Invalid format", what it appears to be, and **every** error. No decoded values |
| **Foreign number** | "Not supported", with the explanation |
| **Duplicate** | Its full result, plus "Same as line 1", so every line makes sense by itself |
| **Warning** | Still "Valid format", with the warning below. An unknown state or type says "Not known" with its code |

- Every status has a symbol and words, never only a colour.
- All messages come from `checkList()`.

## 4. Large lists

**Checking is fast.** In Node.js on this computer, 500 CINs took about 9 ms, and the slowest input I tried (25,000 one-letter lines) took about 69 ms. A phone will be slower, but I don't expect to need a background thread.

**Drawing is the real risk.** Each result needs roughly 25 page elements, so 25,000 results would need about 600,000, which could freeze a phone.

| Bottleneck | Solution |
|---|---|
| Too many elements | Draw **100 results at a time**, with "Showing 100 of 2,272" and a "Show 100 more" button |
| Errors hidden far down the list | The summary counts everything, and "Needs attention" shows only invalid entries and warnings |
| Repeated page updates | Build each group of 100 in memory, then add it in one step |
| One enormous line | Shorten it on screen only |
| Work on every key press | None. Checking happens only when the button is pressed |

Repeats need no special handling, because `checkList()` has already marked them.

## 5. File changes

| File | Change | Why |
|---|---|---|
| `public/index.html` | New | Page structure: labels, buttons and an empty results area |
| `public/styles.css` | New | All design, including the phone layout |
| `public/js/results.js` | New | Turns an entry into the words to display, and builds the summary. It never touches the page, so Node can test it. Register details join here later |
| `public/js/app.js` | New | Reads the text, calls `checkList()` and draws the results |
| `scripts/dev-server.js` | New | Browsers refuse to load JavaScript modules from a double-clicked file, so we need a small local server. It serves only `public/` |
| `tests/results.test.js` | New | Tests for `results.js` |
| `package.json` | One line | Adds `npm start`. No dependencies |
| `docs/requirements.md` | Small addition | Records "100 at a time" and "Needs attention", which are new |
| `CLAUDE.md` | Status only | At the end, after your review |

`list.js`, `identifiers.js`, `codes.js` and their tests don't change. The main call in `app.js` will be:

```js
const { error, entries } = checkList(textBox.value, currentYearInIndia());
```

## 6. Testing

- **Automated:** the 165 existing tests, plus `results.js` tests for a CIN, an LLPIN, mixed lists, each kind of invalid entry, duplicates, warnings, the filter, the summary and shortening.
- **In a real browser:** Chrome is installed here, so I can test without adding a package:
  - empty and over-long input, the example button, and keyboard use
  - pasted HTML shown as plain text
  - 500, 2,272 and 25,000 lines, with measured times
  - widths of 360, 768 and 1,280 pixels, with screenshots for you
- **By you:** a real phone after the hosting test, and someone who has never seen the page (T55).

## 7. Risks and edge cases

- **New Year:** FileSure may open the page in 2027. The year is worked out on every check, not once when the page loads.
- **Silent cutting:** a text box can have a built-in length limit, but it cuts pasted text without saying so. I won't use it.
- **Pasted code:** entries are added as plain text, so they can never run.
- **Misleading text:** some hidden characters reverse the direction of text. Each entry is isolated so it can't affect the rest of the page.
- **Many leading spaces:** a shortened line could look blank, so outer spaces are ignored on screen only.
- **"Try an example":** it asks before replacing text you have already entered.
- **iPhones:** Chrome on this computer can't show how Safari behaves, so this needs a real iPhone.

## 8. Implementation sequence

1. Add the two new display rules to `requirements.md`.
2. Write `results.js` and its tests. **Stop for your review.**
3. Write the local server, HTML, CSS and `app.js`.
4. Run the browser, large-list and screen-size checks. **Stop for your review.**
5. Update `CLAUDE.md`, then commit when you approve.

## Decisions for you

You can reply "approve all" to accept every recommendation.

1. **Name:** keep "CIN Checker"? *Recommended.* The requirements also say the page must not look like an official FileSure product.
2. **Long lists:** show 100 at a time with a button? *Recommended.* Showing everything lets the browser's own search find any line, but risks freezing.
3. **Filter:** add "Needs attention"? *Recommended.* Without it, an error on line 1,800 takes many clicks to reach.
4. **Register details:** hide name, status and "lookup limit reached" until lookups exist? *Recommended.* Showing "Not available" now would suggest that we had checked.
5. **Local server:** add `scripts/dev-server.js` and `npm start` now? *Recommended.* It is already in the approved architecture.

I've stopped here and will wait for your approval.

## User message 37 · 29 December 2026, 19:27:47 IST



<pasted_content id="54b1">
I approve the core page architecture and the five proposed decisions.

Proceed with the following amendments:

1. Before implementation, inspect the actual `checkList()` output and existing test fixtures. Do not assume object properties or invent a new data structure.
2. Implement global filtering across the entire result dataset, not just the currently rendered 100 entries.
3. Use safe DOM APIs, particularly `textContent`, for all user-provided and decoded values. Do not render pasted input as HTML.
4. Measure validation and rendering performance separately.
5. Handle unexpected JavaScript errors gracefully without exposing stack traces.
6. Clearly distinguish format validation from actual company/LLP registration verification.
7. Do not introduce unnecessary dependencies or premature optimizations.

### Authorization: First implementation stage only

You are authorized to:

- Make the approved requirements documentation addition.
- Implement `public/js/results.js`.
- Create `tests/results.test.js`.
- Run the complete test suite.

You are NOT authorized yet to:

- Implement the HTML, CSS or main application.
- Create the local server.
- Modify the existing validation engine.
- Add register lookups.
- Commit or push anything.
- Deploy anything.
- Modify the chat export.

### Stop condition

After implementing `results.js` and its tests:

1. Show every modified and created file.
2. Explain the implementation and important JavaScript concepts.
3. Show the complete test results.
4. Show the Git diff.
5. Confirm that no existing validation files were modified.
6. Confirm that nothing was committed, pushed or deployed.

Then STOP and wait for my review and approval.

Do not proceed to the next implementation stage automatically.
</pasted_content id="54b1">


### Claude · 29 December 2026, 19:27:51 IST

I'll start with the real `checkList()` output, before designing anything around it.

<details>
<summary>Tool call 224 · Bash: Print the real result for each kind of entry · 19:27:53</summary>

**command:**

```bash
git status --short; git log -1 --oneline
node --input-type=module -e '
import { checkList } from "./public/js/list.js";
import util from "node:util";
const text = ["L17110MH1973PLC019786","aaa-0565","X1711OMH19A3PLC019786","F06315","hello","U74999XX2099XYZ123456","U74999DL2020NPL123456"," l17110mh1973plc019786 ","AAA0565"].join("\n");
const r = checkList(text, 2026);
console.log("top:", Object.keys(r), "error:", r.error);
for (const e of r.entries) console.log(util.inspect(e, { depth: 5, breakLength: 150 }));
console.log("empty:", checkList("", 2026));
const shapes = new Set(r.entries.map(e => Object.keys(e).join())); console.log("different key sets:", shapes.size);'
```

**description:** `Print the real result for each kind of entry`

</details>

<details>
<summary>Tool call 225 · Grep: UX-[0-9]|T8[4-9]|T5[45] · 19:27:54</summary>

**pattern:**

```text
UX-[0-9]|T8[4-9]|T5[45] 
```

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs`

**output_mode:** `content`

</details>

<details>
<summary>Output of tool call 224 · 19:27:58</summary>

```text
?? ai-chats/claude-code/
a59c455 feat: add whole-list handling
top: [ 'error', 'entries', 'identifiersToLookUp' ] error: null
{
  line: 1,
  sameAsLine: null,
  lookup: 'needed',
  kind: 'CIN',
  original: 'L17110MH1973PLC019786',
  normalized: 'L17110MH1973PLC019786',
  valid: true,
  errors: [],
  warnings: [],
  decoded: {
    entity: 'Company',
    listing: 'Listed',
    state: { code: 'MH', name: 'Maharashtra' },
    year: { code: '1973', value: 1973 },
    type: { code: 'PLC', meaning: 'Public limited company', note: null }
  }
}
{
  line: 2,
  sameAsLine: null,
  lookup: 'needed',
  kind: 'LLPIN',
  original: 'aaa-0565',
  normalized: 'AAA-0565',
  valid: true,
  errors: [],
  warnings: [],
  decoded: { entity: 'LLP' }
}
{
  line: 3,
  sameAsLine: null,
  lookup: 'none',
  kind: 'CIN',
  original: 'X1711OMH19A3PLC019786',
  normalized: 'X1711OMH19A3PLC019786',
  valid: false,
  errors: [
    { code: 'CIN_LISTING', message: 'Position 1 must be L (listed) or U (unlisted). Found "X".' },
    {
      code: 'CIN_INDUSTRY',
      message: 'Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O?'
    },
    { code: 'CIN_YEAR', message: 'Positions 9–12 (year) must be 4 digits. Found "19A3".' }
  ],
  warnings: [],
  decoded: null
}
{
  line: 4,
  sameAsLine: null,
  lookup: 'none',
  kind: 'FOREIGN',
  original: 'F06315',
  normalized: 'F06315',
  valid: false,
  errors: [ { code: 'FOREIGN_NOT_SUPPORTED', message: 'This looks like a foreign company number, which this tool does not support.' } ],
  warnings: [],
  decoded: null
}
{
  line: 5,
  sameAsLine: null,
  lookup: 'none',
  kind: 'UNKNOWN',
  original: 'hello',
  normalized: 'HELLO',
  valid: false,
  errors: [ { code: 'NOT_RECOGNISED', message: 'This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).' } ],
  warnings: [],
  decoded: null
}
{
  line: 6,
  sameAsLine: null,
  lookup: 'needed',
  kind: 'CIN',
  original: 'U74999XX2099XYZ123456',
  normalized: 'U74999XX2099XYZ123456',
  valid: true,
  errors: [],
  warnings: [
    { code: 'UNKNOWN_STATE_CODE', message: 'State code "XX" is not in our list. It may be new, so this does not make the CIN invalid.' },
    { code: 'FUTURE_YEAR', message: 'The year 2099 is in the future. Check for a typing mistake.' },
    { code: 'UNKNOWN_TYPE_CODE', message: 'We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid.' }
  ],
  decoded: {
    entity: 'Company',
    listing: 'Unlisted',
    state: { code: 'XX', name: null },
    year: { code: '2099', value: 2099 },
    type: { code: 'XYZ', meaning: null, note: null }
  }
}
{
  line: 7,
  sameAsLine: null,
  lookup: 'needed',
  kind: 'CIN',
  original: 'U74999DL2020NPL123456',
  normalized: 'U74999DL2020NPL123456',
  valid: true,
  errors: [],
  warnings: [],
  decoded: {
    entity: 'Company',
    listing: 'Unlisted',
    state: { code: 'DL', name: 'Delhi' },
    year: { code: '2020', value: 2020 },
    type: {
      code: 'NPL',
      meaning: 'Not-for-profit (Section 8) company',
      note: 'This meaning comes from secondary sources, not from official data.'
    }
  }
}
{
  line: 8,
  sameAsLine: 1,
  lookup: 'needed',
  kind: 'CIN',
  original: ' l17110mh1973plc019786 ',
  normalized: 'L17110MH1973PLC019786',
  valid: true,
  errors: [],
  warnings: [],
  decoded: {
    entity: 'Company',
    listing: 'Listed',
    state: { code: 'MH', name: 'Maharashtra' },
    year: { code: '1973', value: 1973 },
    type: { code: 'PLC', meaning: 'Public limited company', note: null }
  }
}
{
  line: 9,
  sameAsLine: null,
  lookup: 'none',
  kind: 'LLPIN',
  original: 'AAA0565',
  normalized: 'AAA0565',
  valid: false,
  errors: [ { code: 'LLPIN_HYPHEN', message: 'The hyphen is missing. Did you mean AAA-0565?' } ],
  warnings: [],
  decoded: null
}
empty: {
  error: {
    code: 'EMPTY_INPUT',
    message: 'Enter at least one CIN or LLPIN, one per line.'
  },
  entries: [],
  identifiersToLookUp: []
}
different key sets: 1
```

</details>

<details>
<summary>Output of tool call 225 · 19:27:58</summary>

```text
docs\requirements.md:433:**UX-1 (MUST) [D]** Messages use plain language, say what is wrong and where, and never show technical details such as status codes. Wording may be polished, but not its meaning.
docs\requirements.md:469:**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0?" or "…1?"
docs\requirements.md:492:- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
docs\requirements.md:493:- **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
docs\requirements.md:494:- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
docs\requirements.md:603:| T84 | `null`, `undefined`, a number, a list and an object as the whole input, **always with a valid `currentYear`**. The year is checked first, so a bad year would throw a `TypeError` before the input is looked at | `NOT_TEXT`, without crashing. Nothing is converted to text |
docs\requirements.md:604:| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
docs\requirements.md:605:| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
docs\requirements.md:683:| T54 | Turn the lookup off completely and check T23 | Every assignment detail is still shown. Name and status "Not available" |
docs\requirements.md:684:| T55 | Ask someone who has never seen the page to check a CIN | They succeed without help |
docs\requirements.md:783:| 25 | UX-1 | Plain messages without technical details |  |
docs\requirements.md:784:| 26 | UX-2 | Suggest 0 or 1 when `O` or `I` appears in a number |  |
docs\requirements.md:785:| 27 | UX-3 | Keep the user's text after submitting |  |
docs\requirements.md:786:| 28 | UX-4 | Prevent sending the same submission twice at once |  |
docs\requirements.md:787:| 29 | UX-5 | Don't rely on colour alone, and support the keyboard |  |
docs\requirements.md:852:| "as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners" | DES-2 | T55 |
docs\requirements.md:853:| "clear and pleasant … the first time, with no instructions" | DES-1 | T55 |
docs\requirements.md:854:| "Layout, typography, spacing and colour" | DES-2 | T45, T55 |
docs\requirements.md:856:| "when the input is empty, wrong, or very long" | IN-2, IN-10 to IN-13, IN-16, DES-3, section 3.1 | T1, T6, T8, T10–T22, T57, T82–T86 |
```

</details>

**Progress note · 19:28:35**

Every entry has the same 10 properties, and `decoded` is null for invalid entries. I'm writing small functions that read the existing entries directly, starting with the approved documentation addition.



<details>
<summary>Tool call 226 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:28:36</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.

```

**new_string:**

```text
- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.

```

</details>

<details>
<summary>Tool call 227 · Edit: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 19:28:39</summary>

**replace_all:** `false`

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**old_string:**

```text
| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |

```

**new_string:**

```text
| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |

**Long result lists (UX-6 and UX-7):**

| # | Test | Expected result |
|---|---|---|
| T87 | 250 entries | Shown as 100, then 100, then 50, in order, with none missing or repeated. The summary counts all 250 |
| T88 | 2,000 entries where only the last one is invalid | "Needs attention" shows that entry straight away |

```

</details>

<details>
<summary>Tool call 228 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js · 19:28:52</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js`

**content:**

```text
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
<summary>Tool call 229 · Write: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\results.test.js · 19:29:17</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\results.test.js`

**content:**

```text
// Run with: npm test
// Numbers such as T87 refer to docs/requirements.md, section 14.
// Every entry here comes from the real checkList(), so these tests fail if its result changes.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkList } from "../public/js/list.js";
import {
  filterEntries,
  getDetails,
  getNextEntries,
  getShownText,
  getStatus,
  needsAttention,
  summarize,
} from "../public/js/results.js";

const YEAR = 2026;
const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const INVALID = "L17110MH1973PLC01978"; // 20 characters
const FOREIGN = "F06315";
const WARNED = "U74999XX2099XYZ123456"; // unknown state, future year, unknown type

const check = (...lines) => checkList(lines.join("\n"), YEAR).entries;
const checkOne = (line) => check(line)[0];

const cin = (number) => `U74999DL2020PTC${String(number).padStart(6, "0")}`;
const cins = (count) => Array.from({ length: count }, (_, index) => cin(index + 1));

// Shows details as "label: value", which is easier to read in a test.
const detailsOf = (line) => getDetails(checkOne(line)).map(({ label, value }) => `${label}: ${value}`);
const detailOf = (line, label) => getDetails(checkOne(line)).find((detail) => detail.label === label);

describe("getStatus", () => {
  const cases = [
    ["a valid CIN", CIN, "valid", "Valid format"],
    ["a valid LLPIN", LLPIN, "valid", "Valid format"],
    ["a valid CIN with warnings", WARNED, "valid", "Valid format"],
    ["an invalid CIN", INVALID, "invalid", "Invalid format"],
    ["an invalid LLPIN", "AAA0565", "invalid", "Invalid format"],
    ["unrecognised text", "hello", "invalid", "Invalid format"],
    ["T65: a foreign number", FOREIGN, "unsupported", "Not supported"],
  ];
  for (const [name, line, status, label] of cases) {
    test(name, () => assert.deepEqual(getStatus(checkOne(line)), { name: status, label }));
  }
});

describe("getDetails: valid entries", () => {
  test("a CIN shows every decoded detail, with its source", () => {
    const source = "Decoded from CIN";
    assert.deepEqual(getDetails(checkOne(CIN)), [
      { label: "Company or LLP", value: "Company", source: null, note: null },
      { label: "Listing", value: "Listed", source, note: null },
      { label: "State", value: "Maharashtra", source, note: null },
      { label: "Year of incorporation", value: "1973", source, note: null },
      { label: "Company type", value: "Public limited company", source, note: null },
    ]);
  });

  test("an LLPIN never seems to contain a state, year or listing", () => {
    const note = "An LLPIN does not contain this.";
    assert.deepEqual(getDetails(checkOne(LLPIN)), [
      { label: "Company or LLP", value: "LLP", source: null, note: null },
      { label: "Listing", value: "Not applicable to LLPs", source: null, note: null },
      { label: "State", value: "Not available", source: null, note },
      { label: "Year of incorporation", value: "Not available", source: null, note },
      { label: "Company type", value: "LLP", source: null, note: null },
    ]);
  });

  test("T14 to T16: unknown codes are shown, not guessed, and a future year is kept", () => {
    assert.deepEqual(detailsOf(WARNED), [
      "Company or LLP: Company",
      "Listing: Unlisted",
      "State: Not known (code XX)",
      "Year of incorporation: 2099",
      "Company type: Not known (code XYZ)",
    ]);
  });

  test("T61: the note about NPL is always included", () => {
    const { value, note } = detailOf("U74999DL2020NPL123456", "Company type");
    assert.equal(value, "Not-for-profit (Section 8) company");
    assert.equal(note, "This meaning comes from secondary sources, not from official data.");
  });

  test("year 0000 is shown in full", () => {
    assert.equal(detailOf("U74999DL0000PTC123456", "Year of incorporation").value, "0000");
  });
});

describe("getDetails: entries that are not valid show only what they appear to be", () => {
  const cases = [
    ["a CIN", INVALID, "Entered as a CIN (company)"],
    ["an LLPIN", "AAA0565", "Entered as an LLPIN (LLP)"],
    ["a foreign number", FOREIGN, "Foreign company number"],
    ["unrecognised text", "hello", "Not recognised"],
    ["several identifiers", `${CIN}, ${LLPIN}`, "Not recognised"],
    ["a very long line", "x".repeat(5000), "Not recognised"],
  ];
  for (const [name, line, value] of cases) {
    test(name, () => assert.deepEqual(detailsOf(line), [`Company or LLP: ${value}`]));
  }
});

describe("getShownText", () => {
  const shown = (line) => getShownText(checkOne(line));

  test("T3: keeps the user's own lowercase letters, without the outer spaces", () => {
    assert.equal(shown(`  ${CIN.toLowerCase()}\t`), CIN.toLowerCase());
  });

  test("keeps spaces inside the entry", () => {
    assert.equal(shown(" AAA  0565 "), "AAA  0565");
  });

  test("T9: HTML stays exactly as typed", () => {
    assert.equal(shown("<b>test</b>"), "<b>test</b>");
  });

  test("T8: shows 100 characters in full, and shortens 101", () => {
    assert.equal(shown("x".repeat(100)), "x".repeat(100));
    assert.equal(shown("x".repeat(101)), `${"x".repeat(100)}…`);
  });

  test("T8: shortening does not change the entry", () => {
    const entry = checkOne("x".repeat(5000));
    getShownText(entry);
    assert.equal(entry.original, "x".repeat(5000));
  });

  test("never cuts an emoji in half", () => {
    assert.equal(shown("😀".repeat(101)), `${"😀".repeat(100)}…`);
  });

  test("an identifier after many blank characters is still visible", () => {
    for (const blank of [" ", "\t", "\u00A0", "\u200B", "\uFEFF"]) {
      assert.equal(shown(blank.repeat(500) + LLPIN), LLPIN);
    }
  });
});

describe("the \"Needs attention\" filter", () => {
  test("includes entries that are not valid or have a warning, but not ordinary repeats", () => {
    const entries = check(CIN, CIN, LLPIN, INVALID, FOREIGN, "hello", WARNED);
    assert.deepEqual(entries.map(needsAttention), [false, false, false, true, true, true, true]);
    assert.deepEqual(filterEntries(entries, true).map((entry) => entry.line), [4, 5, 6, 7]);
  });

  test("turned off, it gives every entry", () => {
    const entries = check(CIN, INVALID);
    assert.deepEqual(filterEntries(entries, false), entries);
  });

  test("gives an empty list when nothing needs attention", () => {
    assert.deepEqual(filterEntries(check(CIN, LLPIN), true), []);
  });

  test("T88: finds a problem on the last of 2,000 lines", () => {
    const entries = check(...cins(1999), INVALID);
    const firstShown = getNextEntries(filterEntries(entries, true), 0);
    assert.deepEqual(firstShown.map((entry) => entry.line), [2000]);
  });
});

describe("T87: showing 100 results at a time", () => {
  test("250 entries come as 100, 100 and 50, with none missing or repeated", () => {
    const entries = check(...cins(250));
    const steps = [0, 100, 200].map((alreadyShown) => getNextEntries(entries, alreadyShown));
    assert.deepEqual(steps.map((step) => step.length), [100, 100, 50]);
    assert.deepEqual(steps.flat(), entries);
  });

  test("gives nothing more after the last entry", () => {
    assert.equal(getNextEntries(check(...cins(100)), 0).length, 100);
    assert.deepEqual(getNextEntries(check(...cins(100)), 100), []);
  });
});

describe("summarize", () => {
  const cases = [
    ["one entry", [CIN], "1 entry: 1 with a valid format."],
    ["only invalid entries", ["hello", INVALID], "2 entries: 2 with an invalid format."],
    ["one repeat", [CIN, INVALID, CIN], "3 entries: 2 with a valid format, 1 with an invalid format. 1 repeat."],
    ["several repeats", [CIN, CIN, CIN], "3 entries: 3 with a valid format. 2 repeats."],
    [
      "everything at once",
      [CIN, LLPIN, INVALID, FOREIGN, WARNED, INVALID],
      "6 entries: 3 with a valid format, 2 with an invalid format, 1 not supported. 1 repeat. 1 with a warning.",
    ],
  ];
  for (const [name, lines, summary] of cases) {
    test(name, () => assert.equal(summarize(check(...lines)), summary));
  }

  test("T87: counts every entry, not only the first 100", () => {
    assert.equal(summarize(check(...cins(250))), "250 entries: 250 with a valid format.");
    assert.match(summarize(check(...cins(2000))), /^2,000 entries: 2,000 with a valid format\.$/);
  });
});

describe("rules for every kind of entry", () => {
  const lines = [CIN, ` ${LLPIN.toLowerCase()}`, INVALID, "AAA0565", FOREIGN, "hello", WARNED, CIN, "x".repeat(5000)];

  test("nothing claims that a company or LLP is registered or exists", () => {
    const entries = check(...lines);
    const words = JSON.stringify([entries.map(getStatus), entries.map(getDetails), summarize(entries)]);
    assert.doesNotMatch(words, /regist|exist|verif|active|genuine|\blive\b/i);
  });

  test("every detail is ready to show as text", () => {
    for (const detail of check(...lines).flatMap(getDetails)) {
      assert.deepEqual(Object.keys(detail), ["label", "value", "source", "note"]);
      assert.equal(typeof detail.value, "string");
      assert.notEqual(detail.value, "");
    }
  });

  test("the entries from checkList() are never changed", () => {
    const entries = check(...lines);
    const before = structuredClone(entries);
    entries.forEach((entry) => [getStatus(entry), getDetails(entry), getShownText(entry), needsAttention(entry)]);
    filterEntries(entries, true);
    getNextEntries(entries, 0);
    summarize(entries);
    assert.deepEqual(entries, before);
  });
});

```

</details>

<details>
<summary>Tool call 230 · Bash: Run the full suite, then each file · 19:29:18</summary>

**command:**

```bash
npm test 2>&1 | grep -E "✖|^ℹ|Error|expected|actual" | head -40; for f in tests/*.test.js; do echo "-- $f"; node --test $f 2>&1 | grep -E "^ℹ (tests|pass|fail)"; done
```

**description:** `Run the full suite, then each file`

</details>

<details>
<summary>Output of tool call 226 · 19:29:47</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.
```

</details>

<details>
<summary>Output of tool call 227 · 19:29:56</summary>

```text
The file c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md has been updated successfully.

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	# CIN Checker: MVP requirements
2	
3	| | |
...
606	| T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
607	| T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
608	
[your edit]
616	### 14.2 Validation without the API
617	
618	| # | Input | Expected result |
```

</details>

<details>
<summary>Output of tool call 228 · 19:29:58</summary>

```text
File created successfully at: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\results.js (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 229 · 19:30:01</summary>

```text
File created successfully at: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\tests\results.test.js (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Output of tool call 230 · 19:30:07</summary>

```text
ℹ tests 205
ℹ suites 31
ℹ pass 205
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 373.72
-- tests/identifiers.test.js
ℹ tests 97
ℹ pass 97
ℹ fail 0
-- tests/list.test.js
ℹ tests 68
ℹ pass 68
ℹ fail 0
-- tests/results.test.js
ℹ tests 40
ℹ pass 40
ℹ fail 0
```

</details>

### Claude · 29 December 2026, 19:30:10 IST

All 205 tests pass. As before, I'll check that the new tests catch deliberate mistakes, using a temporary copy outside the project, and time the display preparation separately from validation.

<details>
<summary>Tool call 231 · Bash: Try deliberate mistakes in a temporary copy, time the code, and check Git state · 19:30:25</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"
rm -rf "$S/mut2"; mkdir -p "$S/mut2/tests"; cp -r public package.json "$S/mut2/"; cp tests/results.test.js "$S/mut2/tests/"
cat > "$S/mutate2.mjs" <<'EOF'
import fs from "node:fs"; import { spawnSync } from "node:child_process";
const dir = process.argv[2], f = dir + "/public/js/results.js", src = fs.readFileSync(f, "utf8");
const M = [
 ["step 99", "RESULTS_PER_STEP = 100", "RESULTS_PER_STEP = 99"],
 ["shorten at 99", "MAX_SHOWN_CHARACTERS = 100", "MAX_SHOWN_CHARACTERS = 99"],
 ["shorten at 101", "MAX_SHOWN_CHARACTERS = 100", "MAX_SHOWN_CHARACTERS = 101"],
 ["label Valid only", 'label: "Valid format"', 'label: "Valid"'],
 ["claims registration", 'label: "Valid format"', 'label: "Registered"'],
 ["foreign is invalid", 'entry.kind === "FOREIGN"', "false"],
 ["kinds swapped", '"Entered as an LLPIN (LLP)"', '"Entered as a CIN (company)"'],
 ["LLP state guessed", 'detail("State", "Not available", null, note)', 'detail("State", "Delhi", null, note)'],
 ["LLP note lost", 'detail("Year of incorporation", "Not available", null, note)', 'detail("Year of incorporation", "Not available")'],
 ["unknown state is null", "state.name ?? notKnown(state.code)", "state.name"],
 ["unknown type is null", "type.meaning ?? notKnown(type.code)", "type.meaning"],
 ["year loses zeros", "year.code, DECODED", "String(year.value), DECODED"],
 ["NPL note lost", ", DECODED, type.note", ", DECODED"],
 ["source lost", 'detail("Listing", listing, DECODED)', 'detail("Listing", listing)'],
 ["shows normalized", "original.slice(start, start + normalized.length)", "normalized"],
 ["outer blanks kept", "original.slice(start, start + normalized.length)", "original"],
 ["trim instead", "original.slice(start, start + normalized.length)", "original.trim()"],
 ["emoji cut", "[...text]", 'text.split("")'],
 ["no ellipsis", '.join("")}…`', '.join("")}`'],
 ["warnings ignored", "!entry.valid || entry.warnings.length > 0;", "!entry.valid;"],
 ["repeats need attention", "entry.warnings.length > 0;", "entry.warnings.length > 0 || entry.sameAsLine !== null;"],
 ["filter only first 100", "entries.filter(needsAttention) :", "entries.slice(0, 100).filter(needsAttention) :"],
 ["filter always on", "onlyNeedsAttention ? entries", "true ? entries"],
 ["next starts one late", "slice(alreadyShown, ", "slice(alreadyShown + 1, "],
 ["always the first group", "slice(alreadyShown, alreadyShown + RESULTS_PER_STEP)", "slice(0, RESULTS_PER_STEP)"],
 ["summary only first 100", "(matches) => entries.filter", "(matches) => entries.slice(0, 100).filter"],
 ["entry plural", "entries.length === 1 ?", "false ?"],
 ["repeat plural", "repeats === 1 ?", "false ?"],
 ["warnings not counted", "if (warned > 0)", "if (false)"],
 ["no thousands comma", 'number.toLocaleString("en-US")', "String(number)"],
 ["entry changed", "const text = original.slice", "arguments[0].original = original.trim(); const text = original.slice"],
];
let missed = 0;
for (const [name, a, b] of M) {
  if (src.split(a).length !== 2) { console.log("BAD PATTERN", name); missed++; continue; }
  fs.writeFileSync(f, src.replace(a, () => b));
  const ok = spawnSync("node", ["--test", "tests/results.test.js"], { cwd: dir }).status !== 0;
  if (!ok) { missed++; console.log("MISSED", name); }
}
fs.writeFileSync(f, src); console.log("mistakes", M.length, "not caught", missed);
EOF
node "$S/mutate2.mjs" "$S/mut2"
echo "== timing (Node, no page)"
node --input-type=module -e '
import { checkList } from "./public/js/list.js"; import * as R from "./public/js/results.js";
const c=n=>"U74999DL2020PTC"+String(n).padStart(6,"0"), L=n=>Array.from({length:n},(_,i)=>c(i)).join("\n");
for (const [name,t] of [["500 CINs",L(500)],["2,272 CINs",L(2272)],["25,000 one-letter lines",Array(25000).fill("x").join("\n")],["one 50,000-character line","x".repeat(50000)]]) {
 let s=performance.now(); const {entries}=checkList(t,2026); const v=performance.now()-s;
 s=performance.now(); R.summarize(entries); const m=R.filterEntries(entries,true); for (const e of R.getNextEntries(entries,0)) { R.getStatus(e); R.getDetails(e); R.getShownText(e); } const p=performance.now()-s;
 console.log(name.padEnd(28),"validation",v.toFixed(1),"ms | summary, filter and first 100",p.toFixed(1),"ms"); }'
echo "== git"; git status --short; git diff --stat 2>/dev/null; git diff --check 2>/dev/null; echo "check $?"
for f in public/js/results.js tests/results.test.js; do echo "$f whitespace problems: $(git diff --no-index --check /dev/null $f 2>/dev/null | wc -l)"; done
git diff --quiet HEAD -- public tests package.json CLAUDE.md docs/architecture.md docs/research.md && echo "all other tracked files unchanged"
echo "staged [$(git diff --cached --name-only)] remotes [$(git remote)]"; git log -1 --oneline
sha256sum ai-chats/claude-code/cin-checker-full-chat.md; wc -l public/js/results.js tests/results.test.js
echo "== docs diff"; git diff 2>/dev/null
```

**description:** `Try deliberate mistakes in a temporary copy, time the code, and check Git state`

**timeout:** `240000`

</details>

<details>
<summary>Output of tool call 231 · 19:30:41</summary>

```text
mistakes 31 not caught 0
== timing (Node, no page)
500 CINs                     validation 8.7 ms | summary, filter and first 100 20.7 ms
2,272 CINs                   validation 19.9 ms | summary, filter and first 100 1.0 ms
25,000 one-letter lines      validation 64.7 ms | summary, filter and first 100 6.1 ms
one 50,000-character line    validation 9.6 ms | summary, filter and first 100 0.4 ms
== git
 M docs/requirements.md
?? ai-chats/claude-code/
?? public/js/results.js
?? tests/results.test.js
 docs/requirements.md | 9 +++++++++
 1 file changed, 9 insertions(+)
check 0
public/js/results.js whitespace problems: 0
tests/results.test.js whitespace problems: 0
all other tracked files unchanged
staged [] remotes []
a59c455 feat: add whole-list handling
04e478f462a0cf8356d42a7935a5e267cca95457053784a2e30b8a53ea583e41 *ai-chats/claude-code/cin-checker-full-chat.md
  114 public/js/results.js
  230 tests/results.test.js
  344 total
== docs diff
diff --git a/docs/requirements.md b/docs/requirements.md
index 3facd83..aaf6b48 100644
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -492,6 +492,8 @@ The values shown in quotes, and the suggested corrections, always come from the
 - **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
 - **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
 - **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
+- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
+- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
 
 ### Design and first use
 
@@ -604,6 +606,13 @@ The values shown in quotes, and the suggested corrections, always come from the
 | T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
 | T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
 
+**Long result lists (UX-6 and UX-7):**
+
+| # | Test | Expected result |
+|---|---|---|
+| T87 | 250 entries | Shown as 100, then 100, then 50, in order, with none missing or repeated. The summary counts all 250 |
+| T88 | 2,000 entries where only the last one is invalid | "Needs attention" shows that entry straight away |
+
 ### 14.2 Validation without the API
 
 | # | Input | Expected result |
```

</details>

### Claude · 29 December 2026, 19:31:02 IST

Stage 1 is finished: `results.js` and its 40 tests are written, and all 205 tests pass. Nothing was committed, pushed or deployed, and no validation file changed.

## 1. Files

| File | Change |
|---|---|
| [docs/requirements.md](docs/requirements.md) | 9 lines added: UX-6, UX-7 and tests T87, T88 |
| [public/js/results.js](public/js/results.js) | Created, 114 lines |
| [tests/results.test.js](tests/results.test.js) | Created, 230 lines |

## 2. How `results.js` works

I first printed the real `checkList()` output for nine different entries. Every entry has the same 10 properties, so `results.js` reads those directly and adds no copy of the data.

| Function | What it gives the page |
|---|---|
| `getStatus(entry)` | "Valid format", "Invalid format" or "Not supported" |
| `getDetails(entry)` | The details to show, each with its label, value, source and note |
| `getShownText(entry)` | The entry as typed, without blank ends, shortened after 100 characters |
| `needsAttention(entry)` | Whether it is not valid or has a warning |
| `filterEntries(entries, onlyNeedsAttention)` | The matching entries from the **whole** list |
| `getNextEntries(entries, alreadyShown)` | The next 100 to add |
| `summarize(entries)` | "3 entries: 2 with a valid format, 1 with an invalid format. 1 repeat." |

### JavaScript concepts

- **`??`** means "use the right side if the left is `null` or `undefined`". An unknown state has `name: null`, so this shows "Not known (code XX)":
  ```js
  state.name ?? notKnown(state.code)
  ```
- **Destructuring** takes properties out of an object by name. `getDetails({ kind, valid, decoded })` receives an entry and uses only those three.
- **Default parameters:** in `detail(label, value, source = null, note = null)`, anything left out becomes `null`.
- **`filter` then `slice`:** `filter` returns a new list of the matching items, and `slice(100, 200)` returns items 101 to 200. **The order matters.** Slicing first would search only the first 100, which is the mistake you warned about.
- **`[...text]`** splits text by character, so shortening never cuts an emoji in half.

## 3. Your amendments

| # | Status |
|---|---|
| 1. Use the real output | Done. Every entry in the tests comes from the real `checkList()` |
| 2. Filter everything | Done. T88 finds the one invalid entry on line 2,000 |
| 3. `textContent` | `results.js` returns only plain text. The page will use `textContent` in the next stage |
| 4. Separate timing | Validation and display preparation are timed separately below. Drawing needs the page |
| 5. Unexpected errors | Next stage, in `app.js` |
| 6. Format, not registration | Labels say "Valid **format**". A test fails if any label, detail or summary suggests registration. The explanatory sentence comes with the page |
| 7. Keep it simple | No dependencies, caching or background threads |

## 4. Test results

| | Tests | Passed | Failed |
|---|---|---|---|
| `identifiers.test.js` | 97 | 97 | 0 |
| `list.test.js` | 68 | 68 | 0 |
| `results.test.js` (new) | 40 | 40 | 0 |
| **Total** | **205** | **205** | **0** |

I also made 31 deliberate mistakes in a temporary copy, and the new tests caught all of them.

**Timing in Node.js on this computer, one run each:**

| Input | Validation | Summary, filter and first 100 |
|---|---|---|
| 500 CINs | 8.7 ms | 20.7 ms |
| 2,272 CINs | 19.9 ms | 1.0 ms |
| 25,000 short lines | 64.7 ms | 6.1 ms |

The 20.7 ms is probably one-time start-up work, because that list ran first and the longer lists were faster. I haven't confirmed that.

## 5. Git

`git diff` shows only the documentation, because the two new files are untracked:

```diff
diff --git a/docs/requirements.md b/docs/requirements.md
index 3facd83..aaf6b48 100644
--- a/docs/requirements.md
+++ b/docs/requirements.md
@@ -492,6 +492,8 @@ The values shown in quotes, and the suggested corrections, always come from the
 - **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
 - **UX-4 (MUST) [D]** Prevent the same submission from being sent twice while it is running.
 - **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
+- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
+- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
 
 ### Design and first use
 
@@ -604,6 +606,13 @@ The values shown in quotes, and the suggested corrections, always come from the
 | T85 | `currentYear` missing or not a whole number, with non-empty input **and** with empty input | Throws a `TypeError` both times |
 | T86 | Every whole-list error | `entries` and `identifiersToLookUp` are both empty lists |
 
+**Long result lists (UX-6 and UX-7):**
+
+| # | Test | Expected result |
+|---|---|---|
+| T87 | 250 entries | Shown as 100, then 100, then 50, in order, with none missing or repeated. The summary counts all 250 |
+| T88 | 2,000 entries where only the last one is invalid | "Needs attention" shows that entry straight away |
+
 ### 14.2 Validation without the API
 
 | # | Input | Expected result |
```

`git status --short`:

```
 M docs/requirements.md
?? ai-chats/claude-code/
?? public/js/results.js
?? tests/results.test.js
```

## 6. Confirmations

- **Validation files:** `identifiers.js`, `list.js`, `codes.js` and their tests are identical to commit `a59c455`.
- **Git:** nothing is staged. The latest commit is still `a59c455`, and there is no remote.
- **Chat export:** unchanged.

## Please check these wordings

- **Summary:** I wrote "2 with a valid format", not the plan's shorter "2 valid", to follow your amendment 6.
- **LLP state and year:** they say "Not available", with a short note I added: "An LLPIN does not contain this."

## Question to check your understanding

Why does "Needs attention" call `filterEntries()` before `getNextEntries()`, and what would the user miss if we swapped them?

I've stopped here. With your approval, the next stage is the local server, HTML, CSS and `app.js`.
