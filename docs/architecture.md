# CIN Checker: architecture

| | |
|---|---|
| Status | **Approved.** 29 December 2026. Updated on 30 December 2026 to match the register lookup as built |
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
6. **Look up.** The backend adds the secret key and asks data.gov.in about each one. The second request starts half a second after the first (API-10).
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
- **After 60 seconds** the request is closed, and the next try sends a new one. Vercel has normally stopped the backend by then, so the same lookup does not run twice at once. The exceptions are below.

### What this does not cover

- Another tab, a reloaded page and another visitor each have their own memory.
- After a lost connection, the page cannot know whether the backend is still working, so trying again may ask about a number twice.
- **After a lost connection, the browser may also send the request again by itself,** without telling the page. Chrome does this if that connection had been used before and no reply has begun. It can do it more than once [H14].
  - **What we saw:** on 30 December 2026 we cut a connection 2 seconds into a lookup. Chrome sent the same request again at once, while our backend was still working on the first one. This was a local test on one computer. We have not tested it on Vercel or in other browsers.
  - **What it can cost:** our backend remembers nothing between requests, so it looks up the same numbers again. Each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share. A repeat also starts later, so it may still be running after the 60 seconds above.
- A request that needs more than 20 seconds just to reach the backend could still be running after 60.
- The limits of 25 numbers, 3 at a time and half a second between requests apply to each check. Different lists checked quickly one after another run side by side.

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
| `unavailable` | The lookup failed, so we don't know. Or the record is too large, so we refuse it | `rate_limited`, `record_too_large` or `error` | `null` |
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

The page explains two reasons to the visitor: `rate_limited`, because waiting helps, and `record_too_large`, because it does not. Any other reason, such as `timeout` or `http_403`, becomes `error`. The log has the exact reason as a count, without the identifier or the key.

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
| 25 valid CINs, when a pretend register answers with texts of 10,000 characters | About 1,000,000 bytes | 2,638 bytes |

The reply has three limits of its own:

- **5,000 bytes for all explanations together.** That explains 25 ordinary mistakes in full. After that, a mistake has only its `code`, such as `CIN_STATE`, and no `message`.
- **100 characters of an entry that is not valid.** The rest becomes "…". Its `position` still says which entry it was.
- **600 bytes for one record.** Reliance's takes 153. A larger one is refused whole: it is never cut, and no part of it is shown.

**With these, a reply never has more than 30,000 bytes.** The most that the limits allow is 25 valid CINs with the largest records, and 25 entries with all 7 mistakes:

| Part of the reply | Bytes, at most |
|---|---|
| The beginning, the end and 49 commas between the 50 results | 63 |
| 25 results with a record: 600 for the record and 57 around it | 16,425 |
| 25 results that are not valid: 155 for all 7 codes and 89 around them | 6,100 |
| The text of all 50 entries, repeated once. The other 67 of the request's 2,000 bytes are its frame and commas | 1,933 |
| "…" after an entry that is cut: 2 more bytes each. A request has room for 18 such entries | 36 |
| All explanations: 5,000, minus the codes in them (at least 152 bytes), which the third row already counts | 4,848 |
| **Total** | **29,405** |

This is a calculated limit, not a measurement. The largest reply that our search found had 28,855 bytes. An entry that is not text, such as the number `1e20`, can become longer in the reply, but it has one code instead of 7, so it stays below these values.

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

**Remaining risk:** the limits above apply to one request. So does the half second between lookups (API-10), because each run of the backend knows only its own requests. Several visitors at the same time can therefore cause more than 2 lookups each second. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.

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
| Redirects | Automated, with two small real servers on the same computer: one redirects, and the other must never be asked |
| Time limits | Automated, with a pretend clock. Also tried in Chrome, waiting for real |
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
| H12 | [Vercel: function limits](https://vercel.com/docs/functions/limitations), "the longest time a function invocation can run before Vercel terminates it" | 11 Dec 2026 |
| H13 | [Vercel: functions API](https://vercel.com/docs/functions/functions-api-reference), "Request cancellation is opt-in" | 16 Dec 2026 |
| H14 | [Chromium source: `ShouldResendRequest()`](https://github.com/chromium/chromium/blob/fd974def10e5a1f9e535294afbd949de2be03316/net/http/http_network_transaction.cc#L2531), "we resend a request only if we reused a keep-alive connection" | 24 Dec 2026 |
