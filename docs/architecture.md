# CIN Checker: architecture

| | |
|---|---|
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

| Option | Why not |
|---|---|
| React or Next.js | Adds concepts and a build step that one page doesn't need |
| Express (a Node.js server framework) | Useful for many routes. We have one |
| TypeScript | Catches some mistakes, but adds a build step and more to learn before the deadline |
| A database | Nothing needs to be stored. Caching is deferred |
| Calling data.gov.in from the browser | Would expose the API key to every visitor |

## 3. Files

```
cin_checker/
├── public/                 Sent to the browser
│   ├── index.html          Page structure
│   ├── styles.css          Design
│   └── js/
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

`checkCin()` in `identifiers.js` checks the length, the characters and, if the length is right, each section. If anything is wrong, the page says what, and decodes nothing. Otherwise it reads each detail from its position:

| Positions | Line 1 | What the page does |
|---|---|---|
| 1 | `L` | Shows "Listed". `U` means "Unlisted" |
| 2–6 | `17110` | Checks that the industry code is 5 digits. It is not decoded |
| 7–8 | `MH` | Finds the state in `codes.js`: Maharashtra |
| 9–12 | `1973` | Shows it as the year of incorporation |
| 13–15 | `PLC` | Finds the company type in `codes.js`: Public limited company |
| 16–21 | `019786` | Checks that the registration number is 6 digits. It is not decoded |

- **Unknown codes:** the page says "Not known" and gives a warning. It never guesses. The CIN stays valid, because MCA's official definition does not list the allowed codes ([research.md](research.md), section 10.2).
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

With the lookup, the application has two parts: the web page, and **one small backend function** that looks up valid identifiers in the government register.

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

```json
{ "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
```

The reply has one outcome for each identifier:

| Outcome | Meaning |
|---|---|
| `found` | A matching record, with name, status, listing, class, state and registration date |
| `not_found` | The register answered with no record |
| `rate_limited` | The register refused because of too many requests, or this lookup was skipped after that happened |
| `unavailable` | The lookup failed for another reason, or ran out of time |
| `not_checked` | Past the limit of 25 |

Our page sends at most 25, so it never causes `not_checked`. That outcome is for requests that skip our page. Entries that `list.js` marks `limit_reached` are never sent, and the page shows both cases as "Register not checked".

**One request per submission, not one per identifier.** This lets the backend enforce every limit in one place. The cost is that register details appear together at the end, not one by one. That is acceptable because validation results are already on screen.

### What can go wrong with a lookup

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
| The API key is missing or wrong | "Unavailable" for visitors, and a clear log message without the key | `register.js` |
| A different company's record is returned | Discarded | `register.js` |
| Our backend is down | The page keeps its decoded results and shows "unavailable" | `app.js` |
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

**Production:** Vercel publishes the `main` branch at https://cin-checker-inky.vercel.app. It serves the files in `public/` as they are, with no build step, no backend and no API key.

The comparison below also covers backend code and servers in India, because the lookup would need both. Checked in each provider's own documentation on 29 December 2026:

| Host | Free backend code? | Runs in India? | Verdict |
|---|---|---|---|
| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |

**Things to watch on Vercel:**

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
| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done. The lookup part ran on a private address, not in Production |
| 4 | Full register integration | Tests T23–T38 pass | Built on `hosting-test`, but not released (section 5) |
| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | The core page is the final version. The lookup tests do not apply to it |

**If step 3 fails,** try Cloudflare Workers. If that fails too, the page stays online with offline features and explains the limitation.

**The developer needs to provide:** a Vercel account and a public GitHub repository. Only the lookup also needs the API key, entered directly in Vercel's settings.

## 9. Testing

| Kind | How |
|---|---|
| Validation rules | Automated, using the examples in the requirements |
| API failures (only for the lookup) | Automated, using **fake** API responses, so tests don't use the shared limit |
| Real lookups (only for the lookup) | A few, run by hand |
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
