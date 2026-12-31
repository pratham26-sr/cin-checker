# Helper 5: Read OGD API tool documentation

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:30:20 IST to 29 December 2026, 11:31:18 IST |
| Contains | 7 tool calls |
| Agent ID | `agent-a303035a13984cc4e` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:30:20 IST

Fetch these pages about India's company master data on data.gov.in and third-party alternatives. Quote verbatim. Wanted: data.gov.in resource ID(s), endpoint format, exact field names, filter syntax for CIN, record count, data freshness, whether LLPs are included, key requirement, rate limits/sample key limits (do not reproduce any key itself), known reliability problems, prices, free tiers.
1. https://apify.com/automation-lab/india-ogd-company-registry-scraper.md
2. https://apify.com/civicdataforge/india-company-registry.md
3. https://apify.com/publicrows/mca-company-master
4. https://github.com/araystech/mca-data-api
5. https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/
6. https://surepass.io/faq/what-is-the-mca-data-api/
7. https://companydata.com/mca-api/
State which failed.

<details>
<summary>Tool call 1 · WebFetch: https://apify.com/automation-lab/india-ogd-company-registry-scraper.md · 11:30:22</summary>

**url:** `https://apify.com/automation-lab/india-ogd-company-registry-scraper.md`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://apify.com/civicdataforge/india-company-registry.md · 11:30:23</summary>

**url:** `https://apify.com/civicdataforge/india-company-registry.md`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://apify.com/publicrows/mca-company-master · 11:30:23</summary>

**url:** `https://apify.com/publicrows/mca-company-master`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://github.com/araystech/mca-data-api · 11:30:24</summary>

**url:** `https://github.com/araystech/mca-data-api`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/ · 11:30:24</summary>

**url:** `https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://surepass.io/faq/what-is-the-mca-data-api/ · 11:30:25</summary>

**url:** `https://surepass.io/faq/what-is-the-mca-data-api/`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Tool call 7 · WebFetch: https://companydata.com/mca-api/ · 11:30:25</summary>

**url:** `https://companydata.com/mca-api/`

**prompt:**

```text
Extract everything relevant: data.gov.in resource ID(s), endpoint format, exact field names, CIN filter syntax, record count, data freshness/last updated, whether LLPs are included, key requirement, rate limits or sample key limits (do not reproduce any API key), known reliability problems, prices, free tier. Quote exact snippets verbatim where important, keep quotes short.
```

</details>

<details>
<summary>Output of tool call 1 · 11:30:26</summary>

