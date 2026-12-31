# Helper 6: Read FileSure and Sandbox API pages

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:31:51 IST to 29 December 2026, 11:32:50 IST |
| Contains | 9 tool calls |
| Agent ID | `agent-af903f2aee2e8f459` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:31:51 IST

Fetch and report, quoting key text verbatim, for each: what company/LLP data by CIN/LLPIN is returned (field names), auth, price, free tier/trial/credits, rate limits, data freshness, terms, documented validation rules or error codes for CIN/LLPIN.
1. https://api.filesure.in/
2. https://www.filesure.in/api-platform
3. Any docs/pricing pages linked from those two (follow up to 4)
4. https://sandbox-docs.readme.io/reference/mca-company-master-data-api
5. https://developer.sandbox.co.in/docs/subscription
6. https://sandbox.co.in/pricing
Do not guess; say which pages failed.

<details>
<summary>Tool call 1 · WebFetch: https://api.filesure.in/ · 11:31:53</summary>

**url:** `https://api.filesure.in/`

**prompt:**

```text
Report verbatim: any API description, endpoints, company/LLP data fields returned by CIN/LLPIN lookup (field names), authentication method, pricing, free tier/trial/credits, rate limits, data freshness, terms, and any validation rules or error codes for CIN/LLPIN. Also list every link on the page (URL and text) that points to docs or pricing.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://www.filesure.in/api-platform · 11:31:53</summary>

**url:** `https://www.filesure.in/api-platform`

**prompt:**

```text
Report verbatim: any API description, endpoints, company/LLP data fields returned by CIN/LLPIN lookup (field names), authentication method, pricing, free tier/trial/credits, rate limits, data freshness, terms, and any validation rules or error codes for CIN/LLPIN. Also list every link on the page (URL and text) that points to docs, pricing, or API pages.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://sandbox-docs.readme.io/reference/mca-company-master-data-api · 11:31:54</summary>

**url:** `https://sandbox-docs.readme.io/reference/mca-company-master-data-api`

**prompt:**

```text
Report verbatim: the endpoint, request parameters (CIN validation rules), response field names, authentication headers, error codes, rate limits, pricing or credit info, and any data freshness statements. Quote exact text where relevant.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://developer.sandbox.co.in/docs/subscription · 11:31:54</summary>

**url:** `https://developer.sandbox.co.in/docs/subscription`

**prompt:**

```text
Report verbatim: subscription plans, prices, free tier/trial/credits, rate limits, billing terms, and any terms relevant to API usage. List links to other pricing or docs pages.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://sandbox.co.in/pricing · 11:31:55</summary>

**url:** `https://sandbox.co.in/pricing`

**prompt:**

```text
Report verbatim: plans, prices, free tier/trial/credits, rate limits, what APIs are priced (especially MCA/company master data by CIN/LLPIN), billing terms. List links to other pricing or docs pages.
```

</details>

<details>
<summary>Output of tool call 1 · 11:32:02</summary>

```text
Fetched https://api.filesure.in/ from a non-preapproved source (HTTP 200 OK, text/html, 21649 characters).
<fetched-web-content>
   FileSure API — The MCA data API built for developers                      

[![FileSure](/assets/filesure-logo.png)](/)

[Products](#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](#faq)

[Log in](/portal/login) [Talk to sales S](/contact.html) [Get your API key K](/portal/signup)

menu

[Products](#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](#faq) [Log in](/portal/login) [Talk to sales](/contact.html) [Get your API key](/portal/signup)

MCA Data API · India

The MCA data API,  
built for developers.
=========================================

Company master data, directors, charges, filings and extracted financials for every company registered in India — clean JSON, one API key, transparent pricing.

[Get your API key K](/portal/signup) [Talk to sales S](/contact.html)

check\_circleNo credit card to start check\_circleSandbox on real data check\_circlePublished pricing

cURL Python JavaScript api.filesure.in

curl https://api.filesure.in/v1/companies/L74110KA2013PLC096530 \\
  \-H "Authorization: Bearer fsk\_live\_••••"

import requests
r \= requests.get(
  "https://api.filesure.in/v1/companies/" + cin,
  headers\={"Authorization": f"Bearer {KEY}"})

const res \= await fetch(
  \`https://api.filesure.in/v1/companies/${cin}\`,
  { headers: { Authorization: \`Bearer ${KEY}\` } })

check\_circle200 OKapplication/json · 142 ms

{
  "data": {
    "cin": "L74110KA2013PLC096530",
    "company": "SWIGGY LIMITED",
    "masterData": {
      "companyData": {
        "companyStatus": "Active",
        "whetherListedOrNot": "Listed",
        "dateOfIncorporation": "09/12/2013",
        "authorisedCapital": "250000000000",
        "paidupCapital": "22390000000"
      },
      "directorData": \[ … 6 directors \],
      "indexChargesData": \[\]
    }
  },
  "meta": { "priceChargedPaisa": 150 }
}

Trusted by teams building on Indian company data

3.58M+

Entities tracked

Companies, LLPs & foreign cos

8.4M+

Directors

Resolved by DIN

151M+

Filed documents

Statutory filings & financials

₹141T+

Authorised capital tracked

₹76T+ paid-up

3.8M+

Identity links

Renames & old CINs resolved

Live

Refreshed daily

Synced from the MCA

[See full data coveragearrow\_forward](/data.html)

The Catalog

Everything in the MCA filing cabinet, as an API.
------------------------------------------------

Six endpoint families, one consistent JSON envelope. Query by CIN or DIN and get verified registry data back in milliseconds.

corporate\_fare

### Company

`GET /v1/companies/:cin`

Master data: CIN, status, registered address, capital, category.

[View docsarrow\_forward](/portal/docs#api-1/tag/companies)

badge

### Directors

`GET /v1/directors/:din`

Director profile by DIN and the companies they're tied to.

[View docsarrow\_forward](/portal/docs#api-1/tag/directors)

account\_balance

### Charges

`GET /v1/companies/:cin/charges`

Open and satisfied charges with lender and amount detail.

[View docsarrow\_forward](/portal/docs#api-1/tag/companies)

description

### Filings

`GET /v1/companies/:cin/filings`

Every document a company has filed — list, filter, download.

[View docsarrow\_forward](/portal/docs#api-1/tag/filings)

data\_object

### Extractions

`GET /v1/companies/:cin/extractions`

Structured data from MGT-7, PAS-3, AOC-4 and charge forms.

[View docsarrow\_forward](/portal/docs#api-1/tag/extractions)

lock\_open

### Unlock & refresh

`POST /v1/companies/:cin/unlock`

Unlock a company to download its documents for a year. Check freshness for free, refresh the record from MCA for ₹1, fetch new filings for ₹150.

[View docsarrow\_forward](/portal/docs#api-1/tag/unlocks)

AI tools

Works inside your AI tools.
---------------------------

FileSure is an MCP connector as well as an API, so an assistant can call it directly instead of you writing code against it. Connect it once to Claude, Cursor, Codex or ChatGPT and ask about any Indian company in plain language. Answers come from the same register data, at the same rates, as the API.

1.  1
    
    keyCreate a key
    
    A test key is waiting on your dashboard at sign-up. It works on the sample companies with nothing charged.
    
2.  2
    
    hubAdd the connector
    
    `https://api.filesure.in/mcp` content\_copyCopy
    
    Claude Code, Cursor and Codex take the key in a header; claude.ai and Claude Desktop sign in with your FileSure account.
    
3.  3
    
    searchAsk
    
    The assistant picks the right calls, reads the filings and answers in your own words, with sources attached.
    

