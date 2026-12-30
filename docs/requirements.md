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
- It blocked us after about 90 lookups in one test. With one retry each, 25 identifiers need at most 50 requests, which stays below that observation [R 11.9]. A quick burst was refused much sooner, so requests are also spread out (API-10).
- With quick answers, 25 lookups take about 12.5 seconds (section 6).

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
| API-10 | MUST | Start the requests of one submission at least **500 ms** apart, so about 2 each second. This includes retries. The number must be easy to change | [D] |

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

**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**.

**Why API-10 is needed:** a limit of 3 at once does not prevent a burst. When answers are quick, about 8 requests start each second, and the API refused one such burst (section 12). The number of 500 ms is our judgement, because no limit is documented. It applies to one submission, which is one run of the backend. It is **not** a limit for all visitors together: each run spaces out only its own requests, even when several run at the same time.

**How long 25 identifiers take:** about **12.5 seconds** for the first attempts if answers are quick, because the last request starts 12 seconds after the first. Retries and slow answers add to that. The 30 seconds of API-7 remain the actual limit, so some results may be "Register unavailable" if requests take too long.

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
|---|---|---|---|
| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
| REL-2 | MUST | The user sees validation results without waiting for lookups to finish | [R 11.13] |
| REL-3 | SHOULD | **Target, not a guarantee:** validate 500 identifiers within 1 second. This covers local validation only and is measured separately from lookups. Report it as a benchmark, never as a pass-or-fail unit test, because computers differ in speed | [D] |
| REL-4 | MUST | One failed lookup does not affect other results | [D] |
| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
| REL-6 | Deferred | Reusing recent answers (caching) waits until the core application works | [D] |
| REL-7 | MUST | A working lookup is the goal. Test it from the host early, and try another suitable free host if it fails | [D] |
| REL-8 | MUST | If the API still cannot be reached, keep the offline CIN features working and tell users clearly that register details are unavailable | [D] |

**No promise of capacity.** The API has blocked us twice: after about 90 lookups over several minutes [R 11.9], and on 30 December 2026, when 25 lookups were sent without spacing and only 10 were answered. These are observations, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, and API-10 spaces out only one submission, so several people using the application together could still cause a block.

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
| T96 | 25 identifiers with quick answers, with slower ones, and with a retry for each (API-10) | Requests, including retries, start 500 ms apart, neither sooner nor later. With quick answers, all 25 take about 12.5 seconds. Even with a retry for each, everything finishes within 30 seconds |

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
| API-10 | At most 3 lookups at once, but nothing about how quickly they follow each other | Requests also start at least 500 ms apart within one submission |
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