```text
The server returned HTTP 404 Not Found.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 2 · 11:30:33</summary>

````text
Fetched https://apify.com/civicdataforge/india-company-registry.md from a non-preapproved source (HTTP 200 OK, text/markdown, 23187 characters).
<fetched-web-content>
# India Company Data: MCA Search by Name, CIN, City & Industry (`civicdataforge/india-company-registry`) Actor

Know who you're dealing with in India. Search 3,738,721 companies and LLPs from the MCA register by name, CIN, city, state, industry or capital, and see insolvency notices, auctions and the LEI beside each one. Or list brand-new companies. India company data, no login needed.

- **URL**: https://apify.com/civicdataforge/india-company-registry.md
- **Developed by:** [Bryan](https://apify.com/civicdataforge) (community)
- **Category:** Get company registries & filings
- **Features:** Limited permissions
- **Stats:** 20 total users, 6 monthly users, 70.0% runs succeeded, 0 bookmarks
- **User rating**: No ratings yet

## Pricing

Pay per usage

This Actor is paid per platform usage. The Actor is free to use, and you only pay for the Apify platform usage, which gets cheaper the higher subscription plan you have.

Learn more: https://docs.apify.com/actors/store.md#pay-per-usage

## What's an Apify Actor?

An Actor is a serverless cloud program that runs on the Apify platform. It has two run modes.
In Batch mode, an Actor accepts a well-defined JSON input, performs an action which can take anything from a few seconds to a few hours,
and optionally produces a well-defined JSON output, datasets with results, or files in key-value store.
In Standby mode, an Actor provides a web server which can be used as a website, API, or an MCP server.

Apify vocabulary and the platform model are defined once, in the agent quickstart at https://apify.com/agents.md.

## How to integrate an Actor?

If asked about integration, you help developers integrate Actors into their projects.
You adapt to their stack and deliver integrations that are safe, well-documented, and production-ready.

Do not guess an integration path. Every one of them is in the agent quickstart at https://apify.com/agents.md: the Apify MCP server, Agent Skills with the Apify CLI, the JavaScript and Python clients, the REST API, and the account-free path for an agent with no human to sign in. It also carries the rule on stating cost before the first paid run.

For examples already wired to this Actor's own input schema, see the [API](#api) section below.

Each client library has reference documentation the quickstart does not restate: [JavaScript/TypeScript](https://docs.apify.com/api/client/js/docs.md) (`npm install apify-client`) and [Python](https://docs.apify.com/api/client/python/docs.md) (`pip install apify-client`).

# README

**Know who you're dealing with in India before you sign.** Look up a customer or supplier by name and see if the company is real, still active, and whether an insolvency notice has been filed. Or pull a fresh list of new companies while they are still choosing their bank, accountant and software.

**$1.50 per 1,000 companies from December 29, 2026**, so 500 new companies cost $0.75. Until then there is no price per company: you pay only Apify's own computing.

| Company | City | Registered | Paid-up capital | Insolvency notice |
|---|---|---|---|---|
| Razorpay Software Limited | Bangalore | May 24, 2013 | ₹8,675,369,260 | None |
| Gensol Electric Vehicles Private Limited | Pune | July 7, 2022 | ₹237,500 | December 24, 2026 |

**Why get it here**

- **You see what the register alone won't tell you.** The register can still say "Active" after insolvency has started. We put the notice right beside it.
- **New companies show up fast.** One registered this month is in the list as soon as it has an LEI.
- **You pay only for companies we find.** A name with no match costs nothing.

**Type a name, or pick a city and an industry, and press Start.** Every order comes as an Excel file with filters, a printable report you can save as PDF, and a CSV for your CRM.

**I'm Bryan, and I make CivicDataForge.** Need a place, a filter or a column you don't see? Tell me in the **Issues** tab.

### What you get

**3,738,721 Indian companies and LLPs from the MCA register**, with **insolvency and liquidation notices** (15,183 notices, read up to today), **auctions and tribunal outcomes**, and the **LEI**. Companies registered this month are in the list as soon as they have an LEI. No login, no API key.

- **Company**: registered name, CIN or LLPIN, status, class, category
- **Dates and place**: registration date, state, city, PIN code, registered office address, Registrar of Companies
- **Money**: authorized and paid-up capital in rupees
- **Industry**: the group in plain words, plus the official NIC code
- **Insolvency**: newest notice and its date, who asked for it, last day for claims, tribunal outcome, admitted claims, asset auctions, and the full history. A notice that was withdrawn or set aside says so. When the notice prints another name than the register, you see that name too
- **Listing and LEI**: listed or not, LEI number, its status and renewal date
- **Contacts**: website and company email (info@, support@ and the like), where an official directory or Wikidata prints them
- **Stock symbols and ISIN** of well-known listed companies, from Wikidata

### How to use it

1. Type part of a **company name**, or paste up to 5,000 **CINs**.
2. Or build a list: choose **cities, states, industries**, a registration date or a paid-up capital range. Several cities or states can be typed with commas between them.
3. **Only companies with** narrows the list to insolvency notices, companies looking for a buyer, auctions, contacts, listed companies or startups.
4. Set **Sort by**: newest companies first, or largest paid-up capital first.
5. Set **Maximum records**, up to 50,000, and press **Start**.
6. Download the table as Excel, CSV or JSON.

Bengaluru also finds Bangalore, Gurugram finds Gurgaon, and Odisha finds Orissa.

**You never pay for the same record twice.** If Apify has to restart an order, your maximum still holds, and any record that may have been lost on the way comes to you free in its own file, LAST-BATCH.csv.

### How much does it cost?

**No price per record until December 29, 2026**: until then you pay only Apify's own computing. After that, $1.50 per 1,000 records: 500 new companies cost $0.75. Insolvency and LEI columns are included. You pay only for companies that were found: a CIN or a name that is not valid or not found is named in the message, listed in `NOT-FOUND` and not charged. If a run is interrupted and started again, no company is saved or charged twice. Set a spending limit on the run and it stops there.

### Who uses it

- **Credit teams and lenders** checking customers for insolvency notices, claims and auctions
- **Sales teams** building lists of new or large companies by city and industry
- **Accountants, lawyers and company secretaries** looking for newly registered companies
- **Vendor and supplier checks**: is the company real, active, and registered where it says?
- **Investors** looking for companies and assets for sale
- **Data teams** adding CIN, status, LEI and address to their own list

### Coverage

Counted on December 25, 2026.

| What | How many | Read up to |
| --- | --- | --- |
| Companies and LLPs in the MCA register | 3,738,721 | register of October 13, 2026 |
| of these, still active | 2,651,199 | register of October 13, 2026 |
| Companies newer than the register, with an LEI | 887 | live, newest registered December 24, 2026 |
| Listed companies (CIN starts with L) | 9,358, of which 7,367 active | register of October 13, 2026 |
| Indian offices of foreign companies | 5,353 | register of October 13, 2026 |
| Companies with an insolvency or liquidation notice, outcome or claims list | 11,598 | live, newest notice December 24, 2026 |
| Companies with a notice in 2026 | 1,137 | live |
| Tribunal outcomes: plan approved, liquidation, closure | 5,238 | March 31, 2025 (closures: March 31, 2024) |
| Companies looking for a buyer | 2,283 | December 24, 2026 |
| Companies with assets put up for auction | 1,462 | December 24, 2026 |
| Companies with an LEI | 199,422 | live |
| Companies with a company email | 59 | December 25, 2026 |
| Companies with a website | 919 | December 25, 2026 |
| Companies with a stock symbol | 132, of which 56 with an ISIN | December 25, 2026 |
| Recognized startups | 11,307 | government list of October 2018 |

### FAQ

Short answers about freshness, contacts and limits.

#### How current is the data?

The register is the Ministry of Corporate Affairs' open edition of October 13, 2026; its newest company was registered on August 5, 2026. Everything after that comes from sources read during your run: new companies and LEI records from GLEIF, and notices from the insolvency board, which prints new ones every working day. Auctions, claims lists and tribunal outcomes are as of the days in the table above. The LEI is looked up for the first 1,000 companies of a run, or the first 5,000 when you tick the box.

#### What does an empty insolvency field mean?

That no notice on the board's lists, up to the day in `insolvency_checked_to`, could be tied to this company. The board printed 91 of its notices, most from 2017 to 2019, with no usable number and a name that fits no single company; they stand in the full insolvency list under the printed name. Where such a notice may mean one of several companies, or its name and number belong to two companies, `insolvency_unclear` tells you on each of them.

#### What if a company number is not in the register?

Then the row holds only what another listed source prints, and `source` names it. For 252 numbers that is the insolvency board, for 18 it is Wikidata (for example Bharti Airtel): website, stock symbol or ISIN, without a status. Another 214 are older numbers of companies that have a new one; `register_cin` gives the number to search. Counted on December 25, 2026.

#### Why is a company Active and in insolvency at the same time?

The register is older than the notice. For older notices the case may be over, so the row prints the notice, its date and the outcome, and leaves the judgment to you. If the company has a new name since then, `insolvency_name_on_notice` shows the printed one.

#### Does it include directors, phone numbers or emails?

No directors: the open register does not publish them. Emails, office phones and websites are shown for the companies counted above. An address in the name of one employee is left out.

#### How do you know a website belongs to the company?

From the company number or the LEI on its Wikidata page. Without those, the full name must fit one active company only, and the founding year, the legal form or the listing must agree as well. `wikidata_matched_by` says which it was.

#### How is the industry worked out?

From the industry code in the CIN. India changed its code list in 2023, so each company is read with the list for its year. LLPs carry no industry code, so industry filters return companies only.

#### Can I run it on a schedule or from an AI agent?

Yes. It works with Apify schedules, the API, Make, Zapier, n8n, Google Sheets and the Apify MCP server.

#### Do my older saved orders still work?

Yes, with one exception: an order that holds only stock symbols, ISINs or the exchange list stops with a message, because these are no search fields any more. Type the company name or its CIN; listed companies are in the register too..

#### Where does the data come from?

- [Company Master Data](https://www.data.gov.in/catalog/company-master-data), Ministry of Corporate Affairs, Government Open Data License of India
- [Insolvency and Bankruptcy Board of India](https://ibbi.gov.in/public-announcement): announcements, claims, outcomes, auctions, tribunal orders
- [GLEIF](https://www.gleif.org/): LEI records and companies newer than the register, CC0
- [IFSCA directory](https://ifsca.gov.in/DirectoryList): companies in GIFT City
- [Startup India](https://www.startupindia.gov.in/): startups recognized by October 2018
- [Wikidata](https://www.wikidata.org/): websites, stock symbols and ISIN, CC0

### Input examples

Technology companies registered in Bengaluru since July:

```json
{ "city": "Bengaluru", "industries": ["Technology & IT"], "registeredFrom": "2026-07-01", "maxRecords": 500 }
```

Every company with an insolvency notice since December 1:

```json
{ "noticeFrom": "2026-12-01", "maxRecords": 1000 }
```

Manufacturers in Gujarat with an insolvency case:

```json
{ "onlyWith": ["insolvency"], "state": "Gujarat", "industries": ["Manufacturing"], "maxRecords": 500 }
```

The 1,000 largest active companies in two states:

```json
{ "state": "Maharashtra, Gujarat", "status": "Active", "sortBy": "largest", "maxRecords": 1000 }
```

Check a list of customers or suppliers by CIN, with tribunal orders for those that have a case:

```json
{ "cins": ["L99999MH1992PLC066213", "L85110KA1981PLC013115"], "includeTribunalOrders": true }
```

### Output

One full row:

```json
{
  "company_name": "GENSOL ELECTRIC VEHICLES PRIVATE LIMITED",
  "cin": "U34100PN2022PTC212856",
  "status": "Active",
  "registered_on": "2022-07-07",
  "city": "Pune",
  "state": "maharashtra",
  "paidup_capital": 237500,
  "insolvency_notice": "Corporate Insolvency Resolution Process",
  "insolvency_notice_date": "2026-12-24",
  "insolvency_claims_until": "2027-01-05",
  "insolvency_applicant": "Vivriti Capital Limited",
  "lei": "894500E9CKDEAOMG0C43"
}
```

### Other CivicDataForge lists

- [Norway company leads](https://apify.com/civicdataforge/norway-company-evidence)
- [Sanctions and restricted party screening](https://apify.com/civicdataforge/cross-border-restricted-party-evidence)
- [US contractor license lookup and leads](https://apify.com/civicdataforge/contractor-license-lookup)

# Actor input Schema

## `nameContains` (type: `string`):

Part of the name is enough. Searches 3,738,721 companies and LLPs of the register, and newer ones that already have an LEI number.

## `cins` (type: `array`):

Up to 5,000 company numbers, one per line. Numbers that are not valid or not found are named in the message and not charged.

## `city` (type: `string`):

City of the registered office, for example Bengaluru. Several: Pune, Surat.

## `state` (type: `string`):

For example Maharashtra. Several: Karnataka, Delhi.

## `industries` (type: `array`):

Pick one or more. LLPs have no industry code, so they are left out.

## `registeredFrom` (type: `string`):

Only companies registered on or after this date, newest first. The register runs to August 5, 2026. Companies registered after that day are shown once they have an LEI number: 891 of them on December 25, 2026, read again in every run.

## `sortBy` (type: `string`):

Which companies come first.

## `maxRecords` (type: `integer`):

1 to 50,000. You pay per record.

## `registeredTo` (type: `string`):

Only companies registered on or before this date.

## `onlyWith` (type: `array`):

Leave empty for all companies. Insolvency lists start with the newest notice. Works together with name, state, city and industry.

## `noticeFrom` (type: `string`):

Only companies with a notice on or after this date. Notices of today are read live.

## `includeTribunalOrders` (type: `boolean`):

For up to 5 companies with an insolvency case, adds the newest tribunal orders with a link to each PDF. Takes about 10 seconds per company.

## `minPaidUpCapital` (type: `integer`):

10000000 is one crore.

## `maxPaidUpCapital` (type: `integer`):

Leave empty for no upper limit.

## `status` (type: `string`):

For example Active, Strike Off, Under CIRP, Under Liquidation or Amalgamated.

## `companyClass` (type: `string`):

Private, Public or One Person Company.

## `cin` (type: `string`):

21-character company number, for example L17110MH1973PLC019786.

## `companyNames` (type: `array`):

Up to 5,000 full registered names, one per line. Ltd or Limited, Pvt or Private: both are found. Names that are not found are listed and not charged.

## `companyNameExact` (type: `string`):

Exact official registered company-name filter.

## `industry` (type: `string`):

Read from the industry code in the CIN, using the right code list for the year. LLPs have no industry code, so they are left out.

## `roc` (type: `string`):

For example ROC Pune.

## `noticeTo` (type: `string`):

Only companies whose newest notice is on or before this date.

## `gleifCins` (type: `array`):

1 to 25 company numbers. You get the LEI (the company's worldwide number), its status now and the registered address, read live from GLEIF. You pay only for companies that have an LEI.

## `gleifNameContains` (type: `string`):

Searches 421,000+ Indian companies in the official LEI register, updated daily: 157,000+ private limited companies, LLPs, exporters and finance companies. You get the status now, CIN or LLPIN, LEI and registered address.

## `apiKey` (type: `string`):

Your own free key. Only needed to read the government's data live and to watch companies for changes. The LEI box below works without it.

## `category` (type: `string`):

The company category, written exactly as in the register.

## `includeLei` (type: `boolean`):

The first 1,000 companies of every search get their LEI, its status, renewal date and address without this box. Tick it for the first 5,000. Only an exact match of the company number counts.

## `maxConcurrency` (type: `integer`):

1 to 8. Choose a lower number if data.gov.in says your key asks too often.

## `portfolioBaseline` (type: `array`):

Up to 5,000 companies with the record_fingerprint from your earlier result. You get what changed (PORTFOLIO-REFRESH), how old each source is (SOURCE-VINTAGE), and the list as JSON and CSV. When filled, the box below is not used.

## `previousFingerprints` (type: `array`):

Copy cin and record_fingerprint from your last result: \[{"cin":"...","record_fingerprint":"..."}]. Each company found is then marked new, changed or unchanged. A company missing from the answer is not reported as removed.

## `onlyChanges` (type: `boolean`):

Leaves out companies that did not change. Needs the record codes from your last run.

## `evidencePackets` (type: `array`):

Adds what you hold about a company: basic details, directors, charges and filings. You confirm that you may use them. We do not open your sourceReference link, and the result marks them as supplied by you.

## `snapshotNameContains` (type: `string`):

Kept so saved tasks keep working. The fields at the top do the same search.

## `snapshotState` (type: `string`):

Kept so saved tasks keep working. The fields at the top do the same search.

## `snapshotClass` (type: `string`):

Kept so saved tasks keep working. The fields at the top do the same search.

## `snapshotStatus` (type: `string`):

Kept so saved tasks keep working. The fields at the top do the same search.

## `snapshotCins` (type: `array`):

Kept so saved tasks keep working. The fields at the top do the same search.

## Actor input object example

```json
{
  "nameContains": "Razorpay",
  "cins": [],
  "maxRecords": 25,
  "includeTribunalOrders": false,
  "companyNames": [],
  "gleifCins": [
    "L17110MH1973PLC019786"
  ],
  "includeLei": false,
  "maxConcurrency": 5,
  "portfolioBaseline": [],
  "previousFingerprints": [],
  "onlyChanges": false,
  "evidencePackets": [],
  "snapshotCins": []
}
```

# Actor output Schema

## `printableReport` (type: `string`):

Interactive searchable executive brief with 1-click Print / Save as PDF, KPI summary strip, and clickable phone/email/government verification links.

## `excel` (type: `string`):

Clean columns, filters and a heading that stays in view. Very large orders come as the spreadsheet only.

## `crmCsv` (type: `string`):

Clean, flat, spreadsheet-safe CSV ready for HubSpot, Salesforce, Excel, or Google Sheets (no nested JSON blobs).

## `results` (type: `string`):

No description

## `notFound` (type: `string`):

No description

## `runReceipt` (type: `string`):

No description

## `sourceVintage` (type: `string`):

No description

## `sourceVintageHtml` (type: `string`):

No description

## `portfolioRefresh` (type: `string`):

Includes next_baseline advancement delta and retained_baseline complete replacement preserving held and out-of-scope entries.

## `portfolioExportJson` (type: `string`):

No description

## `portfolioExportCsv` (type: `string`):

No description

## `gleifIdentity` (type: `string`):

Available when gleifCins is populated. No MCA status determination.

# API

You can run this Actor programmatically using our API. Below are code examples in JavaScript, Python, and CLI, as well as the OpenAPI specification and MCP server setup.

## JavaScript example

```javascript
import { ApifyClient } from 'apify-client';

// Initialize the ApifyClient with your Apify API token
// Replace the '<YOUR_API_TOKEN>' with your token
const client = new ApifyClient({
    token: '<YOUR_API_TOKEN>',
});

// Prepare Actor input
const input = {
    "nameContains": "Razorpay",
    "maxRecords": 25
};

// Run the Actor and wait for it to finish
const run = await client.actor("civicdataforge/india-company-registry").call(input);

// Fetch and print Actor results from the run's dataset (if any)
console.log('Results from dataset');
console.log(`💾 Check your data here: https://console.apify.com/storage/datasets/${run.defaultDatasetId}`);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
items.forEach((item) => {
    console.dir(item);
});

// 📚 Want to learn more 📖? Go to → https://docs.apify.com/api/client/js/docs

```

## Python example

```python
from apify_client import ApifyClient

