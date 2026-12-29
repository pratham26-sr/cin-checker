# CIN Checker: architecture

| | |
|---|---|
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

## 6. What can go wrong

| Problem | What happens | Where |
|---|---|---|
| One lookup hangs | Stopped after 8 seconds, retried once after 1 second | `register.js` |
| Many lookups hang | Everything stops at 30 seconds. The rest are "unavailable" | `register.js` |
| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
| The API key is missing or wrong | "Unavailable" for visitors, and a clear log message without the key | `register.js` |
| A different company's record is returned | Discarded | `register.js` |
| Our backend is down | The page keeps its decoded results and shows "unavailable" | `app.js` |
| Someone skips our page | Validated again. Never more than 25 lookups per request | `lookup.js` |
| Someone pastes code | Shown as plain text, never run | `app.js` |

**Accepted risk:** someone could send many requests on purpose and use up the shared API limit. Preventing this properly needs storage, which is too much for the MVP. The core page would still work.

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