[Set up your AI toolarrow\_forward](/portal/docs#description/connect-your-ai-tool) [Read the docs](/portal/docs)

boltSixteen tools, one connector

**₹5 a call**Reads on a live key

**Free**Account and freshness

**Asks first**Unlock, refresh, fetch

hub**FileSure**connected

bolt16 tools live

Who are the directors of Swiggy, and what has it filed this year?

check\_circle`find_company`Swiggy Limited, CIN L74110KA2013PLC096530

check\_circle`get_company`Company record, including its directors

check\_circle`list_filings`Filings for this financial year

verifiedThree reads, free on a test key. On a live key, reads cost ₹5 each.

Swiggy Limited has nine current directors on its register, and six filings this financial year. Two of them carry financial statements you can read as extractions.

data\_objectAOC-4, financials descriptionMGT-7, annual return descriptionDIR-12, directors descriptionCHG-1, charges

lock\_open

**Unlock this company's documents, ₹330** A year of access to every filing as a PDF, plus its extractions. Paid actions show their price first and run only when you say so.

ApproveSkip

Ask a follow-up

Works in ![](/assets/tools/claude.svg)claude.ai ![](/assets/tools/openai.svg)ChatGPT ![](/assets/tools/claude.svg)Claude Code ![](/assets/tools/cursor.svg)Cursor ![](/assets/tools/openai.svg)Codex

Tool names and marks are the trademarks of their owners and are shown here to indicate compatibility only. FileSure is not affiliated with, endorsed or sponsored by them.

Your Control Panel

A dashboard that shows exactly where your spend goes.
-----------------------------------------------------

*   account\_balance\_wallet**Prepaid wallet**Top up in INR and watch the balance draw down per call — billed to the paisa.
*   vpn\_key**Live & test keys**Issue, roll and revoke keys yourself. No ticket, no wait.
*   monitoring**Usage & errors**Per-endpoint call counts and recent errors, updated in real time.

[Explore the dashboardarrow\_forward](/portal/signup)

lockapp.filesure.in/dashboard

![FileSure](/assets/filesure-logo.png)

space\_dashboardDashboard

vpn\_keyAPI Keys

bar\_chartUsage

sellPricing

menu\_bookDocs

QAqa-user@example.com

### Welcome back, Aditya

Your developer dashboard

Wallet balance

₹6,180.00

Each live API call deducts from this balance.

addTop up wallet

vpn\_key

Active API keys

2

Manage keys

sync\_alt

Total API calls

14,820

View usage

error\_outline

Errors (24h)

0

View errors

All systems active

Coverage & Freshness

Wide coverage, fresh when you need it.
--------------------------------------

account\_balance

**Sourced directly from the MCA**

Every record traces back to the Ministry of Corporate Affairs — no scraped intermediaries.

sync

**Refreshed on demand**

Force a fresh registry pull for any company the moment you need the latest state.

corporate\_fare**Companies**Private, public & OPC

handshake**LLPs**Full LLP registry

badge**Directors**Profiles by DIN

account\_balance**Charges**Open & satisfied

description**Filings**Full document history

data\_object**Extractions**Structured from forms

The Difference

Self-serve, the way an API should be.
-------------------------------------

Most company-data vendors make you talk to sales before you see a single response. Here's the whole journey — no gatekeeping.

arrow\_back arrow\_forward

01

Live secret key

fsk\_live\_8Kd2••••••4Qxcontent\_copy

boltIssued instantly on signup

vpn\_key

### Instant API key

Sign up and your live and test keys are waiting in the dashboard. No approval queue.

blockSales call required

02

test key

GET /v1/companies/:cin
{ "name": "SWIGGY LIMITED",
  "status": "Active" }

science

### Sandbox on real data

Your test key hits live registry records, so what you build is what you ship.

blockDemo-gated access

03

/companies/:cin₹5

/directors/:din₹5

/companies/:cin/unlock₹330

/directors/:din/unlock₹299

sellEvery price, published

price\_check

### Published pricing

Every endpoint's per-call price is on the rate card before you write a line of code.

block"Contact us for a quote"

04

₹6,180Wallet

3,820 calls usedbilled to the paisa

account\_balance\_wallet

### Pay as you go

Top up a prepaid wallet and spend only on successful calls — billed to the paisa. Failed calls are never charged.

blockAnnual contract

05

1Sign up

2Call the sandbox

3Recharge wallet

4Flip to live key

rocket\_launch

### Live in minutes

From first signup to production traffic is four steps — and no human in the loop.

blockWeeks of procurement

Use Cases

Built for teams that run on company data.
-----------------------------------------

payments

### Lending & credit

Underwrite with live charges and financials pulled straight from the registry.

verified\_user

### Due diligence & KYB

Verify any counterparty before you onboard — directors, status, and history.

monitoring

### Monitoring

Watch a portfolio for new filings and charges as they hit the MCA.

query\_stats

### Data & research

Bulk company and director intelligence for analytics and enrichment.

Pricing

Pay per call. No contracts. No surprises.
-----------------------------------------

Every endpoint has a published price. Prepaid wallet, billed to the paisa. See exactly what each call costs before you write a line of code.

[See the full rate card](/pricing.html)

**Published rate card**no hidden fees

corporate\_fare

Company master data`GET /v1/companies/:cin`

₹5.00 / call

badge

Director profile`GET /v1/directors/:din`

₹5.00 / call

lock\_open

Unlock a company`POST /v1/companies/:cin/unlock`

₹330.00 / unlock

description

Download a filing document`GET .../filings/:id/download`

₹1.00 / call

infoEvery call returns live registry data. Failed calls are never charged.

Trust & Reliability

Source-of-truth data you can build a business on.
-------------------------------------------------

account\_balance

### Direct from the MCA

Every field traces back to the Ministry of Corporate Affairs.

sync

### Refreshed on demand

Force a fresh registry pull whenever you need the latest.

encrypted

### Encrypted end to end

TLS in transit, encrypted at rest. Keys you control.

receipt\_long

### GST-registered

GST-registered and GST-invoiced for every recharge.

science

### Sandbox on real data

Test against live registry records before you spend a paisa.

Developer Experience

boltOpenAPI 3.0 · Scalar

Docs you can actually call.
---------------------------

Generated from a hand-authored OpenAPI 3.0 spec and rendered with Scalar — one source of truth that stays in lock-step with the live API. Search every endpoint, read 117 real examples, and fire a request right from the page.

lockapi.filesure.in/docs

searchSearch docs/

Company Data

GET/companies/:cin GET/directors/:din GET…/charges GET…/filings

Unlocks & Updates

POST/companies/:cin/unlock

Account

GET/account/balance

Reference

schema77 models keyAuthentication

Powered by Scalar

### Get company master data

lockAuth Required

GET`/v1/companies/{cin}`

The full MCA master-data packet — registration, type, capital, status, addresses, directors and charges — surfaced exactly as the MCA returns them.

Path parameters

`cin`string21-char CIN, 6-char FCIN or 8-char LLPINrequired

Query parameters

`idType`enumcin · fcin · llpin — auto-detect when omitted

Responses

200 400 404 → CompanyResponse

GET`/v1/companies/{cin}`

cURL JavaScript Python Node Go PHP Ruby C#

curl 'https://api.filesure.in/v1/companies/U74999HR2015FTC056386?idType=cin' \\
  \--header 'x-api-key: YOUR\_SECRET\_TOKEN'

const res \= await fetch(
  \`https://api.filesure.in/v1/companies/${cin}\`,
  { headers: { "x-api-key": KEY } })
const { data } \= await res.json()

import requests
r \= requests.get(
  f"https://api.filesure.in/v1/companies/{cin}",
  headers\={"x-api-key": KEY})
data \= r.json()\["data"\]

import { request } from "undici"
const { body } \= await request(
  \`https://api.filesure.in/v1/companies/${cin}\`,
  { headers: { "x-api-key": KEY } })

req, \_ := http.NewRequest("GET",
  "https://api.filesure.in/v1/companies/"+cin, nil)
req.Header.Set("x-api-key", key)
res, \_ := http.DefaultClient.Do(req)

$ch \= curl\_init("https://api.filesure.in/v1/companies/$cin");
curl\_setopt($ch, CURLOPT\_HTTPHEADER,
  \["x-api-key: $key"\]);
$res \= curl\_exec($ch);

require "net/http"
uri \= URI("https://api.filesure.in/v1/companies/#{cin}")
req \= Net::HTTP::Get.new(uri)
req\["x-api-key"\] \= key

var http \= new HttpClient();
http.DefaultRequestHeaders.Add("x-api-key", key);
var res \= await http.GetStringAsync(
  $"https://api.filesure.in/v1/companies/{cin}");

play\_arrowTest Request

200400401402403404 Show Schema

{
  "data": {
    "cin": "U74999HR2015FTC056386",
    "company": "CARS24 SERVICES PRIVATE LIMITED",
    "cinHistory": \[\],
    "nameHistory": \[\],
    "masterData": {
      "companyData": {
        "companyName": "CARS24 SERVICES PRIVATE LIMITED",
        "companyType": "Company limited by Shares",
        "classOfCompany": "Private",
        "dateOfIncorporation": "02/02/2015",
        "authorisedCapital": 100000000,
        "paidupCapital": 76934000,
        "companyStatus": "Active"
      }
    }
  },
  "meta": { "priceChargedPaisa": 150 }
}

Master data foundSandbox CIN — CARS24 (registered company) expand\_more

play\_circleTry it live

searchFull-text search

data\_object117 real examples

schema77-model explorer

syncOpenAPI-native — always in sync

menu\_bookConceptual guide, not just a reference

paletteBranded to FileSure

downloadGenerate your own SDK

[Read the docs D](/portal/docs) [Open the API referencearrow\_forward](/portal/docs)

file\_downloadOr [download the OpenAPI spec](/portal/docs) and generate your own client.

FAQ

Questions, answered.
--------------------

What can I actually pull from the API?add

Company master data (CIN, status, address, capital, category), directors (profile by DIN and the companies they're tied to), charges (open and satisfied), filings (the full document history for a company), and structured extractions from forms like MGT-7, PAS-3, AOC-4 and the charge forms. Unlocking a company also triggers a fresh pull from the MCA. The [API reference](/portal/docs) has the full schema and response shape for every endpoint.

How does pricing work?add

Three tiers. Flat **₹5 per call** for the reads (company master, director profile, company filings list, and name→CIN/DIN resolve). A **1-year unlock** for deeper access — ₹330 to unlock a company's filings and extractions. **₹1 per-call charges** for individual filing downloads and extraction items on an unlocked company. Sandbox is always free, account and wallet operations don't cost anything, and you're only ever charged on a successful response. Full [rate card](/pricing.html).

What's the difference between sandbox and live keys?add

Every account gets both. Test keys (`fsk_test_…`) call the same endpoints against a fixed whitelist of sample CINs and DINs at zero cost, so you can build and verify your integration end to end without spending a paisa. Live keys (`fsk_live_…`) query the full registry and bill from your wallet — same code, just swap the key.

How does the prepaid wallet work?add

You top up a wallet in ₹, and every successful call deducts that endpoint's published price, billed to the paisa. Failed calls are never charged. When your balance hits zero, requests are hard-blocked with a `402` until you top up — there is no overdraft or post-paid mode. Recharge, balance, and per-call costs are all in your dashboard.

What exactly is an "unlock" and how long does it last?add

An unlock is a one-time, per-company purchase that opens up the deeper data for that company for **one year**. Unlocking a company (₹330) triggers a fresh MCA pull and opens its full filings list and extractions for the next 365 days. Reads against an unlocked company within the window are either free or at the ₹1 per-call tier — see the [rate card](/pricing.html).

How fresh is the data, and do you cache responses?add

The dataset refreshes daily against the MCA. Per company, `GET /v1/companies/:cin/freshness` (free) tells you how old our record is and whether any filing is missing a PDF; `POST /v1/companies/:cin/update` (₹1) re-reads the record and filing list from the MCA right now; and `POST /v1/companies/:cin/documents/fetch` (₹150) downloads the filings an unlocked company is missing. We do **not** cache API responses — every call returns live data. You're free to cache on your side; the response includes the timestamp so you always know what you're holding.

What's the coverage and where does the data come from?add

3.58M+ companies and LLPs, 8.4M+ directors, and 151M+ filed documents — every record sourced directly from the Ministry of Corporate Affairs. Coverage includes private, public and one-person companies, LLPs, their directors, charges, statutory filings, and structured extractions from forms like MGT-7, PAS-3, AOC-4 and the charge forms.

Are there rate limits?add

Yes — per-key rate limits keep the platform fast and fair, and every response includes rate-limit headers so you always know where you stand. Exact published thresholds aren't finalised yet, so we haven't put numbers here we'd have to change next week. Limits can be raised for higher-volume workloads — [talk to us](/contact.html).

What does a response look like, and how do I handle errors?add

Every endpoint returns a consistent `{ data, meta }` envelope on success and `{ error, meta }` on failure, with machine-readable error codes you can switch on. Every response carries an `X-Request-ID` header — quote it when you contact support and we can trace the exact call. List endpoints use offset pagination via `?page=` and `?limit=` (default 50, max 200). Full error-code table in the [docs](/portal/docs).

How do I keep my API key secure?add

Treat live keys as production secrets — never commit them to a public repo, embed them in client-side code, or paste them into shared channels. If a key is exposed, rotate it from the dashboard immediately; you are responsible for charges incurred under a compromised key. Use test keys (which can't bill) for prototyping, build environments, and CI fixtures.

Can I use the data inside my own product?add

Yes — that's the point. Subject to the [Terms of Service](/legal/terms.html), you may build, operate, and improve your own applications, products, and internal systems on top of the API and the data it returns. What you may not do is republish raw API responses in bulk as a standalone dataset or use the API to construct a competing data API.

Do you provide GST invoices?add

Yes. FileSure is GST-registered, 18% GST is added to every wallet recharge, and a GST tax invoice is issued to the billing details on your account for clean accounting and input credit. Recharges run through Zoho Payments.

Do you offer enterprise pricing or higher rate limits?add

For higher-volume workloads, custom pricing, raised rate limits, or a committed-use contract, [talk to us](/contact.html) and we'll work out terms. The published rate card is the right starting point for most teams — we only quote custom when you actually need it.

What's your refund policy?add

Successful calls are non-refundable, and failed calls are never charged in the first place. Duplicate or erroneous recharges, demonstrable platform faults, and unused wallet balance on account closure are refundable under specific conditions. Full details in the [Refund & Cancellation Policy](/legal/refund.html).

Start building with India's  
company data today.
-------------------------------------------------

Self-serve signup, a sandbox on real data, and pricing you can read before you commit.

[Get your API key K](/portal/signup) [Talk to sales S](/contact.html)

![FileSure](/assets/filesure-logo.png)

The MCA company-registry data API, built for developers. Verified data, direct from source.

### Products

[Company](#catalog) [Directors](#catalog) [Charges](#catalog) [Filings](#catalog) [Extractions](#catalog) [Data coverage](/data.html)

### Use Cases

[Lending & credit](#usecases) [Due diligence & KYB](#usecases) [Monitoring](#usecases) [Data & research](#usecases)

### Developers

[Docs](/portal/docs) [API reference](/portal/docs) [Changelog](/changelog.html) [Status](https://filesure-api.checkly-status-page.com) [Pricing](/pricing.html)

### Company

[About](/about.html) [Contact](/contact.html)

### Legal

[Terms](/legal/terms.html) [Privacy](/legal/privacy.html) [Refund](/legal/refund.html)

Filesure India Private Limited · GSTIN 27AAFCF6518C1ZT · CIN U62013MH2023PTC411571

Regd. office: Sambhaji Nagar No 2, St. Antony Road, Chembur, Mumbai, Maharashtra 400071, India

© 2026 Filesure India Private Limited. Data sourced from the Ministry of Corporate Affairs.

[](https://www.linkedin.com/company/filesure-in/)[](https://x.com/FileSure)[](https://www.instagram.com/filesure.in/)[](https://www.facebook.com/filesure)[mail](mailto:helpdesk@filesure.in)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 11:32:05</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 3 · 11:32:13</summary>

```text
The server returned HTTP 404 Not Found.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 4 · 11:32:17</summary>

```text
Fetched https://developer.sandbox.co.in/docs/subscription from a non-preapproved source (HTTP 200 OK, text/markdown, 4504 characters).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://developer.sandbox.co.in/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://developer.sandbox.co.in/llms.txt
> Use this file to discover all available pages before exploring further.

# Subscription

> Learn about Sandbox subscription plans, quota management, and overdraft handling

To access Sandbox APIs, you need an active subscription plan. You pay for subscriptions monthly or annually through payment instructions with a valid payment method.

## What's included

Every Sandbox subscription provides the following:

**API access** `included`

Access to 200+ Sandbox APIs across KYC, GST, TDS, Income Tax, and Banking products.

**API keys** `included`

Authentication credentials for test and production environments to integrate with your applications.

**Monthly quota** `included`

A fixed number of API calls per month based on your plan. Quota resets at the start of each billing cycle.

> [!NOTE]
>
> View and compare all available plans on the [Pricing page](https://sandbox.co.in/pricing).

Learn how to [purchase a plan](https://help.sandbox.co.in/portal/en/kb/articles/purchase-a-plan) through your Console.

## Free trial

Sandbox offers a [14-day free trial](https://help.sandbox.co.in/portal/en/kb/articles/start-a-free-trial) with full platform access. Use this period to test APIs and build a proof of concept for your stakeholders.

## Quota management

Quota refers to the number of API calls you can make each month without additional charges. Your quota allocation depends on your subscribed plan and resets monthly.

> [!WARNING]
>
> Unused quota does not carry forward to the next billing cycle.

### How quota works

Not all API requests count toward your quota. Understanding what consumes quota helps you optimize usage and costs.

**Successful requests (2xx)** `consumed`

You consume quota only for successful API responses with 2xx status codes.

**Client errors (4xx)** `not consumed`

Requests that fail due to client errors (invalid parameters, authentication issues) do not consume quota.

**Server errors (5xx)** `not consumed`

Requests that fail due to server errors do not consume quota or deduct wallet balance.

### Wallet charges

Wallet charges are separate from quota consumption. Certain APIs incur per-call charges that deduct from your wallet balance. These charges apply only on successful API calls (2xx responses).

View quota limits for all standard plans on the [Pricing page](https://sandbox.co.in/pricing).

## Overdraft

Overdraft allows you to continue making API calls after exhausting your monthly quota, ensuring production workloads remain uninterrupted during traffic spikes or higher than expected usage.

> [!TIP]
>
> Learn how to [enable or disable overdraft](https://help.sandbox.co.in/portal/en/kb/articles/how-to-enable-or-disable-overdraft) in your Console.

### How overdraft works

When you enable overdraft, you can make API calls beyond your monthly quota. Here's what happens:

**1. Quota exhausted**

Once you reach 100% of your monthly quota, overdraft automatically activates if enabled.

**2. Overdraft usage tracked**

The system tracks all API calls beyond your quota as overdraft usage and charges them at the per-call rate defined in your subscription plan.

**3. Invoice generated**

At the end of your billing cycle, the system generates a separate overdraft invoice with all usage and charges.

### Overdraft charges

You pay for overdraft usage on a pro-rata basis according to your plan's per-call rate. The system adds these charges to your invoice at the end of each billing cycle.

### Usage notifications

Sandbox sends email alerts to help you monitor quota consumption:

* **50% quota consumed** - Early warning to plan for potential overages
* **90% quota consumed** - Approaching quota limit, consider optimizing usage
* **100% quota consumed** - Quota exhausted, overdraft activated (if enabled)

You can also configure postback notifications to alert your team when your subscription enters overdraft mode.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 5 · 11:32:17</summary>

```text
Fetched https://sandbox.co.in/pricing from a non-preapproved source (HTTP 200 OK, text/markdown, 4078 characters).
<fetched-web-content>
---
title: "Sandbox Pricing | Tax API for India – Simple & Transparent"
description: "Built for startups, unicorns and enterprises—our pricing is designed to fit your needs. Start free trial, integrate today!"
published: "Dec 24, 2026, 8:40 AM UTC"
---

# Pricing that scales

# to fit your needs

Whether you're a startup, unicorn or enterprise, our pricing is designed to fit your needs. Start now, integrate today!

[Start free trial](https://accounts.sandbox.co.in/signup)

[Estimate your costs Understand how your API costs change based on plan, usage, and selected APIs with the Sandbox's cost calculator. Estimate API cost](./tools/cost-calculator)

## Enterprise

## Have unique requirements or need scale?

Bring agility to your enterprise applications with Sandbox API. Contact our team for custom pricing options, expert integration guidance and more.

[Contact sales](./contact-sales)

### Powering businesses fast & big

- “Sandbox enabled Airbnb to transform host onboarding, by replacing a manual verification process with a seamless online kyc for hosts.- Airbnb70%Reduction in drop-offs during host registrations30%Increase in revenue
- “By partnering with Sandbox, we have empowered employers to solve end-to-end TDS Compliance.- Razorpay99%Reduction in potential notices due to erroneous filings3000+TDS Returns filed by employers every quarter
- “Amazon uses Sandbox to streamline seller onboarding with KYC and GST APIs, enabling fast, automated verification of identity and tax details.- Amazon80%Reduction in drop-off rate during seller onboardingMinutesTime taken to onboard new sellers to the Amazon Platform
- “Tata uses Sandbox GST APIs to streamline vendor risk assessments, eliminating reliance on physical assessments.- Tata75%Reduction in compliance-related overheads.3XFaster vendor onboarding, reducing time to activation and improving supply chain agility
- “Coinswitch provides accurate Tax P&L Report using Sandbox APIs, making it easy to keep pace with constant changes in direct tax code.- Coinswitch100k+Tax P&L Reports downloaded annually.10 secsTime to generate accurate Tax P&L Report for any customer

## Frequently asked questions

### How do I estimate my API costs?

### Do I need multiple plans to use different APIs?

### Is there any onboarding or integration fee?

### Can I change my plan?

### What is overdraft?

### What is a billing cycle?

### Why do I have to add a payment method while purchasing a plan?

---

## Navigation

- [Why Sandbox](./why-sandbox)
- [Pricing](./pricing)
- [Company](http://quicko.company/)
- [Support](https://help.sandbox.co.in/portal/en/kb)
- [Log In](https://console.sandbox.co.in/)
- [Contact sales](./contact-sales)
- [Cost Calculator](./tools/cost-calculator)
- [KYC](./kyc)
- [Income Tax](./income-tax)
- [TDS](./tds)
- [GST](./gst)
- [Digital Locker](./digital-locker)
- [Account Aggregator](./aa)
- [API Documentation](https://developer.sandbox.co.in/)
- [Guides](https://developer.sandbox.co.in/docs/about-sandbox)
- [API References](https://developer.sandbox.co.in/reference/authenticate-api)
- [Recipes](https://developer.sandbox.co.in/recipes)
- [Changelog](https://developer.sandbox.co.in/changelog)
- [Postman Collection](https://www.postman.com/in-co-sandbox)
- [Libraries and SDKs](https://github.com/in-co-sandbox)
- [Demos](./demo)
- [API Status](https://status.api.sandbox.co.in/)
- [Help Center](https://help.sandbox.co.in/portal/)
- [Customer Stories](./customers)
- [Blog](https://medium.com/blog-by-sandbox)
- [Podcasts](https://open.spotify.com/show/3KlQiuUoKuT6rPlkgY0Mex)
- [Brand Kit](https://brandfetch.com/sandbox.co.in)
- [Trust Site](https://sandbox.trust.site/)
- [Bug Bounty](https://help.sandbox.co.in/portal/en/kb/articles/bug-bounty-program)
- [Partner with us](https://docs.google.com/forms/d/e/1FAIpQLSezvWvk7_jbuv6eFPAeIsMbzz3SVMdIZHm_9oiGE_zRQ6gDZA/viewform)
- [Privacy](https://help.sandbox.co.in/portal/en/kb/articles/privacy-policy)
- [Terms of use](https://help.sandbox.co.in/portal/en/kb/articles/terms-of-use)
- [About us](http://quicko.company/)

</fetched-web-content>
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://api.filesure.in/pricing.html · 11:32:20</summary>

**url:** `https://api.filesure.in/pricing.html`

**prompt:**

```text
Report verbatim: every endpoint and its price, free tier/test key terms, wallet/prepaid terms, unlock pricing and duration, rate limits, data freshness, and any validation rules or error codes. Quote exact text.
```

</details>

<details>
<summary>Tool call 7 · WebFetch: https://api.filesure.in/portal/docs · 11:32:21</summary>

**url:** `https://api.filesure.in/portal/docs`

**prompt:**

```text
Report verbatim: the API reference for company lookup by CIN/LLPIN (path, parameters, CIN/LLPIN validation rules, response field names), authentication header, error code table with codes and meanings, rate-limit headers, and pagination. Quote exact text.
```

</details>

<details>
<summary>Tool call 8 · WebFetch: https://api.filesure.in/legal/terms.html · 11:32:21</summary>

**url:** `https://api.filesure.in/legal/terms.html`

**prompt:**

```text
Report verbatim the clauses on permitted use of API data, resale or redistribution, caching, rate limits, service levels, and pricing/refunds that are relevant to using the API. Quote exact text briefly.
```

</details>

<details>
<summary>Tool call 9 · WebFetch: https://api.filesure.in/data.html · 11:32:22</summary>

**url:** `https://api.filesure.in/data.html`

**prompt:** `Report verbatim: data coverage statements, freshness/refresh statements, source statements, and any CIN/LLPIN format or validation details. Quote exact text.`

</details>

<details>
<summary>Output of tool call 6 · 11:32:26</summary>

```text
Fetched https://api.filesure.in/pricing.html from a non-preapproved source (HTTP 200 OK, text/html, 13894 characters).
<fetched-web-content>
   Pricing — FileSure API                       

[![FileSure](/assets/filesure-logo.png)](/)

[Products](/#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](#faq)

[Log in](/portal/login) [Talk to sales S](/contact.html) [Get your API key K](/portal/signup)

menu

[Products](/#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](#faq) [Log in](/portal/login) [Talk to sales](/contact.html) [Get your API key](/portal/signup)

[Home](/)chevron\_rightPricing

Pay per call.  
No contracts. No surprises.
===========================================

Every endpoint has a published price. Top up a prepaid wallet in Rupees and pay only for the successful calls you make — billed to the paisa. Failed calls are never charged, and the sandbox is free.

check\_circlePublished per-call pricing check\_circlePay only for successful calls check\_circleSandbox free · no card

Where To Start

One usage-based model. Three ways in.
-------------------------------------

Billing is purely per call — these tiers are just the right place to begin. No plan locks you in; every account draws from the same published rate card. The same rates apply when an AI tool calls FileSure for you through the [connector](/portal/docs#description/connect-your-ai-tool): paid actions show their price and ask first.

science

### Sandbox

Free

Build and verify your whole integration against real registry data — before you spend a paisa.

*   checkReal MCA data on a fixed sample set
*   checkTest keys `fsk_test_` for every endpoint
*   checkNo credit card, no wallet needed
*   checkSame code — just swap the key to go live

[Start in the sandbox](/portal/signup)

Most popular

account\_balance\_wallet

### Pay-as-you-go

[See rate card belowsouth](#ratecard)

Self-serve from day one. Top up a prepaid wallet and pay each endpoint's listed price as you call it.

*   checkPrepaid INR wallet, billed to the paisa
*   checkEvery per-call price published up front
*   checkLive keys `fsk_live_` issued instantly
*   checkFailed calls are never charged

[Get your API key K](/portal/signup)

apartment

### Enterprise

Custom

High volume, committed use, or need a contract? We’ll tailor rates and support to your workload.

*   checkVolume & committed-use pricing
*   checkRaised rate limits
*   checkDedicated support & onboarding
*   checkGST-invoiced, on your terms

[Talk to sales S](/contact.html)

Cost Estimator

Cost it out before you write a line of code.
--------------------------------------------

Dial in your expected monthly volume. Every line uses the exact published rate, so the total is what you’d actually spend — to the paisa.

**Monthly volume** restart\_altReset

Reads · ₹5.00 / successful call

Company lookups ₹0

GET /companies/:cin₹5.00 / call

−+

Director lookups ₹0

GET /directors/:din₹5.00 / call

−+

Filings-list calls ₹0

GET /companies/:cin/filings₹5.00 / call

−+

Unlocks · one-time, 1-year access

Company unlocks ₹0

POST /companies/:cin/unlock₹330.00 / unlock

boltThe MCA charges ₹100 per public-document search — one unlock covers that live pull plus a full year of access.

−+

Director-contact unlocks ₹0

POST /directors/:din/unlock₹299.00 / unlock

−+

Documents & extractions · 5 paisa / call

Document downloads ₹0

GET …/filings/:id/download₹0.05 / call

boltPriced to stay out of your way. Pulling every document a company has ever filed costs a few rupees, not a few hundred.

−+

Extraction calls ₹0

GET …/extractions/\*₹0.05 / call

−+

Estimated monthly total

₹0

incl. 18% GST

Successful calls / mo0

Wallet spend (subtotal)₹0

GST @ 18%₹0

**Total / month**₹0

verifiedBilled only on successful calls. Failed calls and sandbox traffic never deduct from your wallet.

[Get your API key K](/portal/signup)

The Rate Card

Every endpoint. Every price. Published.
---------------------------------------

This is the full, default rate card applied to every account at signup — the transparency our competitors hide behind a sales call.

**Reads**billed per successful call

GET

Company master data

/v1/companies/:cin

₹5.00/ call

GET

Director profile

/v1/directors/:din

₹5.00/ call

GET

Company filings list

/v1/companies/:cin/filings

₹5.00/ call

GET

Resolve a company name → CIN

/v1/companies/resolve

boltRanked candidates with address, status, incorporation date and directors — disambiguate a messy name without a second lookup.

₹5.00/ call

GET

Resolve a director name → DIN

/v1/directors/resolve

₹5.00/ call

**Unlocks & refresh**one-time unlock · 1-year access · refresh and fetch new filings later

POST

Unlock a company

/v1/companies/:cin/unlock

boltThe MCA charges ₹100 for a single public-document search. One unlock covers that live pull and the first download of everything on file — then a full year of access to the company’s filings and extractions. Filings made later: ₹1 to refresh the list, ₹150 to fetch them.

₹330.00/ unlock

POST

Refresh a company from MCA

/v1/companies/:cin/update

boltRe-reads master data, directors, common data and the filing list from the MCA right now. Data only, no PDFs. One refresh per company per 24 hours, shared by everyone who asks.

₹1.00/ refresh

POST

Fetch new documents for an unlocked company

/v1/companies/:cin/documents/fetch

boltThe unlock includes the first download. When a company has filed more since, this downloads the PDFs that are still missing — the MCA’s ₹100 fee plus ₹50 processing. Needs your active unlock; nothing missing means no charge.

₹150.00/ job

POST

Unlock a director’s contact

/v1/directors/:din/unlock

₹299.00/ unlock

**Documents & extractions**per call · on unlocked companies

GET

Download a filing document

/v1/companies/:cin/filings/:id/download

₹0.05/ call

GET

Available financial forms

/v1/companies/:cin/extractions

₹0.05/ call

GET

Years available for a form

/v1/companies/:cin/extractions/:formType

₹0.05/ call

GET

Extracted financial data

/v1/companies/:cin/extractions/:formType/:year

₹0.05/ call

GET

Director contact details

/v1/directors/:din/contact

₹0.05/ call

**Free**no wallet deduction

ANY

Sandbox testing

Any endpoint with a test key

Free

GET

Company freshness check

/v1/companies/:cin/freshness

boltDates and counts only: when the record was last refreshed, how many filings are missing a PDF, and whether your unlock is active — so you know before you pay for a refresh or a document job.

Free

GET

Account, usage & wallet

/v1/account/\*

Free

**All prices in INR (₹), exclusive of GST** — 18% GST is added at wallet recharge. Reads bill only on a successful (2xx) response. Unlocks open a company’s filings and extractions for one year and trigger a fresh pull from the MCA. Director-contact unlock is **₹299** for new accounts; existing accounts keep the rate on their account. Need higher volume? [Custom rates below.](#volume)

The Number That Matters

What a whole company costs.
---------------------------

The unlock and the per-call charges are published separately, so here they are added up: everything you pay to pull one company’s complete document history and every extraction we hold on it.

### Unlock + every document + every extraction

₹330 unlock, then 5 paisa a call. Pulling a document costs one call; its extractions cost about one more — so budget roughly 10 paisa per document, all in.

| Documents on file | Calls | Per-call | All-in |

| 25 | 50 | ₹2.50 | ₹332.50 |
| 50 | 100 | ₹5.00 | ₹335.00 |
| 114Typical lookup | 228 | ₹11.40 | ₹341.40 |
| 230 | 460 | ₹23.00 | ₹353.00 |
| 500 | 1,000 | ₹50.00 | ₹380.00 |
| 1,000 | 2,000 | ₹100.00 | ₹430.00 |
| 2,500 | 5,000 | ₹250.00 | ₹580.00 |

payments For the median company the per-call charges add **₹11.40** to a ₹330 unlock — about 3%. The unlock is very nearly the whole price, and it stays that way right up the curve.

### How much data a company actually has

Share of companies by number of documents on file, across every company and LLP on the MCA register. Most are small or dormant — half hold 16 documents or fewer.

All companies Weighted by what people look up

Up to 25

26–100

101–200

201–300

301–500

501–1,000

1,000+

info Over **97 companies in 100** hold 200 documents or fewer — an all-in cost under ₹350. The register is overwhelmingly small companies; the four-figure filing histories belong to listed groups and decades-old conglomerates.

Documents and extractions are metered only to keep automated scraping off the platform — they are not where we make our margin. If your workload needs a different shape, [talk to us](/contact.html).

Worked Scenarios

What real workloads cost.
-------------------------

Three common monthly patterns, computed straight from the rate card. Figures are estimates, excluding 18% GST.

verified\_user

### KYB onboarding

Verify every new counterparty — company plus its directors — at sign-up.

5,000 company lookups₹25,000

5,000 director lookups₹25,000

≈ / month₹50,000/mo

payments

### Lending counterparty checks

Screen borrowers and pull their filing history before you underwrite.

10,000 company lookups₹50,000

2,000 filings-list calls₹10,000

≈ / month₹60,000/mo

query\_stats

### Research & enrichment

Bulk-enrich a dataset of Indian companies for analytics or CRM.

50,000 company lookups₹2,50,000

volume rates applytalk to us

≈ / month₹2,50,000/mo

Scaling up

Prices drop at volume.
----------------------

The published rate card is the right starting point for most teams. Once you’re running at scale — or want committed-use terms and higher rate limits — we’ll quote custom enterprise rates built around your actual traffic.

[Talk to sales S](/contact.html) [Get your API key K](/portal/signup)

Pricing FAQ

Questions, answered.
--------------------

What counts as a “successful call”?add

A call that returns a successful (2xx) response with data — that’s the only thing that deducts from your wallet, at the endpoint’s published price. Anything else (a malformed request, a not-found CIN, an auth error, a rate-limit response, a server error) returns a non-2xx status and is never charged.

Are failed calls ever charged?add

No. Failed calls — 4xx and 5xx responses alike — carry no wallet deduction. You only ever pay for a successful response that returns the data you asked for, so a bad CIN or a transient error never costs you a paisa.

Is the sandbox really free?add

Yes — genuinely free. Test keys (`fsk_test_`) call the same endpoints against a fixed whitelist of real sample CINs and DINs at zero cost and with no card on file. Build and verify your whole integration end to end, then swap in a live key to go to production. Same code, same response shapes.

How does the prepaid wallet work?add

You top up a balance in ₹, and every successful call deducts that endpoint’s published price, billed to the paisa. There’s no overdraft and no post-paid mode — when the balance hits zero, requests are hard-blocked with a `402` until you top up again. No surprise invoice, ever.

Is GST included in the prices?add

No — every price on the rate card is exclusive of GST. FileSure is GST-registered, and 18% GST is added at the point of wallet recharge, with a tax invoice issued to your business details for clean accounting and input credit.

How do unlocks and 1-year access work?add

The MCA charges ₹100 for a single public-document search. One unlock (₹330) covers that live pull and opens the company’s filings and extractions for a full year — list, download, and extract as much as you need, with no re-unlocking. Documents and extractions on an unlocked company are 5 paisa a call — for a typical company that adds about ₹11 to the ₹330, so the unlock is very nearly the whole price. See [what a whole company costs](#fullcost).

What’s your refund policy?add

Successful calls are non-refundable, and failed calls are never charged in the first place. Duplicate or erroneous recharges, demonstrable platform faults, and unused wallet balance on account closure are refundable under specific conditions — full details live in the [Refund & Cancellation Policy](/legal/refund.html).

Can I get enterprise or volume pricing?add

Yes. The published rate card suits most teams, but for higher-volume workloads, committed-use contracts, or raised rate limits we quote custom enterprise rates around your actual traffic. [Talk to us](#volume) and we’ll work out terms.

See exactly what each  
call costs — then build.
------------------------------------------------

Self-serve signup, a sandbox on real data, and pricing you can read before you commit.

[Get your API key K](/portal/signup) [Talk to sales S](/contact.html)

![FileSure](/assets/filesure-logo.png)

The MCA company-registry data API, built for developers. Verified data, direct from source.

### Products

[Company](/#catalog) [Directors](/#catalog) [Charges](/#catalog) [Filings](/#catalog) [Extractions](/#catalog) [Data coverage](/data.html)

### Use Cases

[Lending & credit](/#usecases) [Due diligence & KYB](/#usecases) [Monitoring](/#usecases) [Data & research](/#usecases)

### Developers

[Docs](/portal/docs) [API reference](/portal/docs) [Changelog](/changelog.html) [Status](https://filesure-api.checkly-status-page.com) [Pricing](/pricing.html)

### Company

[About](/about.html) [Contact](/contact.html)

### Legal

[Terms](/legal/terms.html) [Privacy](/legal/privacy.html) [Refund](/legal/refund.html)

Filesure India Private Limited · GSTIN 27AAFCF6518C1ZT · CIN U62013MH2023PTC411571

Regd. office: Sambhaji Nagar No 2, St. Antony Road, Chembur, Mumbai, Maharashtra 400071, India

© 2026 Filesure India Private Limited. Data sourced from the Ministry of Corporate Affairs.

[](https://www.linkedin.com/company/filesure-in/)[](https://x.com/FileSure)[](https://www.instagram.com/filesure.in/)[](https://www.facebook.com/filesure)[mail](mailto:helpdesk@filesure.in)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 7 · 11:32:26</summary>

```text
Fetched https://api.filesure.in/portal/docs from a non-preapproved source (HTTP 200 OK, text/html, 29 characters).
<fetched-web-content>
    FileSure Developer Portal
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 8 · 11:32:27</summary>

```text
Fetched https://api.filesure.in/legal/terms.html from a non-preapproved source (HTTP 200 OK, text/html, 22327 characters).
<fetched-web-content>
  Terms of Service — FileSure API                   

[![FileSure](/assets/filesure-logo.png)](/)

[Products](/#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](/#faq)

[Log in](/portal/login) [Talk to sales](/contact.html) [Get your API key](/portal/signup)

menu

[Products](/#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](/#faq) [Log in](/portal/login) [Talk to sales](/contact.html) [Get your API key](/portal/signup)

[Home](/)chevron\_right Legalchevron\_right Terms of Service

Terms of Service
================

eventLast updated: 3 June 2026 play\_circleEffective: 3 June 2026

These terms govern your access to and use of the FileSure API — a REST API providing programmatic access to corporate-registry data sourced from the Ministry of Corporate Affairs (MCA) and other public sources. Please read them carefully before creating an API key.

On this page expand\_more

1.  [Introduction](#s1)
2.  [Definitions](#s2)
3.  [Eligibility](#s3)
4.  [Accounts and API keys](#s4)
5.  [Use of the API](#s5)
6.  [Access and availability](#s6)
7.  [Data accuracy](#s7)
8.  [Fees, wallet and GST](#s8)
9.  [Intellectual property](#s9)
10.  [Privacy and data protection](#s10)
11.  [Disclaimers and liability](#s11)
12.  [Termination and suspension](#s12)
13.  [Governing law and disputes](#s13)
14.  [Miscellaneous](#s14)
15.  [Contact](#s15)

1.Introduction
--------------

### 1.1 Overview

These Terms of Service ("Terms") constitute a legally binding agreement between you ("you", "your", "Customer" or "User") and **FileSure India Private Limited** ("Filesure", "we", "us" or "our"), governing your access to and use of the FileSure API and related developer portal, documentation, and dashboard (collectively, the "Services").

The Services provide programmatic access, over a REST API authenticated by API keys, to corporate data sourced from the Ministry of Corporate Affairs (MCA) V2 and V3 portals and other public sources — including company master data, associated directors, registered charges, statutory filings, downloadable documents, and extracted financial data.

By creating an account, generating an API key, or otherwise accessing or using any part of the Services, you expressly agree to be bound by these Terms, our [Privacy Policy](/legal/privacy.html), our [Refund & Cancellation Policy](/legal/refund.html), and any other policies incorporated herein by reference.

### 1.2 Acceptance of Terms

Your use of the Services signifies your acknowledgment that you have read, understood, and agree to comply with these Terms in their entirety. If you are accepting these Terms on behalf of a company or other legal entity, you represent that you have the authority to bind that entity. If you do not agree with any part of these Terms, you must not access or use the Services.

### 1.3 Modification of Terms

Filesure reserves the right to amend, modify, or update these Terms at any time. Material changes will be communicated through a conspicuous notice on the Services, the developer portal, or by direct communication where feasible. Continued use of the Services following such notice constitutes acceptance of the updated Terms. You are responsible for reviewing these Terms periodically.

2.Definitions
-------------

For the purposes of these Terms:

*   **"Services" / "API"** means the FileSure REST API, developer portal, dashboard, documentation, and any related tools provided by Filesure.
*   **"API Key"** means the secret credential (including live keys prefixed `fsk_live_` and test keys prefixed `fsk_test_`) issued to you to authenticate requests to the API.
*   **"Call" / "Request"** means a single API request made to an endpoint using your API Key.
*   **"Wallet"** means the prepaid balance, denominated in Indian Rupees (₹), held against your account and drawn down as you use billed endpoints.
*   **"Unlock"** means a billed action that initiates the retrieval or refresh of a specific company's or director's data and grants you access to it for the applicable period.
*   **"Sandbox"** means the test environment, accessed with a test API Key, which returns data only for a fixed whitelist of sample records and does not draw down the Wallet.
*   **"Personal Data"** means information relating to an identified or identifiable natural person, as defined under applicable data-protection laws.
*   **"Intellectual Property Rights" / "IPR"** means all copyrights, trademarks, patents, trade secrets, database rights, and other proprietary rights in any content or technology provided through the Services.
*   **"Third-Party Services"** means websites, portals, or services operated by entities other than Filesure, including the MCA and GST portals and payment gateways.
*   **"Force Majeure"** means events beyond Filesure's reasonable control, including natural disasters, war, terrorism, government action, labour disputes, or technical failures affecting service delivery.

3.Eligibility
-------------

### 3.1 User Eligibility

The Services are intended for individuals and entities legally competent to enter into binding contracts under applicable law. By accessing or using the Services, you represent and warrant that you:

*   are at least eighteen (18) years of age or have reached the age of majority in your jurisdiction;
*   have the legal capacity and authority to enter into and be bound by these Terms, including on behalf of any entity you represent;
*   are not prohibited or restricted by any applicable law, regulation, or order from using the Services.

### 3.2 Account and API Key Registration

Access to the API requires you to register an account and generate one or more API Keys. When registering, you agree to provide true, accurate, current, and complete information, and to keep it updated. Filesure may, at its sole discretion, refuse registration, suspend, or terminate accounts where eligibility criteria are not met, where information provided is false or misleading, or for any violation of these Terms.

4.Accounts and API Keys
-----------------------

### 4.1 Key Security

You are solely responsible for maintaining the confidentiality and security of your API Keys and account credentials. API Keys grant access to billed Services and must be treated as secrets — never embedded in client-side code, public repositories, or shared insecurely. You agree to notify Filesure immediately of any unauthorized use, suspected compromise, or loss of a key, and to rotate compromised keys promptly. Filesure shall not be liable for any loss or charges arising from your failure to safeguard your keys.

### 4.2 Responsibility for Usage

You are responsible for all activity conducted under your API Keys, including all charges drawn down from your Wallet, whether or not authorized by you. Multiple keys under a single account share one Wallet. You agree to use the Services in compliance with applicable laws and these Terms.

### 4.3 Account Termination

Filesure reserves the right to suspend, restrict, or terminate your account, keys, and access to the Services at its sole discretion, including for: violation of these Terms; fraudulent, abusive, or unlawful conduct; a Wallet balance insufficient to cover usage; or security concerns. Upon termination, your right to access the Services ceases immediately.

5.Use of the API
----------------

### 5.1 Permitted Use

Subject to your compliance with these Terms, you may use the API and the data it returns to build, operate, and improve your own applications, products, and internal systems. You agree to use the Services only for lawful purposes.

### 5.2 Prohibited Conduct

You shall not:

*   resell, redistribute, sublicense, or otherwise make available the raw API responses in bulk as a standalone data product, data feed, or as a substitute for the API, or use the Services to build a competing data API;
*   misrepresent the source of the data or remove, alter, or obscure any attribution, proprietary notices, or labels;
*   attempt to gain unauthorized access to any portion of the Services, other accounts, or connected systems, or interfere with or disrupt the integrity, security, or performance of the Services;
*   circumvent, disable, or exceed rate limits, usage quotas, billing, or any authentication mechanism;
*   use the Services to transmit malware or harmful code, or to engage in any unlawful, deceptive, defamatory, or infringing activity;
*   use the data in any manner that violates applicable laws, including data-protection, anti-spam, or telemarketing regulations.

### 5.3 Rate Limits and Fair Use

The Services are subject to rate limits and fair-use thresholds, which may be enforced and adjusted to protect availability for all customers. Filesure may throttle, suspend, or limit requests that materially exceed normal usage patterns or threaten the stability of the Services.

### 5.4 Intellectual Property in the Services

All software, trademarks, logos, documentation, database structure, and materials provided through the Services are owned by or licensed to Filesure and protected by applicable intellectual-property laws. Your use of the Services grants you no ownership rights in such materials beyond the limited licence in Section 9.

6.Access and Availability
-------------------------

### 6.1 Service Availability

Filesure strives to keep the Services available and performant, but does **not** guarantee uninterrupted, timely, secure, or error-free access. The Services are provided without any committed uptime, service-level agreement, or service credits unless separately agreed in a written enterprise contract signed by Filesure. Access may be suspended, restricted, or temporarily unavailable due to scheduled maintenance, technical upgrades, system failures, MCA or GST portal outages, third-party disruptions, or other events beyond Filesure's reasonable control.

### 6.2 Interruptions and Maintenance

Filesure may perform scheduled or unscheduled maintenance that could temporarily disrupt access. Where reasonably practicable, Filesure will provide advance notice of planned maintenance through the portal, status communications, or email.

### 6.3 Third-Party Dependencies

The Services depend on upstream government portals (including the MCA V2/V3 and GST portals) and other third-party systems that Filesure does not own or control. Filesure is not responsible for their availability, content, accuracy, or policies, and delays or failures originating from such sources are outside Filesure's control.

7.Data Accuracy and Updates
---------------------------

### 7.1 Source of Data

Filesure sources its data from official government repositories, including the MCA V2 and V3 portals and, where applicable, the GST portal via authorized GST Suvidha Providers, together with other authorized and publicly available sources. While Filesure endeavours to keep data accurate and current, it does not guarantee the completeness, accuracy, or timeliness of any data, owing to dependencies on third-party sources and technical limitations.

### 7.2 No Warranty on Accuracy

The data is provided "as is", without warranties of any kind, express or implied, including warranties of accuracy, reliability, completeness, or fitness for a particular purpose. Filesure expressly disclaims liability for any errors, omissions, inaccuracies, or delays arising from the original sources or technical constraints.

### 7.3 Responsibility for Verification

You acknowledge that information obtained through the Services should be independently verified before use in any legal, financial, lending, or business decision. Filesure shall not be liable for any damages, losses, or consequences resulting from reliance on inaccurate, incomplete, or outdated information.

8.Fees, Wallet and GST
----------------------

### 8.1 Prepaid Wallet

The Services operate on a prepaid model. You maintain a Wallet balance, denominated in Indian Rupees (₹), which is drawn down as you use billed endpoints and Unlocks. Per-endpoint pricing applicable to your account is shown on your dashboard and rate card and may be updated with notice through the portal.

### 8.2 Recharge and Payment

You may top up your Wallet through the authorized payment gateway made available on the platform (currently Zoho Payments). You agree to provide accurate, complete, and current payment information and authorize Filesure to charge the amounts you select. Minimum and maximum recharge amounts are shown in your dashboard.

### 8.3 Taxes (GST)

All fees are exclusive of taxes. Goods and Services Tax (GST) at the applicable statutory rate (currently 18%) is added to each Wallet recharge. A GST tax invoice is issued for each recharge to the billing details on your account. You are responsible for providing accurate billing and GSTIN details where you wish them reflected on the invoice.

### 8.4 Per-Call Billing

Charges for billed endpoints and Unlocks are deducted from your Wallet at the point of a successful response, to the paisa. **Failed calls are not charged** — requests that do not return a successful response do not draw down your Wallet. Sandbox (test-key) usage is never charged. Charges for successfully delivered calls and Unlocks are final and non-refundable except as set out in the [Refund & Cancellation Policy](/legal/refund.html).

### 8.5 Insufficient Balance

Billed requests require a sufficient Wallet balance. When your balance is insufficient to cover a request, that request is declined until you top up. Filesure may suspend or restrict access to billed Services where the balance is exhausted.

### 8.6 Changes to Fees

Filesure may modify pricing or introduce new charges upon reasonable prior notice through the platform or other communication channels. Continued use following the effective date of a price change constitutes acceptance.

9.Intellectual Property
-----------------------

### 9.1 Ownership

All content, materials, trademarks, logos, software, and database compilations made available through the Services are owned by or licensed to Filesure and protected under applicable intellectual-property laws and international treaties. Underlying public records remain in the public domain to the extent provided by law.

### 9.2 Licence Grant

Subject to your full compliance with these Terms, Filesure grants you a limited, non-exclusive, non-transferable, revocable licence to access the API and to use the data it returns within your own applications, products, and internal business operations.

### 9.3 Restrictions

Except as expressly permitted, you shall not, without Filesure's prior written consent:

*   reproduce, redistribute, or commercially exploit the raw API responses in bulk as a standalone dataset or competing data service;
*   reverse engineer, decompile, disassemble, or attempt to derive the source code or underlying technology of the Services;
*   remove, alter, or obscure any proprietary notices; or
*   use the Services in any manner that infringes third-party rights or violates applicable law.

10.Privacy and Data Protection
------------------------------

Your use of the Services is also governed by our [Privacy Policy](/legal/privacy.html), which describes how we collect, use, process, and protect Personal Data. By using the Services, you acknowledge that you have read and understood the Privacy Policy and consent to such processing in accordance with it and applicable law.

Filesure complies with applicable data-protection laws, including the Digital Personal Data Protection Act, 2023, and implements appropriate technical and organizational measures to safeguard Personal Data. You are independently responsible for ensuring that your own collection, storage, and use of data obtained through the Services complies with all laws applicable to you, including obtaining any consents required for your use case.

11.Disclaimers and Limitation of Liability
------------------------------------------

### 11.1 No Warranty

The Services and all data provided through them are offered on an "as is" and "as available" basis. Filesure expressly disclaims all warranties, whether express or implied, including warranties of accuracy, completeness, merchantability, fitness for a particular purpose, and non-infringement.

### 11.2 Limitation of Liability

To the fullest extent permitted by applicable law, Filesure and its affiliates, officers, directors, employees, agents, and licensors shall not be liable for any indirect, incidental, consequential, special, punitive, or exemplary damages, including loss of profits, data, goodwill, or business interruption, arising from or related to your use of or inability to use the Services. To the maximum extent permitted by law, Filesure's total aggregate liability arising out of or relating to the Services shall not exceed the total fees paid by you to Filesure for the Services in the three (3) months immediately preceding the event giving rise to the claim.

### 11.3 Indemnification

You agree to indemnify, defend, and hold harmless Filesure and its affiliates, officers, directors, employees, agents, and licensors from and against any claims, damages, liabilities, losses, costs, or expenses (including reasonable attorneys' fees) arising out of or related to your breach of these Terms, your violation of applicable law, or your misuse of the Services or the data obtained through them.

12.Termination and Suspension
-----------------------------

### 12.1 Grounds

Filesure may, at its sole discretion, suspend, restrict, or terminate your access to the Services, including your account and API Keys, without prior notice or liability, for reasons including: violation of these Terms, the Privacy Policy, or applicable law; fraudulent, abusive, or harmful conduct; non-payment or chargebacks; or security concerns including suspected unauthorized access.

### 12.2 Effects of Termination

Upon suspension or termination, your right to access and use the Services ceases immediately. Any unused Wallet balance is handled in accordance with the [Refund & Cancellation Policy](/legal/refund.html). Termination does not relieve you of obligations or fees accrued before termination, nor limit Filesure's rights or remedies under law or contract. Sections that by their nature should survive termination (including Intellectual Property, Disclaimers, Limitation of Liability, Indemnification, and Governing Law) shall survive.

13.Governing Law and Dispute Resolution
---------------------------------------

### 13.1 Governing Law

These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict-of-law principles. The courts located in Mumbai, Maharashtra, India shall have exclusive jurisdiction over any dispute arising out of or relating to these Terms or your use of the Services.

### 13.2 Dispute Resolution

In the event of any dispute, controversy, or claim, the parties shall first attempt to resolve the matter amicably through good-faith negotiation within a reasonable period.

### 13.3 Arbitration / Mediation

If the dispute cannot be resolved through negotiation within thirty (30) days, either party may submit the dispute to binding arbitration or mediation in Mumbai, Maharashtra, pursuant to the Arbitration and Conciliation Act, 1996 or any successor legislation. Proceedings shall be conducted in English, and any award or settlement shall be final, binding, and enforceable on the parties.

14.Miscellaneous
----------------

### 14.1 Force Majeure

Filesure shall not be liable for any failure or delay in performing its obligations due to causes beyond its reasonable control, including natural disasters, acts of government, terrorism, strikes, or technical failures.

### 14.2 Entire Agreement

These Terms, together with the Privacy Policy, the Refund & Cancellation Policy, and any other policies referenced herein, constitute the entire agreement between you and Filesure regarding the Services, superseding all prior agreements or understandings.

### 14.3 Severability

If any provision of these Terms is found invalid, illegal, or unenforceable, the remaining provisions shall remain in full force and effect.

### 14.4 Waiver

No waiver of any breach or default shall be deemed a waiver of any subsequent breach or default. Any waiver must be in writing and signed by an authorized representative of Filesure.

### 14.5 Assignment

You may not assign or transfer your rights or obligations under these Terms without Filesure's prior written consent. Filesure may assign or transfer its rights and obligations at its discretion.

15.Contact Information
----------------------

If you have questions, concerns, or requests regarding these Terms or your use of the Services, please contact:

FileSure India Private Limited

6th Floor, Rahimtoola House, Homji Street, Near Horniman Circle, Fort, Mumbai, Maharashtra 400001, India

Email: [helpdesk@filesure.in](mailto:helpdesk@filesure.in)

Phone: +91 8104946419

CIN: U62013MH2023PTC411571 · GSTIN: 27AAFCF6518C1ZT

![FileSure](/assets/filesure-logo.png)

The MCA company-registry data API, built for developers. Verified data, direct from source.

### Products

[Company](/#catalog) [Directors](/#catalog) [Charges](/#catalog) [Filings](/#catalog) [Extractions](/#catalog) [Refresh](/#catalog)

### Use Cases

[Lending & credit](/#usecases) [Due diligence & KYB](/#usecases) [Monitoring](/#usecases) [Data & research](/#usecases)

### Developers

[Docs](/portal/docs) [API reference](/portal/docs) [Changelog](/changelog.html) [Status](https://filesure-api.checkly-status-page.com) [Pricing](/pricing.html)

### Company

[About](/about.html) [Contact](/contact.html)

### Legal

[Terms](/legal/terms.html) [Privacy](/legal/privacy.html) [Refund](/legal/refund.html)

Filesure India Private Limited · GSTIN 27AAFCF6518C1ZT · CIN U62013MH2023PTC411571

Regd. office: Sambhaji Nagar No 2, St. Antony Road, Chembur, Mumbai, Maharashtra 400071, India

© 2026 Filesure India Private Limited. Data sourced from the Ministry of Corporate Affairs.

[](https://www.linkedin.com/company/filesure-in/)[](https://x.com/FileSure)[](https://www.instagram.com/filesure.in/)[](https://www.facebook.com/filesure)[mail](mailto:helpdesk@filesure.in)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 9 · 11:32:28</summary>

```text
Fetched https://api.filesure.in/data.html from a non-preapproved source (HTTP 200 OK, text/html, 8169 characters).
<fetched-web-content>
   FileSure API — Data & Coverage                   

[![FileSure](/assets/filesure-logo.png)](/)

[Products](/#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](/#faq)

[Log in](/portal/login) [Talk to sales S](/contact.html) [Get your API key K](/portal/signup)

menu

[Products](/#catalog) [Pricing](/pricing.html) [Docs](/portal/docs) [Data](/data.html) [FAQ](/#faq) [Log in](/portal/login) [Talk to sales](/contact.html) [Get your API key](/portal/signup)

Data & Coverage · synced daily

The whole Indian corporate  
registry, measured.
================================================

Every company, LLP, director, charge and filing the MCA holds — deduplicated, identity-resolved, and refreshed daily. Here's exactly what you get through the API.

3.58M+

Entities tracked

3.00M companies · 568K LLPs · 5.4K foreign cos

151M+

Filed documents

Statutory filings, charges & extracted financials

₹141T+

Authorised capital tracked

₹76T+ paid-up · total tracked, incl. struck-off

8.4M+

Directors

Resolved by DIN across every company they sit on

Live

Synced Aug 10, 2026

Newest registration: Aug 9, 2026 · refreshed daily

Freshness

Registered yesterday. Queryable today.
--------------------------------------

The newest company, LLP and foreign company in the API right now — with the CIN, so you can check us against the MCA register yourself.

corporate\_fareCompany

### EUROPEAN METALS INDIA PRIVATE LIMITED

U46620TS2026PTC220864

Registered **Sat 8 Aug** · in the API **Sun 9 Aug** Telangana

`GET /v1/companies/U46620TS2026PTC220864` content\_copy

[Verify on the MCA registerarrow\_forward](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)

handshakeLLP

### TORTA CRAFT LLP

ADA-9936

Registered **Sun 9 Aug** · in the API **Mon 10 Aug** Karnataka

`GET /v1/companies/ADA-9936` content\_copy

[Verify on the MCA registerarrow\_forward](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)

publicForeign company

### Stanford marine LLC

F07077

Registered **Sat 8 Aug** · in the API **Sun 9 Aug** Maharashtra

`GET /v1/companies/F07077` content\_copy

[Verify on the MCA registerarrow\_forward](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)

The MCA usually publishes a new registration the day after it is filed. Weekends are quieter, and some Saturdays and Sundays see none at all — so early in the week the newest entry here can still be from Friday.

### You're heading to the MCA register

This opens the Ministry of Corporate Affairs' Master Data Services on **mca.gov.in**. **MCA requires an account to view master data** — if you don't have one, you can register there for free.

You'll need this identifier once you're signed in:

`—` content\_copy

Cancel [Continue to MCA](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)

hubIdentity Intelligence

Find a company even by its former name or old CIN.
--------------------------------------------------

Companies rename, re-register and migrate CINs constantly — and most data vendors lose the thread. We resolve every alias, rotation and conversion back to the live entity, so a stale identifier in your system still finds the right company.

workspace\_premiumA resolution layer competitors don't have

3,808,271

CIN alias mappings — every old identifier resolved to today's entity

454,607

CIN rotations

255,602

Name changes

8,819

Entity conversions

355,234

Rename links

Coverage & Breadth

Wall-to-wall across India — and across time.
--------------------------------------------

Every state, every registrar, every industry classification, going back to before independence.

public

36

States & UTs

All of India

map

823

Districts

Nationwide reach

pin\_drop

23,740

Pincodes

Registered-office level

account\_balance

32

ROC offices

Every registrar

category

6,683

Industries (NIC)

Primary activity codes

history

164

Years of history

1863 → 2026

elderly

1863

Oldest company

Earliest CIN year on record

fiber\_new

2026

Newest company

Registered 2026-08-09

Company Composition

What the register is made of.
-----------------------------

Status and class across 3.58M tracked entities — active businesses alongside the full history of struck-off, amalgamated and dissolved companies.

### By status

Companies, by current MCA status

Active2,568,98972%

Strike Off869,95024%

Amalgamated38,8301.1%

Converted to LLP28,6320.8%

Under process of striking off26,0000.7%

Inactive for e-filing15,3890.4%

Dissolved (Liquidated)11,6670.3%

Under Liquidation8,1620.2%

Dormant under section 4552,3280.1%

### By class

How companies are structured

Private2,762,657

Public144,970

One Person Company (OPC)95,496

### Notable segments

Listed **8,873** Section 8 (non-profit) **83,334** Government **2,810** Foreign subsidiaries **23,307** Small companies **1,805,979**

Capital Distribution

From one-rupee shells to ₹100Cr+ giants.
----------------------------------------

Companies grouped by paid-up capital band. Totals cover all tracked entities, including struck-off ones.

₹100Cr+

5,730

₹10–100Cr

28,544

₹1–10Cr

142,133

₹10L–1Cr

387,139

₹1L–10L

1,892,186

< ₹1L

378,548

Zero capital

175,137

Growth & Momentum

India is registering companies faster than ever.
------------------------------------------------

The 2020s have already produced more new registrations than the entire 2010s — peaking with a record 2025.

320,841

Registered in 2025

1,069,872

2010s total

1,569,586

2020s so far (2020–26)

2025

Busiest year on record

### Newly registered companies per year

Active vs inactive companies, by year of registration · 1970 → 2025

databaseSource: MCA company master, pulled 2026-08-10.

Geography

Where India's companies are registered.
---------------------------------------

All 34 states & UTs by registered-office location — hover the map, or scan the ranked list.

ActiveTotal

databaseSource: MCA company master, pulled 2026-08-10 · Dadra & Nagar Haveli and Daman & Diu shown merged; Ladakh folded into Jammu & Kashmir; Sikkim filed under the West Bengal ROC.

Top Industries

What India builds.
------------------

Companies grouped into 15 themes from their primary NIC activity. Tile area = company count; hover any theme for its share and top codes.

ActiveTotal

databaseSource: MCA company master, pulled 2026-08-10 · themes derived from NIC descriptions.

Filings Depth

151 million documents, and counting.
------------------------------------

151,322,701

Total filed documents indexed

**54,699,847**Annual-return filings

**14,933,601**Filed in 2025

**14,123,764**Filed in 2024

### Most-filed forms

By document count, with what each form actually is

| Form | What it is | Volume | Documents |

| AOC-4 | Financial statements |  | 27,266,262 |
| ADT - 1 | Auditor appointment |  | 13,506,407 |
| MGT-7A | Annual return (small cos) |  | 13,055,583 |
| MGT-7 | Annual return |  | 12,618,637 |
| MGT-14 | Board resolutions |  | 10,765,823 |
| CHG-1 | Charge / loan registration |  | 9,514,786 |
| SPICE + Part B | Incorporation |  | 6,608,739 |

Source-of-truth data, refreshed every day.
------------------------------------------

Every field traces back to the Ministry of Corporate Affairs — deduplicated, identity-resolved, and yours through one API key.

account\_balanceSourced directly from the MCA syncRefreshed daily updateSynced 2026-08-10 fiber\_newNewest registration 2026-08-09 deblurCounts deduplicated

[Get your API key K](/portal/signup) [Read the docs D](/portal/docs)

![FileSure](/assets/filesure-logo.png)

Filesure India Private Limited · GSTIN 27AAFCF6518C1ZT · CIN U62013MH2023PTC411571

Regd. office: Sambhaji Nagar No 2, St. Antony Road, Chembur, Mumbai, Maharashtra 400071, India

© 2026 Filesure India Private Limited. Data sourced from the Ministry of Corporate Affairs. Counts as of 2026-08-10.

[Status](https://filesure-api.checkly-status-page.com)

[](https://www.linkedin.com/company/filesure-in/)[](https://x.com/FileSure)[](https://www.instagram.com/filesure.in/)[](https://www.facebook.com/filesure)[mail](mailto:helpdesk@filesure.in)
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 11:32:50 IST

## Summary

Two of the six requested pages failed (www.filesure.in/api-platform returned 403, sandbox-docs.readme.io returned 404). FileSure (api.filesure.in) is the only source I found with CIN/LLPIN company data, published prices and a free test tier. Sandbox pages do not show any MCA/CIN product. Both failures are permanent, so resending those URLs will fail the same way.

Pages read (final URLs):
- https://api.filesure.in/
- https://api.filesure.in/pricing.html
- https://api.filesure.in/portal/docs (returned only a title shell, see below)
- https://api.filesure.in/legal/terms.html
- https://api.filesure.in/data.html
- https://developer.sandbox.co.in/docs/subscription
- https://sandbox.co.in/pricing

## 1. https://api.filesure.in/ (HTTP 200, read)

- **Data returned:** `GET /v1/companies/:cin`. Documented fields include `data.cin`, `data.company`, `data.cinHistory`, `data.nameHistory`, `data.masterData.companyData.{companyName, companyType, classOfCompany, dateOfIncorporation, authorisedCapital, paidupCapital, companyStatus, whetherListedOrNot}`, `data.masterData.directorData`, `data.masterData.indexChargesData`, and `meta.priceChargedPaisa`. The sample on the home page has `"priceChargedPaisa": 150`, which is ₹1.50, not the ₹5 rate card. The API reference sample also shows 150.
- **Auth:** The home page example uses `Authorization: Bearer fsk_live_••••`. The embedded API reference uses the header `x-api-key: YOUR_SECRET_TOKEN`. These conflict and I could not resolve which is current.
- **Price:** "₹5 a call" for reads. Company unlock is ₹330 for one year.
- **Free tier:** "Sandbox is always free." Test keys (`fsk_test_…`) work on "a fixed whitelist of sample CINs and DINs." The site says "No credit card to start."
- **Rate limits:** Not published. The FAQ says "Exact published thresholds aren't finalised yet."
- **Freshness:** "Refreshed daily." Also: "We do not cache API responses." `GET /v1/companies/:cin/freshness` is free. `POST /v1/companies/:cin/update` costs ₹1.
- **Terms:** Prepaid INR wallet. "When your balance hits zero, requests are hard-blocked with a 402."
- **CIN/LLPIN validation:** The only rule documented is in the API reference: "21-char CIN, 6-char FCIN or 8-char LLPIN." The `idType` parameter takes `cin · fcin · llpin` and auto-detects when omitted.
- **Error codes:** The reference lists responses 200, 400, 401, 402, 403 and 404. The site says a full error-code table exists in the docs, but I could not read it (see below).
- **Links followed:** /pricing.html, /portal/docs, /legal/terms.html, /data.html.

## 2. https://www.filesure.in/api-platform (HTTP 403, failed)

The server returned 403 Forbidden. I did not retry. Nothing from this page is reported.

## 3. Linked docs and pricing pages (same host as item 1)

- **https://api.filesure.in/pricing.html (HTTP 200, read):**
  - Rate card: "Company master data `/v1/companies/:cin`: ₹5.00/ call." Director profile is ₹5.00. Company filings list is ₹5.00. Name→CIN resolve is ₹5.00.
  - Unlock: "Unlock a company … ₹330.00/ unlock." Director-contact unlock is ₹299.
  - Refresh: "One refresh per company per 24 hours, shared by everyone who asks." Costs ₹1.00.
  - Documents and extractions: ₹0.05 per call. Document download is also listed as ₹1.00 per call on the home page. These conflict.
  - "All prices in INR (₹), exclusive of GST — 18% GST is added at wallet recharge."
  - Failed calls: "Failed calls — 4xx and 5xx responses alike — carry no wallet deduction."
  - Rate limits: the Enterprise tier says "raised rate limits," with no numbers.
- **https://api.filesure.in/portal/docs (HTTP 200, not usable):** The body was only "FileSure Developer Portal" (29 characters). The API reference is JavaScript-rendered and I could not read it. Full error-code table, CIN regex and rate-limit header names are therefore unknown.
- **https://api.filesure.in/legal/terms.html (HTTP 200, read; last updated 3 June 2026):**
  - Section 5.2 prohibits reselling raw responses "in bulk as a standalone data product, data feed."
  - Section 5.3 says the Services are "subject to rate limits and fair-use thresholds."
  - Section 6.1: "does **not** guarantee uninterrupted" access and provides no uptime SLA.
  - Section 7.1: "does not guarantee the completeness, accuracy, or timeliness of any data."
  - Section 8.4: "Failed calls are not charged."
  - Section 8.6 lets pricing change "upon reasonable prior notice."
  - Section 11.2 caps liability at "the total fees paid by you … in the three (3) months" before the claim.
- **https://api.filesure.in/data.html (HTTP 200, read):** It shows "Synced Aug 10, 2026" and "Counts as of 2026-08-10." That is about four months before today (2026-12-29), so the page snapshot may be stale. Newest registration on the page is 2026-08-09. It states the CIN format only in the example "GET /v1/companies/U46620TS2026PTC220864" and an LLP example "ADA-9936." It contains no validation rules.
- **Not followed:** https://filesure-api.checkly-status-page.com (status page) and /changelog.html, /legal/refund.html, /legal/privacy.html, /contact.html. These are on the same host but were outside the four-page follow-up budget.

## 4. https://sandbox-docs.readme.io/reference/mca-company-master-data-api (HTTP 404, failed)

The server returned 404 Not Found. This is permanent, so I did not retry.

## 5. https://developer.sandbox.co.in/docs/subscription (HTTP 200, read)

- The page covers subscriptions only. It does not mention MCA, CIN or LLPIN data, and gives no prices.
- Subscription: "To access Sandbox APIs, you need an active subscription plan."
- Free trial: "14-day free trial" with "full platform access."
- Quota: "Successful requests (2xx) … consumed." "Client errors (4xx) … not consumed." "Server errors (5xx) … not consumed." "Unused quota does not carry forward to the next billing cycle."
- Overdraft: optional, charged "at the per-call rate defined in your subscription plan."
- Rate limits: none stated on this page.
- The page refers readers to https://sandbox.co.in/pricing for plans.

## 6. https://sandbox.co.in/pricing (HTTP 200, read)

- The fetched text has no plan names, plan prices, quota numbers or per-call rates. The FAQ answers are blank, so they are likely rendered by JavaScript. I cannot confirm any Sandbox plan price from what I read.
- Links present: "Start free trial" (https://accounts.sandbox.co.in/signup) and "Estimate your costs" (./tools/cost-calculator). The cost calculator was not fetched.
- The product list on the page covers KYC, Income Tax, TDS, GST, Digital Locker and Account Aggregator. It does not list MCA/company master data.
- **Conclusion:** I found no Sandbox product that returns company data by CIN/LLPIN, so no CIN validation rules or error codes for it.

## Gaps and conflicts to know about

- The API docs (portal/docs), the full error-code table and rate-limit numbers were not readable.
- The auth header differs between the home page (Bearer) and the API reference (x-api-key).
- The sample `priceChargedPaisa: 150` (₹1.50) does not match the ₹5 per-call rate.
- The document download price is ₹0.05 on the rate card but ₹1.00 on the home page.
- The data page snapshot is dated 10 August 2026.