# Initialize the ApifyClient with your Apify API token
# Replace '<YOUR_API_TOKEN>' with your token.
client = ApifyClient("<YOUR_API_TOKEN>")

# Prepare the Actor input
run_input = {
    "nameContains": "Razorpay",
    "maxRecords": 25,
}

# Run the Actor and wait for it to finish
run = client.actor("civicdataforge/india-company-registry").call(run_input=run_input)

# Fetch and print Actor results from the run's dataset (if there are any)
print(f"💾 Check your data here: https://console.apify.com/storage/datasets/{run.default_dataset_id}")
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)

# 📚 Want to learn more 📖? Go to → https://docs.apify.com/api/client/python/docs

```

## CLI example

```bash
echo '{
  "nameContains": "Razorpay",
  "maxRecords": 25
}' |
apify call civicdataforge/india-company-registry --silent --output-dataset

```

## MCP server setup

```json
{
    "mcpServers": {
        "apify": {
            "type": "http",
            "url": "https://mcp.apify.com/?tools=actors,docs,civicdataforge/india-company-registry,apify/web-fetch,apify/web-search"
        }
    }
}
```

The hosted server signs you in with OAuth on first connect, so no API token belongs in this config. Clients without OAuth support can send an `Authorization: Bearer <APIFY_API_TOKEN>` header instead, using a token from API & Integrations in Apify Console (https://console.apify.com/settings/integrations).

## OpenAPI specification

Download the OpenAPI definition: https://api.apify.com/v2/actors/P5CCMgThEnbdVFQ0P/builds/0w92aMmJ7k3v460AY/openapi.json

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 3 · 11:30:38</summary>

````text
Fetched https://apify.com/publicrows/mca-company-master from a non-preapproved source (HTTP 200 OK, text/markdown, 17097 characters).
<fetched-web-content>
# MCA Company Data & CIN Lookup – India Companies (`publicrows/mca-company-master`) Actor

Look up any Indian company or LLP by CIN or registered name in bulk, or list the official MCA register (3.7 million records, data.gov.in) by status, state, RoC or registration date: name, status, class, capital, NIC code, registered office. Official open data, no login.

- **URL**: https://apify.com/publicrows/mca-company-master.md
- **Developed by:** [PublicRows](https://apify.com/publicrows) (community)
- **Category:** Get company registries & filings
- **Features:** Limited permissions
- **Stats:** 10 total users, 6 monthly users, 94.4% runs succeeded, 0 bookmarks
- **User rating**: No ratings yet

## Pricing

from $14.40 / 1,000 companies returned

This Actor is paid per event. You are not charged for the Apify platform usage, but only a fixed price for specific events.
Since this Actor supports Apify Store discounts, the price gets lower the higher subscription plan you have.

Learn more: https://docs.apify.com/actors/store.md#pay-per-event

## What's an Apify Actor?

An Actor is a serverless cloud program that runs on the Apify platform. It has two run modes.
In Batch mode, an Actor accepts a well-defined JSON input, performs an action which can take anything from a few seconds to a few hours,
and optionally produces a well-defined JSON output, datasets with results, or files in key-value store.
In Standby mode, an Actor provides a web server which can be used as a website, API, or an MCP server.

Apify vocabulary and the platform model are defined once, in the agent quickstart at https://apify.com/agents.md.

## How to integrate an Actor?

If asked about integration, you help developers integrate Actors into their projects.
You adapt to their stack and deliver integrations that are safe, well-documented, and production-ready.

Do not guess an integration path. Every one of them is in the agent quickstart at https://apify.com/agents.md: the Apify MCP server, Agent Skills with the Apify CLI, the JavaScript and Python clients, the REST API, and the account-free path for an agent with no human to sign in. It also carries the rule on stating cost before the first paid run.

For examples already wired to this Actor's own input schema, see the [API](#api) section below.

Each client library has reference documentation the quickstart does not restate: [JavaScript/TypeScript](https://docs.apify.com/api/client/js/docs.md) (`npm install apify-client`) and [Python](https://docs.apify.com/api/client/python/docs.md) (`pip install apify-client`).

# README

## MCA Company Data & CIN Lookup – India Companies

Look up any Indian company or LLP by CIN or registered name in bulk, or list the official MCA register (3.7 million records, data.gov.in) by status, state, RoC or registration date: name, status, class, capital, NIC code, registered office. Official open data, no login.

### Who this is for

KYB and onboarding teams, lead-generation and market-research analysts, lenders, and anyone who needs India's official company register as rows: pull all active companies in a state or under one RoC, list every incorporation between two dates, or feed CINs into a CRM or an AI agent.

### Ready-made inputs

Paste one into the **JSON** tab of the input and press Start.

**Bulk CIN lookup.** Paste the CINs of your customers or vendors and get each company's current register entry.

```json
{"cins":"L85110KA1981PLC013115\nL22210MH1995PLC084781\nL65920MH1994PLC080618"}
```

**Lookup by company name.** Registered names, one per line; the legal ending (Limited, Private Limited, LLP) is optional.

```json
{"companyNames":"Tata Steel\nInfosys\nReliance Industries Limited"}
```

**Watch your customers or vendors for status changes.** Schedule this monthly (the register is refreshed about once a month): after the first run you receive a company again only when its status or capital changes.

```json
{"cins":"L85110KA1981PLC013115\nL22210MH1995PLC084781","onlyNewSinceLastRun":true,"feedName":"vendor-watch"}
```

**Active companies in one state.** The first 5,000 active companies registered in Karnataka.

```json
{"status":"Active","state":"karnataka","maxItems":5000}
```

**Companies registered in a date range.** Every company incorporated in a week (the register currently runs to 5 August 2026).

```json
{"status":"","from_date":"2026-07-28","to_date":"2026-08-05","maxItems":20000}
```

### Sample output

```json
{
  "cin": "U72900AP2022PTC121959",
  "name": "RIU SOLUTIONS PRIVATE LIMITED",
  "status": "Active",
  "roc": "ROC Vijayawada",
  "state": "andhra pradesh",
  "registration_date": "2022-06-15",
  "category": "Company limited by shares",
  "sub_category": "Non-government company",
  "class": "Private",
  "authorized_capital_inr": 1000000,
  "paidup_capital_inr": 100000,
  "listing_status": "Unlisted",
  "indian_or_foreign": "India",
  "nic_code": "NA",
  "industrial_classification": "Business Services",
  "registered_office_address": "H.No 5-80, 2nd Floor, Opp HP Petrol Bunk Bypass Road, Mylavaram,Mylavaram,Krishna,Andhra Pradesh,521230-India"
}
```

### What you get

One row per company. Every row also carries `_source` (attribution) and the recipe version.

| Field | Type |
| --- | --- |
| `cin` | string, always present |
| `name` | string, always present |
| `status` | string, always present |
| `roc` | string |
| `state` | string |
| `registration_date` | string |
| `category` | string |
| `sub_category` | string |
| `class` | string |
| `authorized_capital_inr` | number |
| `paidup_capital_inr` | number |
| `listing_status` | string |
| `indian_or_foreign` | string |
| `nic_code` | string |
| `industrial_classification` | string |
| `registered_office_address` | string |

**Daily feed.** Turn on `onlyNewSinceLastRun` and schedule the actor (for example every morning): each run then returns only rows it has not delivered to you before, and you pay only for those. Give each saved task its own `feedName`. The first run delivers everything it finds; later runs are usually a handful of rows. A row you already have comes back when its `status` or `paidup_capital_inr` or `authorized_capital_inr` changes, marked `_change: "changed"` with the field names in `_changed_fields`; new rows carry `_change: "new"`.

**Bulk CIN lookup.** Paste a list of CINs in `cins` and get one row per company with its current register entry: name, status, class, capital, RoC, registration date, NIC code and registered office. Useful for KYB checks and for enriching a customer or vendor list. 1,000 CINs take about 15 minutes and cost $2.50.

### Pricing

Pay per company: $0.0025 each ($2.50 per 1,000). The first 3 rows of every run are free, so you see real rows before you pay.

### How to run

1. Keep the defaults for the standard sample, or set the inputs (listed last, below).
2. Run. Results land in the dataset as JSON, CSV or Excel.
3. From code or an agent: call it through the API, or as an MCP tool via mcp.apify.com.

### Source and fair use

Data comes from Ministry of Corporate Affairs, via data.gov.in (GODL-India). The actor fetches public pages only, honours robots.txt, keeps a low request rate with an identified user agent, and returns structured facts, never copied text, images or reviews. No personal data of individuals is included.

### FAQ

**How fresh is the data?** Each run fetches live from the source.
**Can I get more fields?** Open an issue naming the field and where it appears at the source.
**Something broke?** Open an issue. Issues are answered within 12 hours.
**Found it useful?** A short review on this page helps other people find it, and tells us what to improve.

### Inputs

- `cins`: Look up specific companies: paste CINs or LLPINs, one per line or comma-separated (for example L17110MH1973PLC019786). Each is looked up directly in the register and the other filters are ignored, so struck-off and dissolved companies are returned too. A CIN the register does not hold returns no row and costs nothing. Leave empty to list companies by the filters below.
- `companyNames`: Look up companies by registered name, one per line (for example "Tata Steel" or "Infosys Limited"). The register matches whole names exactly, so each name is tried as typed and then with LIMITED, PRIVATE LIMITED and LLP added. A name that matches nothing returns no row and costs nothing; for a company you cannot find by name, use its CIN.
- `status`: Company status filter, exact value from the register: Active, Strike Off, Dissolved (Liquidated), Inactive for e-filing, Under Process of Striking Off, and others. Empty = all.
- `state`: State filter, lowercase as in the register (e.g. maharashtra, delhi, karnataka). Empty = all states.
- `roc`: Registrar of Companies filter, exact value (e.g. ROC Mumbai I, ROC Delhi, ROC Bangalore). Empty = all.
- `date`: One registration date, YYYY-MM-DD. For a range use from_date and to_date instead.
- `from_date`: Start of a registration-date range, YYYY-MM-DD. With to_date, the run walks one day at a time (new incorporations mode).
- `to_date`: End of the range, YYYY-MM-DD (inclusive). Registrations are present through 2026-08-05 at the time of writing; the Ministry refreshes the register roughly monthly.
- `sort`: Sort by registration date: asc or desc. Empty = register order. Note: a few source records carry impossible years (e.g. 9076); sorting desc surfaces them first.
- `limit`: Records per API page, 1 to 1,000 (default 100). Larger pages mean fewer requests; the source answers 1,000 rows in about 3 seconds.
- `api_key`: api_key (optional). Leave empty to use the actor's own credential.
- `onlyNewSinceLastRun`: Turn on for a scheduled feed: rows this actor already delivered to you in an earlier run with the same feed name are skipped and not charged, so every run returns only what is new or has changed (status, paidup_capital_inr, authorized_capital_inr; such rows carry \_change = changed). The first run delivers everything it finds.
- `feedName`: Name of the feed whose history "Only new since last run" compares against. Use a different name per saved task (for example laptop-feed, pune-projects) so feeds do not share history.
- `maxItems`: Stop after this many rows.

# Actor input Schema

## `cins` (type: `string`):

Look up specific companies: paste CINs or LLPINs, one per line or comma-separated (for example L17110MH1973PLC019786). Each is looked up directly in the register and the other filters are ignored, so struck-off and dissolved companies are returned too. A CIN the register does not hold returns no row and costs nothing. Leave empty to list companies by the filters below.

## `companyNames` (type: `string`):

Look up companies by registered name, one per line (for example "Tata Steel" or "Infosys Limited"). The register matches whole names exactly, so each name is tried as typed and then with LIMITED, PRIVATE LIMITED and LLP added. A name that matches nothing returns no row and costs nothing; for a company you cannot find by name, use its CIN.

## `status` (type: `string`):

Company status filter, exact value from the register: Active, Strike Off, Dissolved (Liquidated), Inactive for e-filing, Under Process of Striking Off, and others. Empty = all.

## `state` (type: `string`):

State filter, lowercase as in the register (e.g. maharashtra, delhi, karnataka). Empty = all states.

## `roc` (type: `string`):

Registrar of Companies filter, exact value (e.g. ROC Mumbai I, ROC Delhi, ROC Bangalore). Empty = all.

## `date` (type: `string`):

One registration date, YYYY-MM-DD. For a range use from_date and to_date instead.

## `from_date` (type: `string`):

Start of a registration-date range, YYYY-MM-DD. With to_date, the run walks one day at a time (new incorporations mode).

## `to_date` (type: `string`):

End of the range, YYYY-MM-DD (inclusive). Registrations are present through 2026-08-05 at the time of writing; the Ministry refreshes the register roughly monthly.

## `sort` (type: `string`):

Sort by registration date: asc or desc. Empty = register order. Note: a few source records carry impossible years (e.g. 9076); sorting desc surfaces them first.

## `limit` (type: `integer`):

Records per API page, 1 to 1,000 (default 100). Larger pages mean fewer requests; the source answers 1,000 rows in about 3 seconds.

## `api_key` (type: `string`):

api_key (optional). Leave empty to use the actor's own credential.

## `onlyNewSinceLastRun` (type: `boolean`):

Turn on for a scheduled feed: rows this actor already delivered to you in an earlier run with the same feed name are skipped and not charged, so every run returns only what is new or has changed (status, paidup_capital_inr, authorized_capital_inr; such rows carry \_change = changed). The first run delivers everything it finds.

## `feedName` (type: `string`):

Name of the feed whose history "Only new since last run" compares against. Use a different name per saved task (for example laptop-feed, pune-projects) so feeds do not share history.

## `maxItems` (type: `integer`):

Stop after this many rows.

## Actor input object example

```json
{
  "cins": "",
  "companyNames": "",
  "status": "Active",
  "state": "",
  "roc": "",
  "date": "",
  "from_date": "",
  "to_date": "",
  "sort": "",
  "limit": 100,
  "onlyNewSinceLastRun": false,
  "feedName": "default",
  "maxItems": 100
}
```

# Actor output Schema

## `rows` (type: `string`):

Dataset items, one per company (cin, name, status, roc, state, registration_date, category, sub_category, class, authorized_capital_inr, paidup_capital_inr, listing_status, indian_or_foreign, nic_code, industrial_classification, registered_office_address). Append ?format=csv or ?format=xlsx for other formats.

## `runSummary` (type: `string`):

Pages fetched, response classes, cost estimate and the quality-gate checks for this run.

# API

You can run this Actor programmatically using our API. Below are code examples in JavaScript, Python, and CLI, as well as the OpenAPI specification and MCP server setup.

## JavaScript example

```javascript
import { ApifyClient } from 'apify-client';

// Initialize the ApifyClient with your Apify API token
// Replace the '<YOUR_API_TOKEN>' with your token
const client = new ApifyClient({
    token: '<YOUR_API_TOKEN>',
});

// Prepare Actor input
const input = {
    "cins": "",
    "companyNames": "",
    "status": "Active",
    "state": "",
    "roc": "",
    "date": "",
    "from_date": "",
    "to_date": "",
    "sort": "",
    "limit": 100,
    "feedName": "default",
    "maxItems": 100
};

// Run the Actor and wait for it to finish
const run = await client.actor("publicrows/mca-company-master").call(input);

// Fetch and print Actor results from the run's dataset (if any)
console.log('Results from dataset');
console.log(`💾 Check your data here: https://console.apify.com/storage/datasets/${run.defaultDatasetId}`);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
items.forEach((item) => {
    console.dir(item);
});

// 📚 Want to learn more 📖? Go to → https://docs.apify.com/api/client/js/docs

```

## Python example

```python
from apify_client import ApifyClient

# Initialize the ApifyClient with your Apify API token
# Replace '<YOUR_API_TOKEN>' with your token.
client = ApifyClient("<YOUR_API_TOKEN>")

# Prepare the Actor input
run_input = {
    "cins": "",
    "companyNames": "",
    "status": "Active",
    "state": "",
    "roc": "",
    "date": "",
    "from_date": "",
    "to_date": "",
    "sort": "",
    "limit": 100,
    "feedName": "default",
    "maxItems": 100,
}

# Run the Actor and wait for it to finish
run = client.actor("publicrows/mca-company-master").call(run_input=run_input)

# Fetch and print Actor results from the run's dataset (if there are any)
print(f"💾 Check your data here: https://console.apify.com/storage/datasets/{run.default_dataset_id}")
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)

# 📚 Want to learn more 📖? Go to → https://docs.apify.com/api/client/python/docs

```

## CLI example

```bash
echo '{
  "cins": "",
  "companyNames": "",
  "status": "Active",
  "state": "",
  "roc": "",
  "date": "",
  "from_date": "",
  "to_date": "",
  "sort": "",
  "limit": 100,
  "feedName": "default",
  "maxItems": 100
}' |
apify call publicrows/mca-company-master --silent --output-dataset

```

## MCP server setup

```json
{
    "mcpServers": {
        "apify": {
            "type": "http",
            "url": "https://mcp.apify.com/?tools=actors,docs,publicrows/mca-company-master,apify/web-fetch,apify/web-search"
        }
    }
}
```

The hosted server signs you in with OAuth on first connect, so no API token belongs in this config. Clients without OAuth support can send an `Authorization: Bearer <APIFY_API_TOKEN>` header instead, using a token from API & Integrations in Apify Console (https://console.apify.com/settings/integrations).

## OpenAPI specification

Download the OpenAPI definition: https://api.apify.com/v2/actors/LqtQFtSOHWBf3Fayw/builds/evPLofW9b6icG9P6f/openapi.json

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 4 · 11:30:42</summary>

```text
Fetched https://github.com/araystech/mca-data-api from a non-preapproved source (HTTP 200 OK, text/html, 10573 characters).
<fetched-web-content>
                                                       GitHub - araystech/mca-data-api: Indian Company Master Data APIs · GitHub                                                           

[Skip to content](#start-of-content)   

  

     

Navigation Menu
---------------

[](/)

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Faraystech%2Fmca-data-api)

*   Products
    
    *   Platform
        
        *   [![](https://github.githubassets.com/assets/platform-025c223913033b6d.webp)![](https://github.githubassets.com/assets/platform-dark-5652b3fee35ced8b.webp)GitHubRepository hosting, code review, and collaboration](https://github.com/platform)
        *   [![](https://github.githubassets.com/assets/copilot-200a1ebea10c78ed.webp)![](https://github.githubassets.com/assets/copilot-dark-16171b0d3080e70f.webp)CopilotAI coding agent for tasks, projects, and automated work](https://github.com/features/copilot)
        
    *   Build & Ship
        
        *   [ActionsCI/CD and automation](https://github.com/features/actions)
        *   [Code QualityQuality analysis, fixes, and enforcement](https://github.com/features/code-quality)
        *   [CodespacesCloud development environments](https://github.com/features/codespaces)
        
    *   Secure
        
        *   [Code SecurityVulnerability detection and remediation](https://github.com/security/advanced-security/code-security)
        *   [Secret ProtectionSecret scanning and leak prevention](https://github.com/security/advanced-security/secret-protection)
        
    
    [All Features](https://github.com/features)
    
*   Developers
    
    *   Learn
        
        *   [Documentation](https://docs.github.com/en)
        *   [Training](https://learn.github.com/skills)
        *   [Certifications](https://learn.github.com/credentials)
        
    *   Build
        
        *   [Build with Copilot](https://github.com/features/ai)
        *   [Customize Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview)
        *   [Integrations](https://github.com/marketplace)
        
    *   Explore
        
        *   [Trending repos](https://github.com/trending)
        *   [GitHub Sponsors](https://github.com/open-source/sponsors)
        *   [Developer articles](https://github.com/resources/articles)
        
    *   Changelog
        
        *   [![](https://github.githubassets.com/assets/changelog-f3cfe2d3a6b4818b.webp)![](https://github.githubassets.com/assets/changelog-dark-8aa733db00350e61.webp)ChangelogYour source for the latest features, improvements, and fixes across GitHub products, all in one place.](https://github.blog/changelog/)
        
    
*   Businesses
    
    *   By Stage
        
        *   [Enterprises](https://github.com/enterprise)
        *   [Small and medium teams](https://github.com/team)
        *   [Startups](https://github.com/enterprise/startups)
        *   [Nonprofits](https://github.com/solutions/industry/nonprofits)
        
    *   By Industry
        
        *   [Healthcare](https://github.com/solutions/industry/healthcare)
        *   [Financial services](https://github.com/solutions/industry/financial-services)
        *   [Manufacturing](https://github.com/solutions/industry/manufacturing)
        *   [Government](https://github.com/solutions/industry/government)
        *   [See all industries](https://github.com/solutions/industry)
        
    *   Evaluate GitHub
        
        *   [Why GitHub](https://github.com/why-github)
        *   [Customer Stories](https://github.com/customer-stories)
        *   [Business insights](https://github.com/solutions/executive-insights)
        *   [Trust Center](https://github.com/trust-center)
        
    *   Add-ons
        
        *   [GitHub Advanced SecurityEnterprise-grade code security](https://github.com/security/advanced-security)
        *   [Copilot for businessEnterprise-grade AI features](https://github.com/features/copilot/copilot-business)
        *   [Premium SupportEnterprise-grade 24/7 support](https://github.com/enterprise/premium-support)
        
    
*   Resources
    
    *   Learn & Connect
        
        *   [Documentation](https://docs.github.com/en)
        *   [Resource center](https://github.com/resources)
        *   [Blog](https://github.blog/)
        *   [Events & webinars](https://github.com/resources/events)
        *   [Community Forum](https://github.com/orgs/community/discussions)
        *   [Customer Stories](https://github.com/customer-stories)
        *   [Integrations](https://github.com/marketplace)
        
    *   Support
        
        *   [Customer support](https://help.github.com/)
        *   [Training](https://learn.github.com/skills)
        *   [GitHub Status](https://www.githubstatus.com/)
        
    *   Company
        
        *   [About](https://github.com/about)
        *   [Partners](https://github.com/partners)
        *   [Changelog](https://github.blog/changelog/)
        
    *   GitHub Universe
        
        *   [![](https://github.githubassets.com/assets/universe-9af583553ea01049.webp)![](https://github.githubassets.com/assets/universe-9af583553ea01049.webp)GitHub UniverseThe event for developers, by developers — talks, workshops, and what’s next for GitHub.](https://githubuniverse.com/)
        
    
*   [Pricing](https://github.com/pricing)

Search/

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Faraystech%2Fmca-data-api)

[Sign up](/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E&source=header-repo&source_repo=araystech%2Fmca-data-api)

Appearance settings

You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert

            

1.  [araystech](/araystech)
2.  [mca-data-api](/araystech/mca-data-api)

Repository navigation
---------------------

*   [Code](/araystech/mca-data-api)
*   [Issues](/araystech/mca-data-api/issues)
*   [Pull requests](/araystech/mca-data-api/pulls)
*   [Actions](/araystech/mca-data-api/actions)
*   [Projects](/araystech/mca-data-api/projects)
*   [Security and quality](/araystech/mca-data-api/security)
*   [Insights](/araystech/mca-data-api/pulse)

More items

 [](/araystech/mca-data-api)

![araystech](https://avatars.githubusercontent.com/u/49581886?s=60&v=4)

**[mca-data-api](/araystech/mca-data-api)**

Public

*   [Notifications](/login?return_to=%2Faraystech%2Fmca-data-api)You must be signed in to change notification settings
*   [Fork0 (0)](/login?return_to=%2Faraystech%2Fmca-data-api)
*   [Star10 (10)](/login?return_to=%2Faraystech%2Fmca-data-api)You must be signed in to star a repository

About
-----

Indian Company Master Data APIs

### Resources

[Readme](#readme-ov-file)

[Activity](/araystech/mca-data-api/activity)

### Stars

**10** stars

### Watchers

**3** watching

### Forks

[**0** forks](/araystech/mca-data-api/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2Faraystech%2Fmca-data-api&report=araystech+%28user%29)

master

[Branches](/araystech/mca-data-api/branches)[Tags](/araystech/mca-data-api/tags)

[](/araystech/mca-data-api/branches)[](/araystech/mca-data-api/tags)

Go to file

Code

Open more actions menu

Latest commit
-------------

History
-------

[30 Commits](/araystech/mca-data-api/commits/master/)

[](/araystech/mca-data-api/commits/master/)30 Commits

Folders and files
-----------------

Name

Name

Last commit message

Last commit date

[PHP](/araystech/mca-data-api/tree/master/PHP "PHP")

[PHP](/araystech/mca-data-api/tree/master/PHP "PHP")

[Python](/araystech/mca-data-api/tree/master/Python "Python")

[Python](/araystech/mca-data-api/tree/master/Python "Python")

[Ruby](/araystech/mca-data-api/tree/master/Ruby "Ruby")

[Ruby](/araystech/mca-data-api/tree/master/Ruby "Ruby")

[README.md](/araystech/mca-data-api/blob/master/README.md "README.md")

[README.md](/araystech/mca-data-api/blob/master/README.md "README.md")

View all files

Repository files navigation
---------------------------

*   [README](#)

More items

mca-data-api
============

[](#mca-data-api)

Date: 25/12/2019 Indian Company Master Data APIs

Get Company Master Data from APIs via Compdata.in

API Documents Link: [https://compdata.in/api-docs/](https://compdata.in/api-docs/)

List of APIs:

Get CIN By Name : Request for CIN No. of company based on name of company.

Get DIN By Name : Request for DIN No. of Director based on Name and Date of Birth (Optional).

Get Master Data : Request Master Details, Index of Charges and Directors of Company based on CIN.

Get Director Data : Request History of Director's Company and their Appointment and resign date based on DIN.

Reuest To Generate SRN : For Downloading MCA search files, Request to generate SRN for Govt Fees.

Reuest To Download Files : For Downloading MCA search files, Request to Download.

Get CIN Parsing : Parsing Financial and Non Financial Data from the Forms downloaded from MCA Search APIs

Get CIN Tracking : Request for list of Documentats filed by Company to MCA (Public Documents) during the Lifetime.

Testing Sandbox URL: [http://compdatasandbox.96.lt/](http://compdatasandbox.96.lt/)

Data for Testing : [https://compdata.in/api-docs/#documenter-4](https://compdata.in/api-docs/#documenter-4)

About
-----

Indian Company Master Data APIs

### Resources

[Readme](#readme-ov-file)

[Activity](/araystech/mca-data-api/activity)

### Stars

**10** stars

### Watchers

**3** watching

### Forks

[**0** forks](/araystech/mca-data-api/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2Faraystech%2Fmca-data-api&report=araystech+%28user%29)

Releases
--------

Packages
--------

Contributors
------------

Languages
---------

Footer
------

[](https://github.com)© 2026 GitHub, Inc.

### Footer navigation

*   [Terms](https://docs.github.com/site-policy/github-terms/github-terms-of-service)
*   [Privacy](https://docs.github.com/site-policy/privacy-policies/github-privacy-statement)
*   [Security](https://github.com/security)
*   [Status](https://www.githubstatus.com/)
*   [Community](https://github.community/)
*   [Docs](https://docs.github.com/)
*   [Contact](https://support.github.com?tags=dotcom-footer)
*   Manage cookies
*   Do not share my personal information

You can’t perform that action at this time.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 6 · 11:30:47</summary>

````text
Fetched https://surepass.io/faq/what-is-the-mca-data-api/ from a non-preapproved source (HTTP 200 OK, text/markdown, 9370 characters).
<fetched-web-content>
---
description: It is an application programming interface that provides registered companies with information. Surepass offers MCA Data API to get accurate
title: What is the MCA Data API?
---

![search](https://surepass.io/wp-content/uploads/2024/11/search-icon-model.png) Search

![multiply](https://surepass.io/wp-content/uploads/2024/11/close-icon-search.png)

![close btn gray](https://surepass.io/wp-content/uploads/2024/11/close-btn-gray.svg)![close btn black](https://surepass.io/wp-content/uploads/2024/11/close-btn-black.svg)

![Email Icon](https://surepass.io/wp-content/uploads/2025/05/Popup-image-1-1-2.webp)

Get API Key

Our representative team will get in touch with you.

Your Name (required)  

Your Email (required)  

Mobile Number (required)  

What are you looking to accomplish? (required)  

For all updates & much more, mail on [contact@surepass.io](mailto:contact@surepass.io)

\*Terms and conditions apply.

We respect your privacy.

\*Terms and conditions apply.

We respect your privacy.

# MCA

![](https://surepass.io/wp-content/uploads/2025/01/FAQ-Blue-1.webp)

##### Still have any question?<br>Please contact our sales team

  
[Contact our support](https://surepass.io/contact-us/)

# What is the MCA Data API?

It is an application programming interface that provides registered companies with information. Surepass offers [MCA Data API](https://surepass.io/mca-data-apis-cin-din/) to get accurate information of companies and directors.  
  

## Related FAQs

### How to check the director master data in MCA?

You can manually check the director master data from the MCA portal for automated data use with Surepass MCA Data APIs.

### What Is CDM Copy of the MCA Data?

CDM is Corporate Data Management copy of the master data, which refers to a detailed report or dataset sourced from the Ministry of Corporate Affairs.

### How to View Company Master Data V3?

Just follow these steps to view the company Master Data V3:  
Visit MCA Portal > login > click on MCA service > MCA Master Data > click on V3 > enter company name > fill captcha and click on submit > get details.

### What Are V2 and V3 Documents in MCA?

V2 and V3 documents in MCA refer to filings made on two versions of the MCA21 portal: V2 is the older system that requires downloading and uploading offline forms, and V3 is the newer system where forms are filled out and submitted online with improved features and faster processing.  

### How to Change Company Master Data on MCA?

Log in to the MCA Portal > go to MCA Services > Select company E – Filing > Choose approval services > select Change Request Form > Enter the company details you want to change > attach supporting documents and file the form of the DSC.  

[View All FAQs](https://surepass.io/faqs/business-verification/mca/)

[![surepass-logo](https://surepass.io/wp-content/uploads/2025/05/surepass-Blue-logo-1-1.svg) ![surepass-logo](https://surepass.io/wp-content/uploads/2025/05/surepass-white-logo-1-2-1.svg)](https://surepass.io "logo")

Connect with Us

Unit No G-22, Ground floor, NDM-1,  
 Netaji Subhash Place, Pitampura, New Delhi,  
 North West Delhi. Delhi-110034  
  
[+91 9990690960](tel:+919990690960)

CIN : U72900DL2019PTC349962

ISO 27001:2013 Certified

## Follow Us

[![Facebook icon](https://surepass.io/wp-content/uploads/2024/10/Group-19183.svg)](https://www.facebook.com/Surepass.io/) [![Twitter icon](https://surepass.io/wp-content/uploads/2024/10/Group-19184.svg)](https://x.com/surepass_io) [![Linkdin icon](https://surepass.io/wp-content/uploads/2024/10/Group-19185.svg)](https://www.linkedin.com/company/surepass/) [![Youtube icon](https://surepass.io/wp-content/uploads/2024/10/Group-19186.svg)](https://www.youtube.com/@surepass3468)

[![G2 logo](https://surepass.io/wp-content/uploads/2026/06/g2-logo-black-white.webp)4.6 Read our reviews on G2](https://www.g2.com/sellers/surepass-technologies)

---

Products

- [Identity Verification](https://surepass.io/identity-verification/)
- [Business Verification](https://surepass.io/business-verification/)
- [Income Verification](https://surepass.io/income-verification/)
- [Video KYC](https://surepass.io/video-kyc/)
- [WhatsApp KYC](https://surepass.io/whatsapp-kyc/)
- [Superflow](https://surepass.io/superflow/)
- [SuperFIN](https://surepass.io/superfin/)
- [AI-Playground](https://surepass.io/ai-playground/)
- [DeepID](https://surepass.io/deepid/)
- [Suresign](https://surepass.io/suresign)

Industries

- [Fintech](https://surepass.io/id-verification-apis-for-fintech-companies/)
- [Staffing](https://surepass.io/id-verification-apis-for-staffing-and-recruitment/)
- [Trading](https://surepass.io/id-verification-for-trading-companies/)
- [Banks](https://surepass.io/id-verification-for-banks/)
- [Telecom](https://surepass.io/id-verification-apis-for-telecom-companies/)
- [NBFC](https://surepass.io/id-verification-for-nbfcs/)
- [Retail & E-commerce](https://surepass.io/business-id-verification-for-retail-e-commerce/)

Use Cases

- [Business Verification](https://surepass.io/business-verification/)
- [Identity Verification](https://surepass.io/identity-verification/)
- [Income Verification](https://surepass.io/income-verification/)
- [Video KYC](https://surepass.io/video-kyc/)

Company

- [About Us](https://surepass.io/about-us/)
- [Careers](https://surepass.io/careers/)
- [Contact Us](https://surepass.io/contact-us/)

Resources

- [Blogs](https://surepass.io/blog/)
- [Case Study](https://surepass.io/case-study/)
- [Awards](https://surepass.io/awards/)
- [Videos](https://surepass.io/videos/)

Resources

- [Blogs](https://surepass.io/blog/)
- [Case Study](https://surepass.io/case-study/)
- [Awards](https://surepass.io/awards/)
- [Videos](https://surepass.io/videos/)

Disclaimer: The images, graphics, and visual representations used on this page are for informational and illustrative purposes only. The content provided may become outdated over time; users are advised to refer to the official source or relevant authority for the latest and most accurate information.

---

## Copyright © 2026 Surepass Technologies. All rights reserved.

[Privacy Policy](https://surepass.io/privacy-policy/) | [Terms of Service](https://surepass.io/terms-of-service/)

```json
{"@context":"https:\/\/schema.org","@graph":[{"@type":"WebPage","@id":"https:\/\/surepass.io\/faq\/what-is-the-mca-data-api\/","url":"https:\/\/surepass.io\/faq\/what-is-the-mca-data-api\/","name":"What is the MCA Data API? - Surepass","isPartOf":{"@id":"https:\/\/surepass.io\/#website"},"datePublished":"2026-03-07T12:24:33+00:00","dateModified":"2026-06-16T13:45:53+00:00","description":"It is an application programming interface that provides registered companies with information. Surepass offers MCA Data API to get accurate","breadcrumb":{"@id":"https:\/\/surepass.io\/faq\/what-is-the-mca-data-api\/#breadcrumb"},"inLanguage":"en-US","potentialAction":[{"@type":"ReadAction","target":["https:\/\/surepass.io\/faq\/what-is-the-mca-data-api\/"]}]},{"@type":"BreadcrumbList","@id":"https:\/\/surepass.io\/faq\/what-is-the-mca-data-api\/#breadcrumb","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https:\/\/surepass.io\/"},{"@type":"ListItem","position":2,"name":"What is the MCA Data API?"}]},{"@type":"WebSite","@id":"https:\/\/surepass.io\/#website","url":"https:\/\/surepass.io\/","name":"Surepass","description":"Digital Identity Verification &amp; Income Verification","publisher":{"@id":"https:\/\/surepass.io\/#organization"},"potentialAction":[{"@type":"SearchAction","target":{"@type":"EntryPoint","urlTemplate":"https:\/\/surepass.io\/?s={search_term_string}"},"query-input":{"@type":"PropertyValueSpecification","valueRequired":true,"valueName":"search_term_string"}}],"inLanguage":"en-US"},{"@type":"Organization","@id":"https:\/\/surepass.io\/#organization","name":"Surepass Technologies","alternateName":"Surepass","url":"https:\/\/surepass.io\/","logo":{"@type":"ImageObject","inLanguage":"en-US","@id":"https:\/\/surepass.io\/#\/schema\/logo\/image\/","url":"https:\/\/surepass.io\/wp-content\/uploads\/2024\/11\/Copy-of-Surepass-logo-Png-Image.png","contentUrl":"https:\/\/surepass.io\/wp-content\/uploads\/2024\/11\/Copy-of-Surepass-logo-Png-Image.png","width":573,"height":435,"caption":"Surepass Technologies"},"image":{"@id":"https:\/\/surepass.io\/#\/schema\/logo\/image\/"},"sameAs":["https:\/\/www.facebook.com\/Surepass.io\/","https:\/\/x.com\/surepass_io"],"description":"Surepass Technologies is a digital identity verification platform purpose-built for India's financial services ecosystem. We help banks, NBFCs, and fintech companies digitize and automate customer onboarding through a comprehensive suite of KYC APIs — including Identity verification, Business verification, CKYC, and Video KYC.","email":"contact@surepass.io","telephone":"+91 9990690960","legalName":"Surepass Technologies Pvt. Ltd."}]}
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": {
    "@type": "Question",
    "name": "How to Find MCA Master Data?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "You can easily find companies’ master data from the MCA portal:\r\n\r\nVisit MCA Portal > View Company/LLP Master Data > Enter the company identification number or company name > get details. Also, get the data from Surereach."
    }
  }
}
```

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 5 · 11:30:47</summary>

```text
Fetched https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/ from a non-preapproved source (HTTP 200 OK, text/html, 23278 characters).
<fetched-web-content>
      Company Data API for India: Add GST and MCA Lookups to Your App for Free - SalaryBox                                                                     [Skip to main content](#content)

[SalaryBox](https://salarybox.in/ "SalaryBox")

[![SalaryBox Logo](https://salarybox.in/wp-content/uploads/2023/11/SalaryBox-logo-main-1.webp)](https://salarybox.in)

*   [Product](#)
    *   [Operations](https://salarybox.in/operations/)
    *   [Payroll](https://salarybox.in/payroll/)
    *   [HR and Skills](https://salarybox.in/hr-and-skills/)
    *   [Biometric Devices](https://salarybox.in/biometric-devices/)
*   [Pricing](https://salarybox.in/pricing/)
*   [Contact](https://salarybox.in/contact/)
*   [Company](#)
    *   [About Us](https://salarybox.in/about-us/)
    *   [Careers](https://salarybox.in/careers/)
*   [Resources](#)
    *   [Help Center](https://salarybox.in/resources/help-center/)
    *   [Guides](https://salarybox.in/resources/guide/)
    *   [Blogs](https://salarybox.in/blog/)
    *   [Free Tools](https://salarybox.in/free-tools/)
    *   [Glossary](https://salarybox.in/resources/glossary/)

X

[Sign In](https://links.salaryboxapp.com/header-sign-in-button)

[Start Free Trial](https://links.salaryboxapp.com/header-free-trial-button)

[Insights & Resources](https://salarybox.in/blog/category/insights-resources/)

[](//www.facebook.com/sharer/sharer.php?u=https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/ "Share on Facebook")

[](//x.com/intent/post?url=https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/ "Share on X")

[](https://pinterest.com/pin/create/link/?url=https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/ "Share on Pinterest")

[](https://www.linkedin.com/shareArticle?mini=true&url=https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/ "Share on LinkedIn")

Company Data API for India: Add GST and MCA Lookups to Your App for Free
========================================================================

December 24, 2026 [Shashank Yadav](https://salarybox.in/blog/author/shashank87cc9f270b/) [1 comment](https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/#comments)

Every B2B product in India ends up needing the same thing: type in a GSTIN, a CIN or a company name, and get back a clean, verified record. Billing software needs it to fill in the buyer’s address. A lending app needs it to check a borrower is real. A CRM needs it to stop sales reps typing company names five different ways. And AI agents need it to answer “who is this supplier?” without making things up.

This guide explains what a **company data API India** developers can actually use returns, why there’s no simple official API from GST or MCA, what the main providers charge, and how to make your first calls on the Business Graph API with 20 free calls a day.

**Quick answer: how do I get a company data API in India?**  
**1.** Decide what you need: verifying a known GSTIN or CIN, searching for businesses, or enriching a list. **2.** Pick a provider that covers both GST and MCA records, not just companies. Most Indian businesses are proprietorships that only appear in GST data.  
**3.** Create a free Business Graph account and an API key on its API page.  
**4.** Send the key in the X-API-Key header and call /api/v2/search, /business/{id} or /lookup/batch.  
**5.** Use your 20 free calls a day to test, then pay as you go at US$ 0.10 a pull.

### What is a company data API?

A company data API is a web service your code calls to look up a business and get structured data back, usually as JSON. In India, a good one brings together several public sources that otherwise each need their own website, CAPTCHA and login:

*   **GST registrations:** GSTIN, legal and trade name, status, registration date, constitution and place of business
*   **MCA records:** CIN or LLPIN, company class and status, capital, incorporation date and directors
*   **Other registrations:** Udyam, FSSAI and IEC numbers
*   **The web:** websites, listings, ratings, job openings and contact details

The API’s job is to join these into one record per business, so a GSTIN, a CIN and a website all point to the same company. For the business side of this, see [what company data enrichment is](https://salarybox.in/blog/what-is-company-data-enrichment-a-simple-guide-for-indian-small-businesses/).

### Is there an official GST or MCA API?

This is the first thing most developers check, and the answer explains why third-party APIs exist.

**Source**

**Official API?**

**What that means for you**

GST (GSTN)

Yes, but only through a GST Suvidha Provider (GSP)

GSTN’s public taxpayer-search API is published on its [developer portal](https://developer.gst.gov.in/apiportal/), but apps can’t call it directly. You need a licensed GSP, which acts as a gateway ([how GSPs work](https://help.quicko.com/portal/en/kb/articles/what-is-gsp-and-how-the-gsp-ecosystem-works)). It returns one GSTIN at a time and can’t search by name or location.

MCA

No public lookup API

The MCA portal works one company at a time behind a CAPTCHA, and often a sign-in.

data.gov.in

Yes, open data

The [RoC-wise company master data](https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data) is free to download or query, but it’s a periodic snapshot of companies only: no directors, no GST, no proprietorships.

So a free GST verification API or MCA API straight from the government doesn’t really exist for most teams. In practice, you either become (or contract) a GSP and stitch MCA data together yourself, or use a provider that has already done it.

### What an Indian company data API returns

Here’s what to expect from a full business record, using the fields the Business Graph API returns for one business as the example ([API guide](https://apps.compose1.ai/business_graph/api-guide)).

**Group**

**Fields**

**Typical use**

Identity

Business and legal names, GSTINs, CIN or LLPIN, PAN, KYC numbers (FSSAI, Udyam)

Match a customer or vendor to one record

GST details

Status, registration date, constitution, turnover slab, for every GSTIN

Verify a supplier before paying; fill in invoice details

Company record

Company type and status, capital, incorporation, ROC, directors (DIN)

Know-your-business checks, credit decisions

Location

Addresses, pincode, city, state, latitude and longitude

Territory planning, delivery, local search

Activity

Categories, products and services, HSN or SAC codes, industry

Segmenting leads, finding suppliers

Signals

Employee range, ratings, listing pages, job openings, website

Lead scoring, spotting growing businesses

Contacts

Phone numbers, emails, people (owners, directors, contact persons)

Sales outreach (only on keys with contact access)

Connections

Other businesses sharing a PAN, phone, email or website

Finding sister concerns and duplicate vendors

### What developers use it for

*   **GSTIN verification at checkout or onboarding:** check a buyer’s or vendor’s GSTIN is active and the legal name matches before you issue a tax invoice or release a payment.
*   **Auto-filling forms:** a user types a GSTIN or company name and your app fills the legal name, address and state.
*   **CRM and ERP enrichment:** add GSTIN, industry, size and website to every account, and merge duplicates. Our roundup of [company data enrichment tools for India](https://salarybox.in/blog/best-company-data-enrichment-tools-for-india-in-2026-free-and-paid/) compares the no-code options.
*   **Lead search:** a company search API lets you find businesses by category, product, city or pincode, for example “pharma distributors in 380015”.
*   **Lending and KYB:** confirm the business exists, how old it is, and who the directors are.
*   **AI agents:** give an assistant a reliable way to look up Indian businesses instead of guessing.

### Company data API in India: providers compared

Pricing models differ a lot: some sell annual packages, some charge per call, and most KYC vendors quote on request. These are the prices each vendor lists on its own site.

**Provider**

**Covers**

**Pricing (as listed, December 2026)**

**Good for**

[Business Graph](https://apps.compose1.ai/business_graph/pricing) (Compose1)

GST and MCA records plus web data for 30M+ businesses; search, lookup and batch

20 free API calls a day, then US$ 0.10 a pull, pay as you go, no subscription

Search plus verification in one API; startups and small teams

[Falcon eBiz](https://www.falconebiz.com/services/api_master.html)

MCA company and director data, GST verification, documents

Packages from ₹11,800 (company search), ₹15,000 (GST verification), ₹90,000 (CIN master data)

Teams that need MCA filings and documents in bulk

[GSTZen](https://gstzen.in/gst-validator-api-pricing-details)

GSTIN validation

₹3,500 a year for 5,000 calls, plus taxes

GST-only checks inside accounting tools

KYC platforms (for example [Cashfree](https://www.cashfree.com/gst-verification/), Signzy, Surepass)

GST, PAN, bank and identity verification

Mostly custom or enterprise pricing

Regulated onboarding flows that also verify people

data.gov.in

Company master data (companies and LLPs only)

Free

Bulk analysis where a periodic snapshot is enough

_Avoid tools that scrape the GST or MCA portals in bulk. They break whenever the portal changes, and you take on the risk of how the data was collected._

### How to choose a business data API for India

1.  **Coverage beyond companies.** India has a few lakh new companies a year, but most businesses are proprietorships and partnerships that only exist in GST records. An MCA-only API will miss them.
2.  **Search, not just lookup.** If you’ll ever need “find businesses like X in Y”, make sure the API searches by name, category, product and pincode, not only by GSTIN or CIN.
3.  **Batch calls.** Verifying thousands of vendors one call at a time is slow. Look for batch endpoints.
4.  **Freshness.** Ask how often GST status and company status are refreshed.
5.  **Pricing that fits your volume.** A free daily allowance and pay-as-you-go suit testing and small volumes; annual packages suit steady, high volumes.
6.  **Personal data handling.** Contact details are personal data under India’s Digital Personal Data Protection Act. Prefer providers that let you switch them off per key.
7.  **Documentation an agent can read.** Plain-Markdown docs and clear error codes save hours, for you and for AI coding tools.

### Getting started with the Business Graph API

Business Graph is a search across GST and company records for more than 30 million Indian businesses. Its API gives you the same data in JSON.

#### 1\. Get a key

Create a free account, open the API page in the portal and create a key (it starts with bg\_). Send it in the X-API-Key header on every call, never in the URL. The base URL is [https://apps.compose1.ai/business\_graph/api/v1](https://apps.compose1.ai/business_graph/api/v1), and free-text search uses /api/v2/search.

#### 2\. Know the main endpoints

**Call**

**What it does**

GET /api/v2/search?q=…

Free-text search: a name, GSTIN, PAN, CIN, pincode, HSN code, product or city, in any mix. 50 results a page, up to 5 pages

GET /api/v1/search

Search by separate fields: name, pincode, category, service (product or HSN/SAC), plus yes/no filters for website, GSTIN, phone and email

GET /api/v1/match and POST /match/batch

Check whether a business name (and pincode) is already in the graph; up to 100 names a call

GET /api/v1/business/{id}

The full record for one business

POST /api/v1/lookup/batch

Turn up to 100 CINs and GSTINs into business IDs in one call

GET /api/v1/lookup?pan=…

Businesses that share a PAN, CIN, GSTIN, phone, email or website

GET /api/v1/categories

The category names you can filter by

#### 3\. Make your first call

A free-text company search with curl:

curl -G “[https://apps.compose1.ai/business\_graph/api/v2/search&#8221](https://apps.compose1.ai/business_graph/api/v2/search&#8221); \\   -H “X-API-Key: $BG\_KEY” \\   –data-urlencode “q=pharma distributors in 380015”

Each result has a business\_id, name, pincode, city, state and categories, plus flags such as has\_gstin and has\_website. The understood field tells you how your query was read, for example as a category plus a pincode.

#### 4\. Use it as a GSTIN API: verify suppliers in bulk

A common job is checking a vendor list. First validate each GSTIN’s format and checksum locally (our free [GSTIN Validator and Decoder](https://salarybox.in/gstin-validator-decoder-check-gst-number-free-salarybox/) shows how the 15 characters work), then look the valid ones up in batches. In Python:

import os, time, requests  
  
BASE = “[https://apps.compose1.ai/business\_graph/api/v1&#8221](https://apps.compose1.ai/business_graph/api/v1&#8221);  
HEAD = {“X-API-Key”: os.environ\[“BG\_KEY”\]}  
  
gstins = \[“27AABCU9603R1ZM”, “29AAACI1681G1ZK”\]   # up to 100 per call  
ids = requests.post(BASE + “/lookup/batch”, headers=HEAD,  
                    json={“gstins”: gstins}).json()\[“gstins”\]  
  
for gstin in gstins:  
    if gstin not in ids:  
        print(gstin, “not found”)  
        continue  
    time.sleep(1)                       # one call a second  
    biz = requests.get(BASE + “/business/” + ids\[gstin\], headers=HEAD).json()  
    for g in biz.get(“gstins”, \[\]):  
        print(gstin, g)                 # legal name, status, registration date

Compare the legal name and status in each record with what the vendor gave you, and flag any GSTIN that’s cancelled, suspended or not found.

#### 5\. Follow the rules

*   **One call a second.** Wait for each reply, then one second, before the next call.
*   **Use match, not search, to check names.** Search is for browsing and costs far more on the server.
*   **Handle the errors.** 429 means wait the seconds in Retry-After; 402 means today’s free calls are used and you need credits; 503 means add a filter or retry in a minute.
*   **Contacts depend on the key.** Keys without contact access get the same records with phones and emails left out, and pii\_hidden set to true.
*   **Re-read the guide.** It changes; fetch the latest at /api/v1/guide, or the [Markdown version](https://apps.compose1.ai/business_graph/api-guide.md) that needs no key.

#### Use it in an AI agent

Large language models are bad at Indian company facts: they invent GSTINs and mix up similarly named firms. Giving an agent a real lookup tool fixes that. Business Graph publishes its whole [API guide as plain Markdown](https://apps.compose1.ai/business_graph/api-guide.md) and an [llms.txt](https://apps.compose1.ai/business_graph/llms.txt) index, so a coding assistant or agent can read the docs and write correct calls by itself. Compose1 also offers its apps, Business Graph included, as tools for AI assistants through its MCP connector.

A simple pattern: when the agent meets a company name, it calls /match with the name and pincode, opens the business with /business/{id}, and quotes the GSTIN and status from the record instead of from memory.

#### What it costs in practice

On Business Graph, a pull is an API call after your 20 free calls a day, a business’s emails and phone numbers (both together, once per business), or one filled row of an uploaded file. Each pull is US$ 0.10 ([pricing](https://apps.compose1.ai/business_graph/pricing)).

**Job**

**Rough calls**

**Rough cost**

Testing and building your integration

Under 20 a day

Free

Verifying 15 new vendors a day

About 15 detail calls a day

Free (within the daily 20)

Verifying a backlog of 1,000 vendors

10 batch calls plus about 1,000 detail calls

About US$ 100, once

Searching for leads in 20 pincodes

20 to 100 search calls

About US$ 2 to US$ 10

_These are estimates from the published pricing. Check the pricing page for what counts as a pull before you plan a large job._

#### Frequently asked questions

##### Is there a free company data API in India?

Yes, with limits. Business Graph gives 20 free API calls a day across GST and company records, and data.gov.in offers free bulk company master data. For higher volumes, Business Graph charges US$ 0.10 a pull with no subscription.

##### Is there a free GST verification API from the government?

GSTN publishes a public taxpayer-search API, but only licensed GST Suvidha Providers (GSPs) can call it. Most developers use a provider that already has access, rather than becoming a GSP.

##### Does MCA have an API?

Not a public lookup API. The MCA portal works one company at a time, and data.gov.in publishes a periodic company master data file without directors. Third-party APIs fill the gap.

##### What is a GSTIN API?

An API that takes a GSTIN and returns its registration details: legal and trade name, status, registration date, constitution and address. Business Graph returns these for every GSTIN on a business, along with the MCA record if there is one.

##### Can I search companies by pincode or industry through an API?

Yes. Business Graph’s /api/v2/search takes free text such as “textile exporters in Tiruppur” or a pincode, and /api/v1/search filters by category, product or HSN code and pincode.

##### How much does a company data API cost in India?

It ranges from free daily allowances to annual packages costing lakhs. As listed in December 2026, Business Graph is US$ 0.10 a pull after 20 free calls a day, GSTZen’s GST validator API starts at ₹3,500 a year, and Falcon eBiz packages start at ₹11,800.

##### Can I use a company data API with ChatGPT or Claude?

Yes. Give the assistant the API guide (Business Graph’s is plain Markdown) and a key kept on your server, or connect Compose1’s apps as MCP tools, so the assistant looks businesses up instead of guessing.

#### Start with 20 free calls today

You don’t need a sales call or an annual contract to find out if the data fits your product. Create an account, make a key and run your first search in five minutes. For one-off checks without code, the free [Company Details Finder](https://salarybox.in/company-details-finder-search-by-cin-gst-name-salarybox/) uses the same data.

### _Related_

![Unknown's avatar](https://secure.gravatar.com/avatar/3707ce9bae4dffb466ce8c2a2083539b6fa70b8c49396ed011b42f665d5586dd?s=120&d=mm&r=g)

##### [Shashank Yadav](https://salarybox.in/blog/author/shashank87cc9f270b/)

Post navigation
---------------

[Previous](https://salarybox.in/blog/how-to-find-competitors-in-your-area-a-free-competitor-analysis-for-small-businesses/)

[Next](https://salarybox.in/blog/how-to-find-companies-hiring-in-your-city-without-waiting-for-job-posts/)

### One comment

1.  ![Nikhil Sharma's avatar](https://secure.gravatar.com/avatar/1c478e4da63fc560b53bea067e0f14964539042611145d8428afd6573200efeb?s=62&d=mm&r=g)
    
    #### [Nikhil Sharma](https://stripio.org/ai-metadata-detector)
    
    [December 28, 2026 / 12:35 pm](https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/#comment-7394) [Reply](#comment-7394)
    
    Good walkthrough. Slightly related: if you build tools that take user-uploaded photos or documents (KYC, attendance selfies and so on), remember to strip EXIF/GPS metadata on the client before storing or forwarding. I have been using Stripio’s browser-side approach for that. It lists EXIF, XMP and C2PA fields and removes them without uploading the file, which is handy for privacy compliance.
    
    Loading...
    

### Leave a Reply [Cancel reply](/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/#respond)

Your email address will not be published. Required fields are marked \*

Comment \*

Name \* 

Email \* 

Website 

 Save my name, email, and website in this browser for the next time I comment.

 Notify me of follow-up comments by email.

 Notify me of new posts by email.

  

Δ 

#### Search

Search for:  

#### Categories

*   [Attendance Management](https://salarybox.in/blog/category/attendance-management/) (120)
*   [HR & Employee Management](https://salarybox.in/blog/category/hr-employee-management/) (98)
*   [Insights & Resources](https://salarybox.in/blog/category/insights-resources/) (286)
*   [Payroll & Compensation](https://salarybox.in/blog/category/payroll-compensation/) (58)
*   [Tax & Compliance](https://salarybox.in/blog/category/tax-compliance/) (55)

#### Recent posts

*   [
    
    How to Find Companies Hiring in Your City Without Waiting for Job Posts
    
    ](https://salarybox.in/blog/how-to-find-companies-hiring-in-your-city-without-waiting-for-job-posts/)
*   [
    
    Company Data API for India: Add GST and MCA Lookups to Your App for Free
    
    ](https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/)
*   [
    
    How to Find Competitors in Your Area: A Free Competitor Analysis for Small Businesses
    
    ](https://salarybox.in/blog/how-to-find-competitors-in-your-area-a-free-competitor-analysis-for-small-businesses/)

#### Tags

[Employee Management](https://salarybox.in/blog/tag/employee-management/) [Hr Management](https://salarybox.in/blog/tag/hr-management/) [Kpi](https://salarybox.in/blog/tag/kpi/) [Kra](https://salarybox.in/blog/tag/kra/) [Okr](https://salarybox.in/blog/tag/okr/) [Roster Management](https://salarybox.in/blog/tag/roster-management/) [Shift Management](https://salarybox.in/blog/tag/shift-management/) [Shift Scheduling](https://salarybox.in/blog/tag/shift-scheduling/)

[![Salarybox Logo](https://salarybox.in/wp-content/uploads/2025/06/logo-horizontal-1-1.png)](#)

Get end-to-end visibility of your employees with top-notch staff management software.

*   [](https://www.youtube.com/@salaryboxapp)
*   [](https://x.com/salaryboxapp)
*   [](https://www.linkedin.com/company/salaryboxapp/)
*   [](https://www.facebook.com/salaryboxapp/)
*   [](https://www.instagram.com/salaryboxapp)

### Company

*   [About Us](https://salarybox.in/about-us/)
*   [Store](https://store.salarybox.in/?utm_source=website&utm_medium=navigation&utm_content=menu)
*   [Pricing](https://salarybox.in/pricing/)
*   [Contact Us](https://salarybox.in/contact/)
*   [Careers](https://salarybox.in/careers/)

### Product

*   [Operations](https://salarybox.in/operations/)
*   [Payroll](https://salarybox.in/payroll/)
*   [HR & Skills](https://salarybox.in/hr-and-skills/)

### Resources

*   [Blogs](https://salarybox.in/blog/)
*   [Help Center](https://salarybox.in/resources/help-center/)
*   [Guides](https://salarybox.in/resources/guide/)
*   [Free Tools](https://salarybox.in/free-tools/)
*   [Glossary](https://salarybox.in/resources/glossary/)

© 2026 by Cresce Technology Private Limited. All rights reserved.

*   [Terms and conditions](https://salarybox.in/terms-and-conditions/)
*   [Privacy policy](https://salarybox.in/privacy-policy/)
*   [Refund & Cancellations](https://salarybox.in/refund-and-cancellation-policy/)

         

[

Sign Up Now



](https://links.salaryboxapp.com/exit-journey-web-popup-correct)

                   

%d
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 7 · 11:30:47</summary>

```text
The server returned HTTP 429 Too Many Requests.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

### Helper · 29 December 2026, 11:31:18 IST

**Failed fetches (2 of 7):**
- **#1** `https://apify.com/automation-lab/india-ogd-company-registry-scraper.md` returned **HTTP 404**. Retrying the same URL would fail the same way, so nothing from this page is covered.
- **#7** `https://companydata.com/mca-api/` returned **HTTP 429 Too Many Requests**, with no Retry-After shown. I did not retry it. Nothing from this page is covered.

**Cross-cutting findings:** None of the five readable pages gives a numeric data.gov.in resource ID or a data.gov.in endpoint. The only data.gov.in references are a catalog path and a resource slug, both listed below. Five of the pages are third-party products selling access, so their prices and counts are vendor claims. Pages 2, 3, 5 and 6 were flagged as non-preapproved sources, so quotes are kept short and most of the text is paraphrased. The "verbatim" request is only partly met for that reason.

**2. civicdataforge/india-company-registry (Apify, HTTP 200)**
- **data.gov.in:** links to `https://www.data.gov.in/catalog/company-master-data` (Ministry of Corporate Affairs). No resource ID given.
- **Format:** Apify actor input/output. Named inputs: `cin` (string, "21-character company number, for example L17110MH1973PLC019786"), `cins` (array, up to 5,000), `status`, `state`, `city`, `industries`, `registeredFrom`/`registeredTo`, `maxRecords`. Output is JSON, CSV or Excel.
- **Output fields:** `company_name`, `cin`, `status`, `registered_on`, `city`, `state` (lowercase, e.g. "maharashtra"), `paidup_capital`, `insolvency_notice`, `insolvency_notice_date`, `insolvency_claims_until`, `insolvency_applicant`, `lei`. Other fields named in the FAQ include `register_cin`, `insolvency_unclear`, `wikidata_matched_by` and `record_fingerprint`.
- **Record count:** 3,738,721 companies and LLPs, from the register of October 13, 2026, counted December 25, 2026.
- **Freshness:** the register is the October 13, 2026 edition, and its newest company was registered August 5, 2026. Newer companies come from GLEIF (LEI records). Insolvency notices are read live.
- **LLPs:** included. The page says LLPs "carry no industry code", so industry filters return companies only.
- **Key:** no login or key needed. An optional `apiKey` input is "Only needed to read the government's data live and to watch companies for changes."
- **Rate limits:** no figure. `maxConcurrency` is 1 to 8, and the input text says to lower it "if data.gov.in says your key asks too often."
- **Reliability:** 70.0% of runs succeeded (20 total users, 6 monthly). The FAQ says 91 insolvency-board notices have no usable number or name.
- **Prices:** "$1.50 per 1,000 companies from December 29, 2026", so $0.75 per 500. Before that date there is no per-record charge, only Apify compute.
- **Free tier:** the actor is free to use. You pay Apify platform usage only.

**3. publicrows/mca-company-master (Apify, HTTP 200)**
- **data.gov.in:** the README says data comes "via data.gov.in (GODL-India)". No resource ID given.
- **Format:** Apify actor. Inputs: `cins` (string, one per line or comma-separated, e.g. L17110MH1973PLC019786), `companyNames`, `status`, `state`, `roc`, `date`, `from_date`, `to_date`, `sort`, `limit` (1 to 1,000, default 100), `maxItems`. Output: JSON, CSV or XLSX via `?format=`.
- **Output fields:** `cin`, `name`, `status`, `roc`, `state`, `registration_date`, `category`, `sub_category`, `class`, `authorized_capital_inr`, `paidup_capital_inr`, `listing_status`, `indian_or_foreign`, `nic_code`, `industrial_classification`, `registered_office_address`. Feed rows also carry `_change` and `_changed_fields`.
- **CIN lookup:** the `cins` input is looked up directly, and "the other filters are ignored, so struck-off and dissolved companies are returned too."
- **Record count:** "3.7 million records", no exact figure.
- **Freshness:** registrations run "through 2026-08-05 at the time of writing". The README says the Ministry "refreshes the register roughly monthly". It also says "Each run fetches live from the source", which conflicts with that.
- **LLPs:** included. `cins` accepts "CINs or LLPINs".
- **Key:** no login. `api_key` is optional, and leaving it empty uses "the actor's own credential."
- **Rate limits:** no figure. The README says the actor "keeps a low request rate with an identified user agent." `limit` is 1 to 1,000 per page, and 1,000 CINs take "about 15 minutes".
- **Reliability:** 94.4% of runs succeeded (10 total users, 6 monthly). The README notes "a few source records carry impossible years (e.g. 9076)."
- **Prices:** the header says "from $14.40 / 1,000 companies returned", but the README says "$0.0025 each ($2.50 per 1,000)". These conflict, so check the live pricing page before relying on either number.
- **Free tier:** "The first 3 rows of every run are free."

**4. github.com/araystech/mca-data-api (HTTP 200)**
- This is a README dated 25/12/2019 for APIs from **compdata.in** (docs at compdata.in/api-docs, not fetched). It is not a data.gov.in client.
- **Endpoints named:** Get CIN By Name, Get DIN By Name, Get Master Data (by CIN), Get Director Data (by DIN), SRN generation, document download, CIN parsing, CIN tracking. A sandbox is listed at a free-host domain (compdatasandbox.96.lt).
- **Not in the README:** record count, freshness, LLP coverage, field names, keys, rate limits, reliability, prices or free tier.
- The repo has 10 stars and 0 forks. The PHP, Python and Ruby folders were not read.

**5. salarybox.in blog (HTTP 200, dated December 24, 2026)**
- This is a vendor comparison page promoting Compose1's Business Graph API.
- **data.gov.in:** links the resource slug `registrars-companies-roc-wise-company-master-data` (not fetched). The article calls it "a periodic snapshot of companies only: no directors, no GST, no proprietorships."
- **Business Graph endpoints:** `GET /api/v2/search?q=…`, `POST /api/v1/lookup/batch` (up to 100 CINs and GSTINs, returns business IDs), `GET /api/v1/business/{id}`. The key goes in an `X-API-Key` header and starts with `bg_`.
- **Record count:** "30M+ businesses" across GST and company records, not company records alone.
- **Freshness:** not stated.
- **LLPs:** the identity fields include "CIN or LLPIN".
- **Rate limits:** the vendor advises "One call a second." Error codes: 429 (wait the Retry-After seconds), 402 (free calls used up), 503.
- **Reliability:** no figures.
- **Prices (as listed by the vendor, not verified):** Business Graph "US$ 0.10 a pull" after "20 free API calls a day", no subscription. Falcon eBiz packages "from ₹11,800 (company search), ₹15,000 (GST verification), ₹90,000 (CIN master data)". GSTZen "₹3,500 a year for 5,000 calls" (GST only). Surepass and Cashfree are "custom or enterprise pricing".
- **Free tier:** 20 Business Graph calls a day.

**6. surepass.io/faq (HTTP 200)**
- This is a thin FAQ. It says Surepass "offers MCA Data API to get accurate information of companies and directors", and points to `surepass.io/mca-data-apis-cin-din/` (not fetched).
- **Key:** via a "Get API Key" form where "Our representative team will get in touch with you", so access is through sales.
- **Not stated:** data.gov.in resource, endpoints, fields, record count, freshness, LLPs, rate limits, reliability, prices or free tier.
- The page says the G2 rating is 4.6, which is the vendor's own claim.

**Failed or not covered**
- #1 (HTTP 404) and #7 (HTTP 429) are permanent failures, as described above.
- The data.gov.in resource IDs, the field names and the CIN filter syntax are only known from the non-data.gov.in pages. The official data.gov.in endpoint was not fetched, so no official endpoint format is verified.
