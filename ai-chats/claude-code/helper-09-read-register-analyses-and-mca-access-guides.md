# Helper 9: Read register analyses and MCA access guides

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:51:31 IST to 29 December 2026, 11:52:30 IST |
| Contains | 7 tool calls |
| Agent ID | `agent-ab152218c4941266c` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:51:31 IST

Fetch and quote verbatim the relevant parts:
1. https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b — any CIN state/type codes seen in new registrations (OD/OR, TS/TG, UT/UR, CT/CG), data source
2. https://simplysetup.com/guides/where-indias-companies-are-registered/ — same, plus state code comments
3. https://myhq.in/blog/cin-number — state codes, code changes
4. https://protax.co.in/guide/new-roc-jurisdictions-2026-company-llp-mapping — effect on CIN/LLPIN, official notification cited
5. https://vaaya.ai/blog/mca-master-data — login, captcha, API, terms on automated access
6. https://www.corplawupdates.in/updates/mca-master-data-company-check-guide — login, captcha, API
7. https://ofinlegal.com/tools-calculators/cin-llpin-lookup/ — the exact sentence about MCA not having published a CIN specification, and its full validation rules
Give page dates and say which failed.

<details>
<summary>Tool call 1 · WebFetch: https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-ty… · 11:51:33</summary>

**url:** `https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b`

**prompt:**

```text
Report the page date/publish date. Quote verbatim any CIN state/type codes seen in new registrations (OD/OR, TS/TG, UT/UR, CT/CG and any others), with surrounding sentence. Report the data source named on the page, and quote verbatim the sentence(s) naming it.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://simplysetup.com/guides/where-indias-companies-are-registered/ · 11:51:33</summary>

**url:** `https://simplysetup.com/guides/where-indias-companies-are-registered/`

**prompt:**

```text
Report the page date. Quote verbatim any CIN state/type codes (OD/OR, TS/TG, UT/UR, CT/CG and others) with surrounding sentence, including any state code comments. Report the data source named on the page, quoting the sentence.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://myhq.in/blog/cin-number · 11:51:34</summary>

**url:** `https://myhq.in/blog/cin-number`

**prompt:**

```text
Report the page date. Quote verbatim the state codes listed and any text about code changes (e.g., OR/OD, TG/TS, UR/UT, CG/CT or others), with surrounding sentences.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://protax.co.in/guide/new-roc-jurisdictions-2026-company-llp-mapping · 11:51:34</summary>

**url:** `https://protax.co.in/guide/new-roc-jurisdictions-2026-company-llp-mapping`

**prompt:**

```text
Report the page date. Quote verbatim what the page says about the effect on CIN and LLPIN from new ROC jurisdictions, and name the official notification/circular/gazette it cites with exact reference and date as written.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://vaaya.ai/blog/mca-master-data · 11:51:35</summary>

**url:** `https://vaaya.ai/blog/mca-master-data`

**prompt:**

```text
Report the page date. Quote verbatim anything about login requirements, captcha, API access, and terms of service on automated access/scraping of MCA master data.
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://www.corplawupdates.in/updates/mca-master-data-company-check-guide · 11:51:35</summary>

**url:** `https://www.corplawupdates.in/updates/mca-master-data-company-check-guide`

**prompt:** `Report the page date. Quote verbatim anything about login requirements, captcha, and API access to MCA master data.`

</details>

<details>
<summary>Tool call 7 · WebFetch: https://ofinlegal.com/tools-calculators/cin-llpin-lookup/ · 11:51:36</summary>

**url:** `https://ofinlegal.com/tools-calculators/cin-llpin-lookup/`

**prompt:**

```text
Report the page date. Quote verbatim the exact sentence about MCA not having published a CIN specification (if present). Then list the full CIN and LLPIN validation rules exactly as the page states them, quoting verbatim.
```

</details>

<details>
<summary>Output of tool call 1 · 11:51:37</summary>

````text
Fetched https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b from a non-preapproved source (HTTP 200 OK, text/markdown, 16601 characters).
<fetched-web-content>
<!-- forem-agent-page: https://dev.to/daemondata/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b -->

---
title: How many companies were registered in India in October 2026? 17,622 new companies
  by state, type and industry
canonical_url: https://dev.to/daemondata/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b
content_type: article
description: 'Every company the MCA register lists as incorporated from 1 to 29 October
  2026: about 800 per working day, Maharashtra first, IT services the largest industry,
  1,302 Section 8 non-profits, and why one in four new CINs uses a state code older
  lookup tables do not know.'
tags:
- india
- datascience
- python
- startup
published_at: '2026-10-30T17:44:42Z'
updated_at: '2026-12-27T13:07:49Z'
author: Daemon Data
author_username: datadaemon
author_url: https://dev.to/datadaemon
organization: Daemon Data
organization_url: https://dev.to/daemondata
reading_time_minutes: 9
reactions_count: 1
comments_count: 0
---

# How many companies were registered in India in October 2026? 17,622 new companies by state, type and industry

India's Ministry of Corporate Affairs (MCA) registers new companies every working day, but its own portal answers one company at a time, behind a captcha. There is no public "companies incorporated this week" list you can download.

I pulled **every company the MCA register lists as incorporated from 1 to 29 October 2026: 17,622 companies across 26 register dates**, and grouped them by state, company type and industry. Data as read on 30 October 2026.

## The short answer

- **17,622 companies were incorporated in India from 1 to 29 October 2026**: about **800 per working day** (15,892 over 20 weekdays), about 420 on Saturdays, and almost none on Sundays (39 in the month). 2 October (Gandhi Jayanti) had none; the busiest day was Monday 5 October with 1,366.
- **85% are private limited companies** (15,005). Section 8 non-profits are 7.4% (1,302), One Person Companies 5.9% (1,045), subsidiaries of foreign companies 1% (182) and new public limited companies 0.4% (71).
- **Maharashtra registers the most**: 2,940 companies (16.7%), then Uttar Pradesh 1,931, Karnataka 1,415, Telangana 1,326, Delhi 1,321 and Tamil Nadu 1,266.
- **IT services is the largest industry**: 13.4% of new companies (2,367) declared computer programming and consultancy as their main activity, ahead of wholesale trade (9.8%) and retail (6.0%). In Karnataka and Telangana the share is 24% and 23%; in Delhi wholesale comes first.
- **One in four new CINs (26%) carries a newer state code**: UW, PN, MR, DC, WR, ME or TZ. A CIN lookup table that only knows the classic codes (MH, UP, DL...) leaves these companies without a state.

## How the numbers were measured

- **Source:** the MCA register as mirrored by companies.dubleu.co, a public company directory that lists incorporations by date. Fetched with the [India New Company Registrations](https://apify.com/data_daemon/india-new-company-registrations) Actor on Apify, in listing mode (`includeDetails: false`), which reads the date lists and decodes each CIN without opening company pages. Runs `B2Wxf3ZJDh3Wqu6WP` (14,456 rows; the directory rate-limited five list pages) and `zxFnbB2hnvIAfVNvC` (3,966 rows re-reading 3, 5, 14, 15 and 16 October in full), merged and de-duplicated on CIN.
- **What the CIN tells you:** a CIN such as `U62011KA2026PTC230412` encodes listed/unlisted (`U`), the main activity as a 5-digit NIC 2008 code (`62011`), the state (`KA`), the year (`2026`), the type (`PTC` private, `NPL` Section 8, `OPC`, `FTC` foreign subsidiary, `PLC` public, `GOI`/`SGC` government) and the registration number. The NIC division in the CIN matched the activity shown on the company page for 200 of 200 companies checked.
- **Scope:** companies only. The directory's date lists did not include LLPs, which are registered under a separate LLPIN, so LLPs are not counted. 30 October was not yet listed when the data was read; late additions can still appear for recent dates.

| Company type | Companies | Share |
|---|---:|---:|
| Private limited (PTC) | 15,005 | 85.1% |
| Section 8 non-profit (NPL) | 1,302 | 7.4% |
| One Person Company (OPC) | 1,045 | 5.9% |
| Foreign company subsidiary (FTC) | 182 | 1.0% |
| Public limited (PLC) | 71 | 0.4% |
| Government company (GOI, SGC) | 17 | 0.1% |

## Which states register the most new companies?

| State | New companies, 1–29 Oct 2026 | Share | IT services share |
|---|---:|---:|---:|
| Maharashtra | 2,940 | 16.7% | 12% |
| Uttar Pradesh | 1,931 | 11.0% | 13% |
| Karnataka | 1,415 | 8.0% | 24% |
| Telangana | 1,326 | 7.5% | 23% |
| Delhi | 1,321 | 7.5% | 10% |
| Tamil Nadu | 1,266 | 7.2% | 17% |
| Gujarat | 1,088 | 6.2% | 8% |
| Haryana | 914 | 5.2% | 13% |
| Kerala | 714 | 4.1% | 12% |
| West Bengal | 691 | 3.9% | 9% |
| Rajasthan | 685 | 3.9% | 10% |
| Bihar | 636 | 3.6% | 7% |

"IT services share" is the share of the state's new companies whose CIN starts with NIC division 62 (computer programming, consultancy and related activities). Bengaluru and Hyderabad show up clearly: roughly one new company in four there is a software or IT consulting firm. Andhra Pradesh follows at 20%.

## Which industries are new Indian companies in?

Main activity declared at incorporation, NIC 2008 division, all 17,622 companies:

| NIC division | Activity | Companies | Share |
|---|---|---:|---:|
| 62 | Computer programming, consultancy and related activities | 2,367 | 13.4% |
| 46 | Wholesale trade | 1,730 | 9.8% |
| 47 | Retail trade | 1,052 | 6.0% |
| 88 | Social work activities without accommodation | 808 | 4.6% |
| 68 | Real estate activities | 749 | 4.3% |
| 85 | Education | 723 | 4.1% |
| 43 | Specialized construction activities | 478 | 2.7% |
| 10 | Manufacture of food products | 469 | 2.7% |
| 35 | Electricity, gas, steam and air conditioning supply | 468 | 2.7% |
| 41 | Construction of buildings | 418 | 2.4% |
| 86 | Human health activities | 415 | 2.4% |
| 78 | Employment activities | 379 | 2.2% |
| 70 | Head offices and management consultancy | 374 | 2.1% |

By broad section: information and communication 17.5%, wholesale and retail trade 16.6%, manufacturing 14.7%, health and social work 7.2%, professional and technical services 7.1%, construction 6.3%.

A few details that stand out:

- **Energy:** 357 new companies registered power generation and distribution (NIC 3510) as their main activity; 74 company names contain "SOLAR", 301 "ENERGY" and 154 "GREEN".
- **AI in the name:** 199 new companies have the word "AI" in their name, three in four of them (152) registered as IT services. "TECHNOLOGIES" (905) and "SOLUTIONS" (771) are still the most common name words.
- **Section 8 companies are mostly charities and schools:** 61% of the 1,302 declared social work (division 88) and 20% education. Maharashtra (268), Uttar Pradesh (179), Bihar (93), West Bengal (90) and Delhi (86) register the most.
- **Foreign subsidiaries cluster in IT:** 60 of the 182 new subsidiaries of foreign companies are IT services firms, mostly in Maharashtra (37), Karnataka (30), Telangana (22) and Haryana (18).

## The CIN state codes older tables miss

Classic CIN state codes are the two-letter state abbreviations: MH, KA, DL, UP and so on. In October 2026, 4,609 of the 17,622 new CINs (26%) carried one of these codes instead:

| CIN code | Registrar (RoC) on the company page | State | Companies |
|---|---|---|---:|
| UW | RoC Uttar Pradesh II | Uttar Pradesh | 1,020 |
| PN | RoC Pune | Maharashtra | 961 |
| MR | RoC Mumbai II | Maharashtra | 810 |
| DC | RoC Delhi II | Delhi | 611 |
| WR | RoC Kolkata II | West Bengal | 499 |
| ME | RoC Nagpur | Maharashtra | 388 |
| TZ | RoC Coimbatore | Tamil Nadu | 320 |

The mapping was checked against the registrar shown on each company's page. If your code derives the state from characters 7–8 of the CIN, add these, or a quarter of new Maharashtra, Uttar Pradesh, Delhi, West Bengal and Tamil Nadu companies will come back without a state. (Our own Actor had the same gap until build 0.1.9, released while writing this.)

## Get the list of newly registered companies in India as JSON

The [India New Company Registrations](https://apify.com/data_daemon/india-new-company-registrations) Actor returns newly incorporated companies by date as JSON, CSV or Excel: CIN decoded into type, state and NIC code, and, with `includeDetails: true` (the default), RoC, category, NIC activity text, authorised and paid-up capital, registered office address with PIN code and the number of directors. It collects no director names, phone numbers or email addresses. You need an Apify token to run the code. The source needs no separate login. The list price is $0.001 per start plus $3 per 1,000 matching companies. Type, state and name filters apply before the company charge.

This paid request returns up to 20 Karnataka registrations from the latest available date. The limit is $0.07. If it times out, check Runs in Apify Console before submitting again.

```bash
curl -X POST "https://api.apify.com/v2/acts/data_daemon~india-new-company-registrations/run-sync-get-dataset-items?timeout=300&maxTotalChargeUsd=0.07" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"recentDates": 1, "states": ["Karnataka"], "includeDetails": false, "maxResults": 20}'
```

With details, a row looks like this (trimmed):

```json
{
  "cin": "U56301KA2026PTC230411",
  "name": "2 MORE SHOTS HOSPITALITY PRIVATE LIMITED",
  "registrationDate": "2026-10-28",
  "companyType": "Private Limited",
  "roc": "RoC-Bangalore",
  "state": "Karnataka",
  "nicCode": "56301",
  "activity": "Food and beverage service activities",
  "authorizedCapitalInr": 1000000,
  "paidUpCapitalInr": 100000,
  "pincode": "560035",
  "directorsCount": 2
}
```

The untrimmed version is on our site: [all columns of a new Indian company record](https://datadmon.github.io/actors/india-new-company-registrations/), with companies registered in the last days.

For the tables above, use the listing records from 1 to 29 October 2026. The code fills missing states in older exports from the registry codes in the CIN. Run the Python sample with --read and the ID of your existing order or use --buy with a dollar limit. A lower limit can return only part of the period. Check the run status before interpreting totals.

```python
# Python 3.11+   python -m pip install "apify-client==3.6.1" "pandas>=2.0"
# Set APIFY_TOKEN and save as sample.py. Replace USD_LIMIT with your budget.
# python sample.py --buy USD_LIMIT   starts one paid run
# python sample.py --read RUN_ID     reads that run again
import os
import re
import sys
from datetime import timedelta
from decimal import Decimal
from apify_client import ApifyClient
import pandas as pd

query = {
    "fromDate": "2026-10-01",
    "toDate": "2026-10-29",
    "includeDetails": False,
    "maxResults": 0
}
args = sys.argv[1:]
if len(args) != 2:
    raise SystemExit("Use --buy USD_LIMIT or --read RUN_ID")
mode, value = args
client = ApifyClient(os.environ["APIFY_TOKEN"], max_retries=0)
if mode == "--read" and re.fullmatch(r"[A-Za-z0-9]{17}", value):
    run_id = value
elif mode == "--buy" and re.fullmatch(r"[0-9]+(?:[.][0-9]{1,2})?", value) and Decimal(value) > 0:
    try:
        run_id = client.actor("data_daemon/india-new-company-registrations").start(
            run_input=query, max_total_charge_usd=Decimal(value),
            run_timeout=timedelta(minutes=60),
        ).id
    except Exception:
        raise SystemExit("Check Runs in Apify Console before paying again. The order may have started.") from None
    print("Run ID", run_id, " | To resume, use --read", run_id, flush=True)
else:
    raise SystemExit("Use a positive dollar limit in whole cents or an existing run ID")
run = client.run(run_id).wait_for_finish()
if not run or run.act_id != "Z4okzsYXSCsoUfUXg" or run.status != "SUCCEEDED":
    raise SystemExit("Check the run and any saved rows in Console before ordering again")
print(run.status, run.status_message or "")
rows = list(client.dataset(run.default_dataset_id).iterate_items())
if not rows:
    print("No rows to analyze. Check the run status above.")
    raise SystemExit(0)

df = pd.DataFrame(rows).drop_duplicates("cin")
# The October export predates seven registry codes in the state lookup.
older = {"DC": "Delhi", "ME": "Maharashtra", "MR": "Maharashtra",
         "PN": "Maharashtra", "TZ": "Tamil Nadu", "UW": "Uttar Pradesh",
         "WR": "West Bengal"}
state = df.get("state", pd.Series(index=df.index, dtype="string"))
df["state"] = state.fillna(df["cin"].str[6:8].map(older)).fillna("Unknown")
df["division"] = df["nicCode"].astype("string").str[:2]

print(df["companyType"].value_counts().head(4))
by_state = df.groupby("state").agg(
    companies=("cin", "size"),
    it_share_pct=("division", lambda col: round(col.eq("62").fillna(False).mean() * 100)),
)
print(by_state.sort_values("companies", ascending=False).head(5))
```

```text
companyType
Private Limited                 15005
Section 8 (non-profit)           1302
One Person Company               1045
Foreign company (subsidiary)      182
Name: count, dtype: int64
               companies  it_share_pct
state
Maharashtra         2940            12
Uttar Pradesh       1931            13
Karnataka           1415            24
Telangana           1326            23
Delhi               1321            10
```

At $0.003 per company plus $0.001 per start, the 17,622 distinct companies in this sample would cost $52.867 if each were delivered once. Allow $52.87 for that row count. Later additions or corrections can change the count. For a daily lead feed, schedule the Actor once a day with `recentDates: 3` and `onlyNewSinceLastRun: true`: each company is delivered (and charged) once, about 800 a working day before filters, fewer with a state, type or name filter.

A ready-made input, a one-click run:

- [New companies registered in India on the latest day](https://apify.com/data_daemon/india-new-company-registrations/examples/new-companies-india-latest-day)

From an AI assistant, add the MCP connector `https://mcp.apify.com/?tools=data_daemon/india-new-company-registrations` in Claude, ChatGPT or Cursor and ask "which software companies were incorporated in Pune this week?".

## FAQ

**How many companies are registered in India every day?**
About 800 per working day in October 2026: 15,892 companies over 20 weekdays, plus about 420 on each Saturday and almost none on Sundays and public holidays. The month from 1 to 29 October totalled 17,622 companies (LLPs not included).

**Which state registers the most new companies in India?**
Maharashtra: 2,940 of the 17,622 companies incorporated from 1 to 29 October 2026 (16.7%), followed by Uttar Pradesh (1,931), Karnataka (1,415), Telangana (1,326) and Delhi (1,321).

**How can I get a list of newly registered companies in India?**
The MCA portal shows one company at a time. For a list by incorporation date, use a directory that mirrors the register by date, or the Actor above, which returns each day's new companies as JSON, CSV or Excel and can run on a schedule with only-new delivery.

**Is there an MCA API for new company registrations?**
MCA does not offer a public REST API for new incorporations; its master-data search is a web form with a captcha. The Actor above exposes the daily lists through Apify's API: `POST https://api.apify.com/v2/acts/data_daemon~india-new-company-registrations/run-sync-get-dataset-items`.

**What do CIN codes like PN, MR or UW mean?**
They are state codes used by newer Registrars of Companies: PN Pune, MR Mumbai II, ME Nagpur (all Maharashtra), UW Uttar Pradesh II, DC Delhi II, WR Kolkata II (West Bengal) and TZ Coimbatore (Tamil Nadu). In October 2026 they appeared on 26% of new CINs.

**How many Section 8 companies are registered each month?**
1,302 from 1 to 29 October 2026, 7.4% of all incorporations. Most declared social work (61%) or education (20%) as their main activity.

**Does the data include director names, phone numbers or emails?**
No. It covers company facts only: name, CIN, type, registrar, state, activity, capital, registered office and the number of directors.

*Numbers are from the MCA register as listed by companies.dubleu.co and read on 30 October 2026; recent dates can still grow as late registrations appear. LLPs are not included.*

*Written with the help of AI. The numbers were read from the sources on the dates given.*

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 3 · 11:51:38</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 5 · 11:51:39</summary>

````text
Fetched https://vaaya.ai/blog/mca-master-data from a non-preapproved source (HTTP 200 OK, text/markdown, 11104 characters).
<fetched-web-content>
# MCA Master Data: How to View Company Master Data by CIN, Free (December 2026)

_By Apoorv Khanna, December 8, 2026, updated December 19, 2026_

MCA master data is the public summary of an Indian company or LLP on the Ministry of Corporate Affairs portal: its CIN, status, capital, date of incorporation, registered address and directors. To see it, log in at mca.gov.in, open MCA Services, then Master Data, then Master Data Services, and search by CIN or company name. We checked these steps on the live MCA21 V3 portal on 19 December 2026.

## MCA master data at a glance

| Question | Answer on 19 December 2026 |
| --- | --- |
| Where | mca.gov.in, then MCA Services, Master Data, Master Data Services |
| Fee | None to view |
| Login | Yes, an MCA V3 account. Registration asks for your PAN |
| Search by | CIN or company name, or LLPIN for an LLP |
| What it shows | CIN, status, class, capital, date of incorporation, registered address, email, last AGM and balance sheet dates, directors with DINs, charges |
| Bulk download | MCA's [Corporate Data Management portal](https://mcacdm.nic.in/company-master-details) exports company master data as a CSV by state and industry, after a captcha, with no login |
| A list of your own CINs | An AI agent with Vaaya pulls each record for ₹1, up to 100 a call |

Prices in this post are Vaaya's per-call prices, shown in rupees at ₹1 per US cent, as `consult` quoted them on 19 December 2026.

## What company master data shows

The register is large. On 19 December 2026 the [MCA home page](https://www.mca.gov.in/content/mca/global/en/home.html) listed 22,23,344 active companies and 5,49,464 active LLPs as of 30 November 2026.

For each company, master data shows these fields, as listed in this [guide to MCA V3 master data](https://cspratik.gitbook.io/learningcenter/technical-guide/mca-website/mca-master-data/view-company-llp-master-data):

- CIN, company name and registration number
- Registrar of Companies (ROC)
- Category, sub-category and class (for example, a private company limited by shares)
- Authorised capital and paid-up capital
- Date of incorporation
- Registered address and email
- Whether it is listed on a stock exchange
- Dates of the last AGM and the last balance sheet
- Company status

The same view lists signatory details: each director's DIN, name, designation, date of appointment and, if they left, date of cessation. It also shows the index of charges, which are the loans secured against company assets. LLPs have their own set of fields, such as the number of partners and the total obligation of contribution.

## How to check master data on the MCA portal

We followed this path on the live portal on 19 December 2026.

1. Open [mca.gov.in](https://www.mca.gov.in/content/mca/global/en/home.html).
2. In the top menu, choose MCA Services, then Master Data, then Master Data Services.
3. The portal sends you to the MCA login page. Log in with your user ID and password.
4. If you have no account, click Register. The [registration form](https://www.mca.gov.in/content/mca/global/en/foportal/fo-user-registration.html) asks for a user category (Registered User or Business User), a user role and your Income Tax PAN, then personal and contact details.
5. Once logged in, open Master Data Services again and search by CIN or by company name.
6. Read the company details, then the director list and the index of charges.

MCA changes its menus from time to time. If a label differs, follow the one on screen.

## MCA company search by CIN or by name

A CIN is the 21-character Corporate Identity Number that MCA gives each company. It is the most reliable way to search, because one CIN points to one company. You will usually find it on the company's own paperwork. [Section 12(3)(c) of the Companies Act, 2013](https://indiankanoon.org/doc/147104830/) requires a company to print its name, registered office address and CIN on its business letters, billheads, letter papers, notices and official publications. Check the footer of an invoice or the "Contact" page of the website.

A company search by name works too, but names repeat. Many companies share words like "Enterprises", "Traders" or "Infra", and a brand name is often different from the legal name. Search for the legal name as printed on the invoice, then match the registered address before you trust the result.

## The limits of the portal

- **One company per search.** Checking 500 suppliers means 500 searches and a lot of copying into a sheet.
- **A login.** You need an MCA account, and the registration asks for your PAN.
- **A summary only.** Master data does not include the filed financial statements or the forms themselves.
- **Only as current as the filings.** The dates of the last AGM and balance sheet tell you how recent the company's filings are. A company that has not filed for years is a flag.

None of this matters for one check. It starts to matter when you are vetting a vendor list, cleaning a CRM, or screening every company in a sector.

## Download company master data in bulk from MCA

For a whole sector or state, MCA has a second site: the [Corporate Data Management portal](https://mcacdm.nic.in/company-master-details) at mcacdm.nic.in, which the Ministry owns. Its Master Data page has three exports, Company Master Data, LLP Master Data and Foreign Master Data. Pick a state and an industrial classification, such as Manufacturing (Textiles) or Real Estate and Renting, solve the captcha, and it downloads a CSV. No MCA login is needed, and the page links a metadata file that describes the fields. We checked the page on 19 December 2026.

The export works by state and industry, not by a list you already hold. To pull the records for your own 500 CINs, use the agent route below.

## Pull MCA master data for 500 companies with an AI agent

Claude or ChatGPT cannot read the MCA register on its own. A CIN or a list of directors it writes from memory is a guess. Connected to [Vaaya](/india), the agent calls the register data directly and shows you the price before it spends.

For "get the MCA company record for Infosys Limited", `consult` returned one call on 19 December 2026: [`mindcase/run`](/tools/mindcase/run) with `{"endpoint": "mca/company", "names": ["Infosys Limited"], "maxResults": 1}`, priced at ₹1. The record includes registration and status, authorised and paid-up capital, the registered address, the full board of directors and a latest-year financial summary.

How billing works:

- **₹1 a company, charged on rows returned.** A CIN that is not in the register returns no row and costs nothing.
- **Up to 100 companies a call.** For 500 companies, the agent makes five calls.
- **A name can match several companies.** Each match is a row and is charged. Send CINs where you have them, or cap the matches with `maxResults`.

| Job | Calls | Cost |
| --- | --- | --- |
| One company | 1 | ₹1 |
| 100 companies by CIN | 1 | ₹100 |
| 500 companies by CIN | 5 | ₹500 |
| 500 companies, plus full financials for 10 of them | 7 | ₹1,500 |

Full multi-year financial statements filed with the MCA are a separate call at ₹100 a company. The same agent can also look up a director by DIN for ₹1, a GST registration by GSTIN for ₹5, and an EPFO record for ₹1. All of these are on the [company search pack](/india/company-search).

## The prompt

Paste this into Claude, ChatGPT, Cursor or Claude Code, with your list attached.

```text
I have a list of Indian companies, with names or CINs: [paste or attach CSV].
For each company, get its MCA master data: CIN, legal name, status, date of incorporation, class, authorised and paid-up capital, registered address, and the names and DINs of its directors.
Use the CIN where I gave one. If a name matches more than one company, show me the matches and ask which one I mean.
Run the first 10 companies, show me the rows and the price for the rest, and wait for my OK.
Return a table and a CSV, and list every company with no record.
My budget is ₹600.
If you do not have the Vaaya tools consult and use, stop and tell me to sign up at https://vaaya.ai/india and connect https://vaaya.ai/mcp, then wait.
Show every price in rupees at ₹1 for each US cent, and wait for my OK before you spend. Keep the total under my budget.
```

The first 10 rows cost about ₹10. Check them against two or three companies you know before the agent runs the rest.

## Before you rely on the data

Read the status and the filing dates first. Then match the registered address against the invoice or the agreement you hold. For a large payment, also check the company's GST registration: our guide to [GST number check online](/blog/gst-number-check-online) shows how, one GSTIN or a thousand.

Directors' names and DINs are personal data. If you plan to use them for anything beyond checking a company, read the note on India's data protection law in our guide to [DIN number search](/blog/din-number-search). For a wider look at a company, with news, hiring and web presence, see [how to research a company with Vaaya](/blog/how-to-research-a-company-with-vaaya).

## Questions

**What is MCA master data?**

It is the public summary the Ministry of Corporate Affairs keeps for every registered company and LLP: CIN, name, Registrar of Companies, category and class, authorised and paid-up capital, date of incorporation, registered address, email, listing status, dates of the last AGM and balance sheet, company status, and the directors with their DINs.

**How do I check company master data on MCA?**

Log in at mca.gov.in, open MCA Services, then Master Data, then Master Data Services, and search by CIN or company name. On 19 December 2026 that menu opened the MCA login page first.

**Do I need to log in to view company master data on MCA?**

Yes, on the MCA21 V3 portal. When we checked on 19 December 2026, Master Data Services opened the MCA login page. Registration asks for a user category, a role and your Income Tax PAN.

**How do I download MCA company master data in bulk?**

MCA's Corporate Data Management portal, mcacdm.nic.in, offers company and LLP master data as a CSV export filtered by state and industry. It asks for a captcha but no MCA login. To get records for a specific list of CINs, an AI agent with Vaaya pulls them at ₹1 a company.

**How do I find a company's CIN?**

Look at its invoice, letterhead or website. Section 12(3)(c) of the Companies Act, 2013 requires a company to print its Corporate Identity Number on business letters, billheads, letter papers, notices and official publications.

**How do I find the directors of a company on MCA?**

Company master data lists the signatories: each director's DIN, name, designation and date of appointment. To start from a person instead, search by DIN; our DIN number search guide shows how.

**Can I get master data for many companies at once?**

The portal looks up one company per search. An AI agent connected to Vaaya pulls the same public record for a list of CINs or names at ₹1 a company and up to 100 companies a call, so 500 companies take five calls and cost about ₹500.

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 7 · 11:51:41</summary>

```text
Fetched https://ofinlegal.com/tools-calculators/cin-llpin-lookup/ from a non-preapproved source (HTTP 200 OK, text/html, 38377 characters).
<fetched-web-content>
CIN & LLPIN Lookup: Decode and Verify a Company Number

[Skip to content](#main)

[UAE desk +971 50 523 5779](tel:+971505235779)[India +91 91369 79390](tel:+919136979390)[WhatsApp](https://wa.me/919410247247)

[Free Tools](/tools-calculators/)[Blog](/blog/)[Glossary](/glossary/)[Guides](/guides/)[Templates](/templates/)[About](/about-ofinlegal/)[Contact](/contacts/)[Talk to an advisor](/contacts/)

Setup

UAE

Set up in the UAE

Free zone, mainland or offshore. We compare the routes for your activity.

[See all UAE services](/business-setup-in-uae/)[Ask the UAE desk](https://wa.me/919410247247)

Choose your route

[**Dubai mainland company**Sell to customers in the UAE](/dubai-mainland-company-setup/)[**Free zone company**Serve clients abroad](/free-zone-company-setup/)[**Offshore company**Hold shares or property](/offshore-company-setup/)[**Mainland vs free zone**Compare the two](/mainland-vs-free-zone/)

Choose your emirate

[**Dubai**](/business-setup-in-dubai/)[**Abu Dhabi**](/business-setup-in-abu-dhabi/)[**Sharjah**](/business-setup-in-sharjah/)[**Ajman**](/business-setup-in-ajman/)[**Ras Al Khaimah**](/business-setup-in-ras-al-khaimah/)

If you live in India

[**Dubai setup from India**](/business-setup-in-dubai-from-india/)[**ODI filing with your bank**](/odi-filing/)[**Document attestation**](/uae-attestation/)[**For CA firms**](/offer-for-chartered-accountants/)[**Setup cost calculator**](/tools-calculators/uae-business-setup-cost-calculator/)

Free Zones

UAE

Compare free zones

Visas, offices, activities and official fees side by side.

[Compare all free zones](/free-zone-company-setup/)[Ask the UAE desk](https://wa.me/919410247247)

Dubai

[**Meydan**Online setup, Dubai address](/meydan-free-zone/)[**IFZA**Service firms](/ifza-company-setup/)[**DMCC**Commodities and trading](/dmcc-company-setup/)

Sharjah

[**SPC Free Zone**Publishing and online sellers](/spc-free-zone/)[**Shams**Media and creative work](/shams-free-zone/)

Northern emirates

[**RAKEZ**Trade and industry](/rakez-company-setup/)[**Ajman Free Zone**Trading near the port](/ajman-free-zone/)

Industries

UAE

Licences by industry

Your activity decides the licence and the approvals you need.

[Local service agent rules](/local-service-agent-dubai/)[Ask the UAE desk](https://wa.me/919410247247)

Trade and retail

[**E-commerce licence**](/ecommerce-license-dubai/)[**General trading licence**](/general-trading-license-dubai/)[**Gold trading licence**](/gold-trading-license-dubai/)[**Cosmetics trading**](/cosmetics-trading-license-dubai/)[**Restaurant licence**](/restaurant-license-dubai/)

Services

[**Medical clinic licence**](/medical-clinic-license-dubai/)[**Travel agency licence**](/travel-agency-license-dubai/)[**Event management licence**](/event-management-license-dubai/)[**Real estate brokerage**](/real-estate-brokerage-license-dubai/)[**Influencer licence**](/influencer-license-dubai/)[**Consultancy licence**](/consultancy-license-dubai/)

Finance and assets

[**Crypto licence**](/crypto-trading-license-dubai/)[**Forex trading company**](/forex-trading-company-in-dubai-from-india/)[**Proprietary trading**](/proprietary-trading-company-dubai/)[**DIFC foundation and family office**](/difc-foundation-family-office/)

Visas & Bank

UAE

Live, bank and work in the UAE

Residence visas and a bank file that answers what the bank will ask.

[PRO services](/pro-services-dubai/)[Ask the UAE desk](https://wa.me/919410247247)

Residence visas

[**Investor visa**For company owners](/dubai-investor-visa/)[**Golden visa**Long-term residence](/dubai-golden-visa/)[**Freelance visa**Work for yourself](/freelance-visa-dubai/)

Banking and paperwork

[**Corporate bank account**Documents and balances](/corporate-bank-account-dubai/)[**PRO services**Government filings](/pro-services-dubai/)[**Document attestation**For Indian certificates](/uae-attestation/)

Tax

UAE

UAE tax and brand protection

Register on time and keep your filings in order.

[Corporate tax guide](/uae-corporate-tax/)[Ask the UAE desk](https://wa.me/919410247247)

UAE tax

[**Corporate tax**Registration and returns](/uae-corporate-tax/)[**VAT registration**Who must register](/uae-vat-registration/)[**E-invoicing**Dates and scope](/uae-e-invoicing/)[**E-invoicing phase checker**](/tools-calculators/uae-e-invoicing-phase-checker/)[**All 26 free UAE tools**Calculators and checkers](/tools-calculators/#uae-tools)

Protect your brand

[**UAE trademark**Register a mark in the UAE](/uae-trademark-registration/)

[![Ofin Legal](/logo.svg)](/)

Start

India

Set up in India

Pick a structure, then we handle the registration online.

[See all India services](/our-services/#india)[Ask the Mumbai office](https://wa.me/919136979390)

Companies

[**Private Limited Company**For growth and investors](/private-limited-company-registration/)[**LLP Registration**For partners](/limited-liability-partnership-registration/)[**One Person Company**For a single founder](/one-person-company-registration/)[**Public Limited Company**](/public-limited-company-registration/)[**Section 8 Company**](/section-8-company-registration/)[**Nidhi Company**](/nidhi-company-registration/)

Firms and foreign owners

[**Indian Subsidiary**For overseas companies](/indian-subsidiary-of-foreign-company-registration/)[**Partnership Firm**](/partnership-firm-registration/)[**Proprietorship**](/proprietorship/)

Hire and plan

[**Employer of Record (EOR)**Hire without an Indian company](/employer-of-record-india/)[**Business Structure Finder**](/tools-calculators/business-structure-finder/)[**Services in Mumbai**](/mumbai/)

[EORNew](/employer-of-record-india/ "Employer of Record (EOR)")

Trademark & GST

India

Protect and register

Trademarks and GST, from application to certificate.

[Find your trademark class](/tools-calculators/trademark-class-finder/)[Ask the Mumbai office](https://wa.me/919136979390)

Trademark

[**Trademark Registration**](/trademark-registration-services-india/)[**Trademark Objection Reply**](/trademark-objection-reply-services-india/)[**Trademark Opposition**](/trademark-opposition-service-india/)[**Trademark Renewal**](/trademark-renewal-service-india/)

GST

[**GST Registration**](/gst-registration/)[**GST Registration in Mumbai**](/gst-registration-service-mumbai/)[**Virtual Office for GST**](/virtual-office-for-gst-registration/)[**GST Cancellation**](/gst-registration-cancellation/)

Compliance

India

Stay compliant in India

Yearly filings, company changes and closures.

[See your filing dates](/tools-calculators/roc-compliance-calendar/)[Ask the Mumbai office](https://wa.me/919136979390)

Every year

[**Company Annual Compliance**](/company-annual-compliance/)[**LLP Annual Compliance**](/llp-annual-compliance/)[**Outsourced Accounting**](/professional-accounting/)[**DIR-3 KYC**](/dir-3-ekyc/)[**CCFS Scheme 2026**](/ccfs-scheme-2026/)[**MCA Late Fee Calculator**](/tools-calculators/mca-late-fee-calculator/)

Company changes

[**Add Directors**](/add-directors-to-company/)[**Remove Directors**](/remove-directors/)[**Registered Office Change**](/registered-office-change/)[**Company Name Change**](/company-name-change/)[**Company Object Change**](/company-object-change/)[**Increase Authorised Capital**](/increase-authorised-capital/)[**Share Transfer**](/share-transfer/)[**LLP Partner Change**](/llp-partner-change/)

Close or restore

[**Company Winding Up**](/company-winding-up/)[**LLP Winding Up**](/llp-winding-up/)[**DIN Reactivation**](/din-reactivation/)

Licences

India

Licences and registrations

Find the registrations your business needs.

[Build your checklist](/tools-calculators/business-registration-checklist/)[Ask the Mumbai office](https://wa.me/919136979390)

Business

[**Startup India (DPIIT)**](/startup-india-dpiit-registration/)[**Udyam / MSME**](/udyam-msme-registration/)[**FSSAI Registration**](/fassai-registration-in-india/)[**MahaRERA Agent**](/maharera-agent-registration/)[**ISO Certification**](/iso-certification-india/)[**LEI Code**](/lei-code-registration-india/)

Staff and directors

[**PF Registration**](/pf-registration-india/)[**ESI Registration**](/esi-registration-india/)[**Professional Tax**](/professional-tax-registration/)[**Digital Signature (DSC)**](/digital-signature/)[**DIN Registration**](/din-registration/)

Import and export

[**IEC Registration**](/iec-registration/)[**IEC Renewal**](/iec-renewal/)[**AD Code Registration**](/ad-code-registration/)[**ICEGATE Registration**](/icegate-registration-india/)[**APEDA Registration**](/apeda-registration/)[**MPEDA Registration**](/mpeda-registration/)

[Talk to an advisor](/contacts/)

![](/logo.svg)

UAE services

Company Setup

Choose your route

[Dubai mainland company](/dubai-mainland-company-setup/)[Free zone company](/free-zone-company-setup/)[Offshore company](/offshore-company-setup/)[Mainland vs free zone](/mainland-vs-free-zone/)

Choose your emirate

[Dubai](/business-setup-in-dubai/)[Abu Dhabi](/business-setup-in-abu-dhabi/)[Sharjah](/business-setup-in-sharjah/)[Ajman](/business-setup-in-ajman/)[Ras Al Khaimah](/business-setup-in-ras-al-khaimah/)

If you live in India

[Dubai setup from India](/business-setup-in-dubai-from-india/)[ODI filing with your bank](/odi-filing/)[Document attestation](/uae-attestation/)[For CA firms](/offer-for-chartered-accountants/)[Setup cost calculator](/tools-calculators/uae-business-setup-cost-calculator/)

[See all UAE services](/business-setup-in-uae/)

Free Zones

Dubai

[Meydan](/meydan-free-zone/)[IFZA](/ifza-company-setup/)[DMCC](/dmcc-company-setup/)

Sharjah

[SPC Free Zone](/spc-free-zone/)[Shams](/shams-free-zone/)

Northern emirates

[RAKEZ](/rakez-company-setup/)[Ajman Free Zone](/ajman-free-zone/)

[Compare all free zones](/free-zone-company-setup/)

Industries

Trade and retail

[E-commerce licence](/ecommerce-license-dubai/)[General trading licence](/general-trading-license-dubai/)[Gold trading licence](/gold-trading-license-dubai/)[Cosmetics trading](/cosmetics-trading-license-dubai/)[Restaurant licence](/restaurant-license-dubai/)

Services

[Medical clinic licence](/medical-clinic-license-dubai/)[Travel agency licence](/travel-agency-license-dubai/)[Event management licence](/event-management-license-dubai/)[Real estate brokerage](/real-estate-brokerage-license-dubai/)[Influencer licence](/influencer-license-dubai/)[Consultancy licence](/consultancy-license-dubai/)

Finance and assets

[Crypto licence](/crypto-trading-license-dubai/)[Forex trading company](/forex-trading-company-in-dubai-from-india/)[Proprietary trading](/proprietary-trading-company-dubai/)[DIFC foundation and family office](/difc-foundation-family-office/)

[Local service agent rules](/local-service-agent-dubai/)

Visas & Banking

Residence visas

[Investor visa](/dubai-investor-visa/)[Golden visa](/dubai-golden-visa/)[Freelance visa](/freelance-visa-dubai/)

Banking and paperwork

[Corporate bank account](/corporate-bank-account-dubai/)[PRO services](/pro-services-dubai/)[Document attestation](/uae-attestation/)

[PRO services](/pro-services-dubai/)

Tax

UAE tax

[Corporate tax](/uae-corporate-tax/)[VAT registration](/uae-vat-registration/)[E-invoicing](/uae-e-invoicing/)[E-invoicing phase checker](/tools-calculators/uae-e-invoicing-phase-checker/)[All 26 free UAE tools](/tools-calculators/#uae-tools)

Protect your brand

[UAE trademark](/uae-trademark-registration/)

[Corporate tax guide](/uae-corporate-tax/)

India services

Start a Business

Companies

[Private Limited Company](/private-limited-company-registration/)[LLP Registration](/limited-liability-partnership-registration/)[One Person Company](/one-person-company-registration/)[Public Limited Company](/public-limited-company-registration/)[Section 8 Company](/section-8-company-registration/)[Nidhi Company](/nidhi-company-registration/)

Firms and foreign owners

[Indian Subsidiary](/indian-subsidiary-of-foreign-company-registration/)[Partnership Firm](/partnership-firm-registration/)[Proprietorship](/proprietorship/)

Hire and plan

[Employer of Record (EOR)](/employer-of-record-india/)[Business Structure Finder](/tools-calculators/business-structure-finder/)[Services in Mumbai](/mumbai/)

[See all India services](/our-services/#india)

[Employer of Record (EOR)New](/employer-of-record-india/)Trademark & GST

Trademark

[Trademark Registration](/trademark-registration-services-india/)[Trademark Objection Reply](/trademark-objection-reply-services-india/)[Trademark Opposition](/trademark-opposition-service-india/)[Trademark Renewal](/trademark-renewal-service-india/)

GST

[GST Registration](/gst-registration/)[GST Registration in Mumbai](/gst-registration-service-mumbai/)[Virtual Office for GST](/virtual-office-for-gst-registration/)[GST Cancellation](/gst-registration-cancellation/)

[Find your trademark class](/tools-calculators/trademark-class-finder/)

Compliance

Every year

[Company Annual Compliance](/company-annual-compliance/)[LLP Annual Compliance](/llp-annual-compliance/)[Outsourced Accounting](/professional-accounting/)[DIR-3 KYC](/dir-3-ekyc/)[CCFS Scheme 2026](/ccfs-scheme-2026/)[MCA Late Fee Calculator](/tools-calculators/mca-late-fee-calculator/)

Company changes

[Add Directors](/add-directors-to-company/)[Remove Directors](/remove-directors/)[Registered Office Change](/registered-office-change/)[Company Name Change](/company-name-change/)[Company Object Change](/company-object-change/)[Increase Authorised Capital](/increase-authorised-capital/)[Share Transfer](/share-transfer/)[LLP Partner Change](/llp-partner-change/)

Close or restore

[Company Winding Up](/company-winding-up/)[LLP Winding Up](/llp-winding-up/)[DIN Reactivation](/din-reactivation/)

[See your filing dates](/tools-calculators/roc-compliance-calendar/)

Licences

Business

[Startup India (DPIIT)](/startup-india-dpiit-registration/)[Udyam / MSME](/udyam-msme-registration/)[FSSAI Registration](/fassai-registration-in-india/)[MahaRERA Agent](/maharera-agent-registration/)[ISO Certification](/iso-certification-india/)[LEI Code](/lei-code-registration-india/)

Staff and directors

[PF Registration](/pf-registration-india/)[ESI Registration](/esi-registration-india/)[Professional Tax](/professional-tax-registration/)[Digital Signature (DSC)](/digital-signature/)[DIN Registration](/din-registration/)

Import and export

[IEC Registration](/iec-registration/)[IEC Renewal](/iec-renewal/)[AD Code Registration](/ad-code-registration/)[ICEGATE Registration](/icegate-registration-india/)[APEDA Registration](/apeda-registration/)[MPEDA Registration](/mpeda-registration/)

[Build your checklist](/tools-calculators/business-registration-checklist/)

[Free Tools](/tools-calculators/)[Blog](/blog/)[Glossary](/glossary/)[Guides](/guides/)[Templates](/templates/)[About](/about-ofinlegal/)[Contact](/contacts/)

[Call UAE desk](tel:+971505235779)[Call India](tel:+919136979390)[Talk to an advisor](/contacts/)

1.  [Home](/)
2.  [Free tools](/tools-calculators/)
3.  CIN & LLPIN Lookup

CIN & LLPIN Lookup
==================

**In short:** A CIN is the 21-character number every Indian company gets from the Registrar of Companies, for example U72900MH2015PTC123456: U for unlisted, a 5-digit activity code, MH for Maharashtra, 2015 as the year of incorporation, PTC for a private company and a 6-digit registration number. Paste a CIN or LLPIN below to decode it, then open MCA to see the live record.

Free, no sign-upRuns in your browserRules checked 20 October 2026

Reviewed by [Sagar Ruparelia](/sagar-ruparelia/), Founder & Head, Ofin Legal.Updated 20 October 2026

Check a CIN or LLPIN
--------------------

Decode the number, then see the live record on MCA

CIN (21 characters) or LLPIN (e.g. AAB-1234)Spaces are ignored.

Result

Enter a number to check

Paste a company’s CIN or an LLP’s LLPIN to see what each part means.

Next step:[Company Annual Compliance: fees, documents and process](/company-annual-compliance/)

How to use the CIN & LLPIN Lookup
---------------------------------

1.  **Find the number.** It is printed on the company’s letterhead, bills and notices.
2.  **Paste it.** Paste the CIN or LLPIN. Spaces and hyphens are fine.
3.  **Read the breakdown.** See listing status, state, year, class and registration number in plain words.
4.  **Check the live record.** Open MCA’s master data to see the company’s status, capital and filing dates.

CIN format explained
--------------------

| Characters | Meaning | Example (U72900MH2015PTC123456) |

| 1 | Listing status: L listed, U unlisted | U |
| 2-6 | Main business activity code (National Industrial Classification) | 72900 |
| 7-8 | State of the registered office | MH (Maharashtra) |
| 9-12 | Year of incorporation | 2015 |
| 13-15 | Company class | PTC (private limited) |
| 16-21 | Registration number | 123456 |

MCA has not published a public specification of the CIN. The parts and codes shown are as they appear on CINs issued by MCA. A CIN changes if the company changes its listing status, state or class.

Company class codes in a CIN
----------------------------

| Code | Company class |

| **PLC** | Public limited company |
| **PTC** | Private limited company |
| **OPC** | One person company |
| **NPL** | Not-for-profit licence company (s.8 / old s.25) |
| **GOI** | Company owned by Government of India |
| **SGC** | State Government company |
| **FLC** | Financial lease company |
| **FTC** | Subsidiary of a foreign company |
| **GAP** | Guarantee and association company (public) |
| **GAT** | Guarantee and association company (private) |
| **ULL** | Unlimited liability public company |
| **ULT** | Unlimited liability private company |

State codes in a CIN
--------------------

| Code | State or union territory |

| **AN** | Andaman & Nicobar |
| **AP** | Andhra Pradesh |
| **AR** | Arunachal Pradesh |
| **AS** | Assam |
| **BR** | Bihar |
| **CH** | Chandigarh |
| **CT** | Chhattisgarh |
| **DN** | Dadra & Nagar Haveli |
| **DD** | Daman & Diu |
| **DL** | Delhi |
| **GA** | Goa |
| **GJ** | Gujarat |
| **HR** | Haryana |
| **HP** | Himachal Pradesh |
| **JK** | Jammu & Kashmir |
| **JH** | Jharkhand |
| **KA** | Karnataka |
| **KL** | Kerala |
| **LD** | Lakshadweep |
| **MP** | Madhya Pradesh |
| **MH** | Maharashtra |
| **MN** | Manipur |
| **ML** | Meghalaya |
| **MZ** | Mizoram |
| **NL** | Nagaland |
| **OR** | Odisha |
| **PY** | Puducherry |
| **PB** | Punjab |
| **RJ** | Rajasthan |
| **SK** | Sikkim |
| **TN** | Tamil Nadu |
| **TG** | Telangana |
| **TR** | Tripura |
| **UP** | Uttar Pradesh |
| **UR** | Uttarakhand |
| **WB** | West Bengal |

Starting a company? See the [incorporation fee and stamp duty calculator](/tools-calculators/incorporation-stamp-duty-calculator/).

In this guide

1.  [What is CIN under the Companies Act?](#what-is-cin-under-the-companies-act)
2.  [CIN format meaning: reading the number in practice](#cin-format-meaning-reading-the-number-in-practice)
3.  [CIN number search on MCA, step by step](#cin-number-search-on-mca-step-by-step)
4.  [What should you check in the master data?](#what-should-you-check-in-the-master-data)
5.  [What is LLPIN, and how is an LLPIN search different?](#what-is-llpin-and-how-is-an-llpin-search-different)
6.  [Common mistakes when you verify a company](#common-mistakes-when-you-verify-a-company)
7.  [How Ofin Legal can help](#how-ofin-legal-can-help)

A CIN is the Corporate Identity Number (often called the Corporate Identification Number) that the Registrar allots to every company on incorporation under section 7(3) of the Companies Act 2013, and an LLPIN is the matching number for an LLP. This guide covers what the law says about the CIN, what the CIN format means in practice, and how to run a CIN number search or LLPIN search on MCA to see the live record. A CIN that decodes cleanly proves only that the number is well formed, never that the company is active.

What is CIN under the Companies Act?
------------------------------------

On and from the date in the certificate of incorporation, the Registrar allots the company a corporate identity number, "a distinct identity for the company", and includes it in the certificate (section 7(3)). Section 12(3)(c) then requires the company to print its CIN, name and registered office address on all business letters, billheads, letter papers, notices and official publications.

So the quickest place to find a CIN is the company's own paperwork. Two related rules help when you compare documents:

*   If the company changed its name in the last two years, it must print the former name as well (proviso to section 12(3)).
*   An OPC must show "One Person Company" in brackets below its name wherever the name is printed.

An LLP gets its LLPIN the same way. MCA's FiLLiP instruction kit says that once the incorporation form is processed, the LLP is registered and its PAN, TAN and LLPIN are allotted, and the certificate of incorporation states the LLPIN.

CIN format meaning: reading the number in practice
--------------------------------------------------

The six parts in the table above each answer a practical question: is it listed, what does it do, where is it registered, how old is it, what kind of company is it, and which registration is it. MCA has not published a formal specification, so the tool reads the parts as they appear on CINs that MCA has issued.

A few readings are especially useful when you vet a counterparty:

*   **Year.** Characters 9 to 12 give the year of incorporation. A supplier claiming 20 years in business but showing a CIN from 2023 may have re-formed recently.
*   **State.** The two letters show where the registered office was when the CIN was issued.
*   **Class.** NPL marks a not-for-profit Section 8 company, FTC a subsidiary of a foreign company.
*   **Changes.** The CIN changes if the company changes its listing status, its state or its class, so an older document may carry an older CIN.

> **Example.** Someone copies the made-up CIN U85300MH2020NPL123456 from a scanned letterhead as "U85300MH2O20NPL123456", with the letter O in place of a zero. The lookup above flags "Year: Must be 4 digits." Corrected, it decodes as unlisted, activity code 85300, registered office in Maharashtra, incorporated in 2020, a not-for-profit licence (Section 8) company, registration number 123456.

CIN number search on MCA, step by step
--------------------------------------

The tool decodes the number. The live record sits on the MCA portal under View Company or LLP Master Data, which works with a CIN, an LLPIN or the company's name. MCA describes master data as a facility for the general public. The search asks for a captcha, and you may be asked to log in with an MCA user account.

1.  Open [mca.gov.in](https://www.mca.gov.in/) and go to MCA Services, then Master Data, then View Company or LLP Master Data.
2.  Enter the CIN or LLPIN. Without one, type the first few characters of the name, search, and pick the entity from the list.
3.  Enter the captcha and submit. If the portal asks you to log in, register as a user first.
4.  Read the record: name, status, date of incorporation, capital, registered office and filing dates. MCA's help adds that the record lists charges and the directors or signatories, and describes a print option for your file.

What should you check in the master data?
-----------------------------------------

Start with the status, then the filing dates. An active status with recent annual filings is a good sign. A company marked struck off has been removed from the register under section 248, and a gap of several years in filings is a reason to ask questions before you sign or pay.

Then match the record against what you have been given:

*   **Name and registered office.** They should match the invoice, agreement or letterhead, allowing for a former name used in the last two years.
*   **Directors or signatories.** The person signing for the company should normally appear here.
*   **Charges.** Registered charges show that lenders hold security over the company's assets, which matters if you are lending to it or buying its assets.

Section 248(1) explains why the Registrar strikes companies off. The main grounds are failing to start business within one year of incorporation, carrying on no business for two financial years without applying for dormant status under section 455, and subscribers not paying their subscription with no declaration filed within 180 days.

Use the dates to work out what is overdue. The [ROC compliance calendar](/tools-calculators/roc-compliance-calendar/) gives the due dates, and the [MCA late fee calculator](/tools-calculators/mca-late-fee-calculator/) prices a delay. A struck-off name also stays out of reach for new companies for 20 years under rule 8A(1)(n), which matters if you are using the [company name search](/tools-calculators/company-name-search/).

What is LLPIN, and how is an LLPIN search different?
----------------------------------------------------

An LLPIN has three letters, a hyphen and four digits, and is allotted when the LLP is incorporated. The LLPIN search uses the same View Company or LLP Master Data screen, but the record to check is LLP-specific: the designated partners and the yearly LLP filings.

For an LLP, the key filings are Form 11 (annual return) by 30 May and Form 8 (statement of account and solvency) by 30 October. Designated partners are identified by their DIN, which works as the DPIN, and you can check those numbers with the [DIN lookup](/tools-calculators/din-lookup/).

Common mistakes when you verify a company
-----------------------------------------

These errors all come from trusting the number instead of the record.

*   Treating a valid format as proof of existence. The format check catches typos only.
*   Mixing up O and 0, or I and 1, when typing a CIN from a scan.
*   Using a CIN from an old document after the company changed its class, state or listing.
*   Confusing the CIN with the GSTIN. A GSTIN carries the PAN, not the CIN; check it with the [GSTIN validator](/tools-calculators/gstin-validator/).
*   Expecting an LLP to have a CIN. It has an LLPIN.

How Ofin Legal can help
-----------------------

If the master data shows your own company is behind on filings, Ofin Legal files the overdue returns and keeps you on schedule. See [company annual compliance](/company-annual-compliance/) and [LLP annual compliance](/llp-annual-compliance/).

Sources
-------

*   [The Companies Act, 2013 (India Code)](https://indiacode.gov.in/handle/123456789/496128)
*   [MCA: Master Data Services](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html)
*   [MCA instruction kit: Form FiLLiP](https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_Form%20FiLLiP.pdf)
*   [Companies (Incorporation) Fifth Amendment Rules, 2019, G.S.R. 357(E) (India Code)](https://indiacode.gov.in/handle/123456789/508788)

Rules this tool uses
--------------------

| Rule | What it says | Source |

| CIN format | 21 characters: listing status, activity code, state, year, class and registration number. | [Corporate Identification Number format (as used by MCA)](https://en.wikipedia.org/wiki/Corporate_Identification_Number) |
| LLPIN | MCA allots an LLPIN on incorporation in the pattern of three letters, a hyphen and four digits; foreign LLPs get an FLLPIN. | [Ministry of Corporate Affairs](https://www.mca.gov.in/) |
| Live record | MCA’s master data shows the company’s name, status, capital, registered office and filing dates. | [Ministry of Corporate Affairs](https://www.mca.gov.in/) |

Rules checked on 20 October 2026 and reviewed by Sagar Ruparelia. Laws and fees change; the official portals linked above are the final authority. This tool is for guidance, not legal advice.

CIN & LLPIN Lookup: frequently asked questions
----------------------------------------------

What is a CIN number?

The Corporate Identification Number is a 21-character code the Registrar of Companies gives every company in India. It shows whether the company is listed, its main activity code, the state of its registered office, the year of incorporation, its class (such as PTC for a private company) and its registration number.

How do I find a company’s CIN?

Companies must print their CIN on their letters, bills and notices, so it is usually on invoices and letterheads. You can also search the company by name on MCA (MCA Services → Master Data → View Company or LLP Master Data).

What do PTC, PLC and OPC mean in a CIN?

They are the company class: PTC is a private limited company, PLC a public limited company, OPC a One Person Company, NPL a not-for-profit (Section 8) company and FTC a subsidiary of a foreign company.

Can a CIN change?

Yes. The CIN changes when a company changes its listing status, moves its registered office to another state or changes its class, for example from private to public.

How do I check if a company is active?

Search its CIN on MCA’s master data. It shows the company status (such as active, struck off or under liquidation), its capital and the dates of its last annual filings. This tool checks and decodes the number; MCA shows the live record.

What is an LLPIN?

The LLP Identification Number given to every LLP on incorporation, in the pattern of three letters, a hyphen and four digits, such as AAB-1234. Foreign LLPs get an FLLPIN.

Free consultation

Want an expert to handle Company Annual Compliance?
---------------------------------------------------

Send your details and your result above goes with them. An Ofin Legal CA/CS calls you back within 24 hours (Mon-Sat) with the next steps.

*   Scope and fee confirmed in writing before any work starts
*   Chartered Accountants and Company Secretaries on the team
*   Rated 4.8 on Google from 129 reviews

Request a call back
-------------------

Takes 30 seconds.

Full name\*

Mobile number\*

+91+971+44+1+65+966

Email

Service neededNot sure, advise meBusiness setup in DubaiDubai mainland companyFree zone companyOffshore companyCorporate bank accountGolden or investor visaVAT or corporate taxPRO servicesDocument attestationUAE trademarkODI filing from IndiaPrivate Limited CompanyOne Person CompanyLLP RegistrationSection 8 CompanyIndian SubsidiaryPublic Limited CompanyPartnership FirmProprietorshipTrademark RegistrationTrademark Objection ReplyTrademark OppositionTrademark RenewalCompany Annual ComplianceCCFS Scheme 2026LLP Annual ComplianceGST RegistrationVirtual Office for GSTLLP Winding UpRegistered Office ChangeAdd DirectorsRemove DirectorsIncrease Authorised CapitalShare TransferCompany Name ChangeCompany Object ChangeDIR-3 KYCDIN ReactivationIEC RenewalStartup India (DPIIT)IEC RegistrationUdyam / MSMEProfessional TaxESI RegistrationFSSAI RegistrationAD Code RegistrationAPEDA RegistrationMPEDA RegistrationMahaRERA AgentDIN RegistrationICEGATE RegistrationISO CertificationLEI CodePF RegistrationDigital Signature (DSC)Nidhi CompanyOutsourced AccountingGST CancellationCompany Winding UpLLP Partner Change

Website

Get a call back

*   100% confidential
*   Reply in 24h
*   4.8 on Google

More free tools
---------------

[

### GSTIN Validator

Validate and decode any GST number: check digit, state, PAN and entity type.

Free tool

](/tools-calculators/gstin-validator/)[

### FSSAI Licence Number Check

Decode a 14-digit FSSAI number and verify it on FoSCoS.

Free tool

](/tools-calculators/fssai-license-number-check/)[

### DIN Lookup

Check a DIN, see the next KYC due date and verify the director on MCA.

Free tool

](/tools-calculators/din-lookup/)

[All free tools](/tools-calculators/)

Tell us what you need
---------------------

We recommend the right structure, then confirm the scope and our fee in writing before any work starts.

[+91 91369 79390](tel:+919136979390)[WhatsApp us](https://wa.me/919136979390)

![Ofin Legal compliance expert](/img/banner-expert.webp)

UAE company setup
-----------------

*   [All UAE services](/business-setup-in-uae/)
*   [Business setup in Dubai](/business-setup-in-dubai/)
*   [Dubai mainland company](/dubai-mainland-company-setup/)
*   [Offshore companies](/offshore-company-setup/)
*   [Abu Dhabi](/business-setup-in-abu-dhabi/)
*   [Sharjah](/business-setup-in-sharjah/)
*   [Ajman](/business-setup-in-ajman/)
*   [Ras Al Khaimah](/business-setup-in-ras-al-khaimah/)

Free zones
----------

*   [Compare free zones](/free-zone-company-setup/)
*   [Meydan](/meydan-free-zone/)
*   [IFZA](/ifza-company-setup/)
*   [DMCC](/dmcc-company-setup/)
*   [RAKEZ](/rakez-company-setup/)
*   [SPC Free Zone](/spc-free-zone/)
*   [Shams](/shams-free-zone/)
*   [Ajman Free Zone](/ajman-free-zone/)

Visas, banking and tax
----------------------

*   [Golden visa](/dubai-golden-visa/)
*   [Investor visa](/dubai-investor-visa/)
*   [Corporate bank account](/corporate-bank-account-dubai/)
*   [PRO services](/pro-services-dubai/)
*   [Corporate tax](/uae-corporate-tax/)
*   [VAT registration](/uae-vat-registration/)
*   [E-invoicing](/uae-e-invoicing/)
*   [UAE trademark](/uae-trademark-registration/)

From India
----------

*   [Business setup in Dubai from India](/business-setup-in-dubai-from-india/)
*   [ODI filing](/odi-filing/)
*   [Document attestation](/uae-attestation/)
*   [Mainland vs free zone](/mainland-vs-free-zone/)
*   [Freelance visa](/freelance-visa-dubai/)
*   [Setup cost calculator](/tools-calculators/uae-business-setup-cost-calculator/)
*   [For CA firms](/offer-for-chartered-accountants/)

India services
--------------

*   [Private Limited Company](/private-limited-company-registration/)
*   [LLP Registration](/limited-liability-partnership-registration/)
*   [Indian Subsidiary](/indian-subsidiary-of-foreign-company-registration/)
*   [Trademark Registration](/trademark-registration-services-india/)
*   [GST Registration](/gst-registration/)
*   [Company Annual Compliance](/company-annual-compliance/)
*   [IEC Registration](/iec-registration/)
*   [Startup India (DPIIT)](/startup-india-dpiit-registration/)
*   [Employer of Record in India](/employer-of-record-india/)
*   [All India services](/our-services/#india)

**Free UAE tools**[Setup cost calculator](/tools-calculators/uae-business-setup-cost-calculator/)[Mainland, free zone or offshore selector](/tools-calculators/uae-mainland-vs-free-zone-selector/)[Free zone finder](/tools-calculators/uae-free-zone-finder/)[Setup document checklist](/tools-calculators/uae-setup-document-checklist/)[Golden Visa route finder](/tools-calculators/uae-golden-visa-route-finder/)[Trademark class finder](/tools-calculators/uae-trademark-class-finder/)[Corporate tax route checker](/tools-calculators/uae-corporate-tax-route-checker/)[Free zone 0% tax test](/tools-calculators/uae-qfzp-zero-tax-test/)[Corporate tax deadline checker](/tools-calculators/uae-corporate-tax-deadline-checker/)[VAT registration threshold checker](/tools-calculators/uae-vat-registration-threshold-checker/)[VAT penalty calculator](/tools-calculators/uae-vat-penalty-calculator/)[E-invoicing phase checker](/tools-calculators/uae-e-invoicing-phase-checker/)[UAE and India compliance calendar](/tools-calculators/uae-india-compliance-calendar/)[Funding route selector](/tools-calculators/india-to-uae-funding-route-selector/)[ODI eligibility checker](/tools-calculators/odi-eligibility-checker/)[ODI APR and late fee calculator](/tools-calculators/odi-apr-late-fee-calculator/)[LRS headroom checker](/tools-calculators/lrs-headroom-checker/)[RBI Alert List checker](/tools-calculators/rbi-alert-list-forex-platform-checker/)[Form 15CA and 15CB checker](/tools-calculators/form-15ca-15cb-checker/)[India residential status checker](/tools-calculators/india-residential-status-checker/)[UAE tax residency checker](/tools-calculators/uae-tax-residency-checker/)[India-UAE dual residency checker](/tools-calculators/india-uae-dual-residency-checker/)[POEM risk checker](/tools-calculators/poem-risk-checker-uae-company/)[Treaty withholding finder](/tools-calculators/india-uae-treaty-withholding-finder/)[Emiratisation calculator](/tools-calculators/uae-emiratisation-calculator/)[Gratuity calculator](/tools-calculators/uae-gratuity-calculator/)

**UAE licences by industry**[E-commerce licence](/ecommerce-license-dubai/)[General trading licence](/general-trading-license-dubai/)[Gold trading licence](/gold-trading-license-dubai/)[Cosmetics trading](/cosmetics-trading-license-dubai/)[Restaurant licence](/restaurant-license-dubai/)[Medical clinic licence](/medical-clinic-license-dubai/)[Travel agency licence](/travel-agency-license-dubai/)[Event management licence](/event-management-license-dubai/)[Real estate brokerage](/real-estate-brokerage-license-dubai/)[Influencer licence](/influencer-license-dubai/)[Consultancy licence](/consultancy-license-dubai/)[Crypto licence](/crypto-trading-license-dubai/)[Forex trading company](/forex-trading-company-in-dubai-from-india/)[Proprietary trading](/proprietary-trading-company-dubai/)[DIFC foundation and family office](/difc-foundation-family-office/)

[![Ofin Legal](/logo-white.svg)](/)

UAE company setup for businesses in India, with the Indian filings handled by the same team.

[](https://www.facebook.com/ofinlegal)[](https://www.instagram.com/ofinlegal/)[](https://www.linkedin.com/company/ofinlegal/)[](https://x.com/OfinLegal)

UAE desk
--------

[+91 94102 47247](tel:+919410247247)

Happyhearts Corporate Services FZCO  
DSO-IFZA, IFZA Properties  
Dubai Silicon Oasis, Dubai, UAE  

Mumbai office
-------------

[+91 91369 79390](tel:+919136979390)[\[email protected\]](/cdn-cgi/l/email-protection#91e2e4e1e1fee3e5d1fef7f8fffdf4f6f0fdbff2fefc)

Shanti Bhuvan, C-3, Dr Rajendra Prasad Rd, Near Mulund Railway Station, Siddharth Nagar, Mulund West, Mumbai 400080

© 2026 Ofin Legal Pvt. Ltd., a company registered in India. CIN U74999MH2019PTC329102.

[About](/about-ofinlegal/)[Contact](/contacts/)[Mumbai services](/mumbai/)[Blog](/blog/)[Glossary](/glossary/)[Guides](/guides/)[Templates](/templates/)[Free tools](/tools-calculators/)[Careers](/career/)[Terms](/terms-and-conditions/)[Privacy](/privacy-policy/)[Refunds](/refund-policy/)[Disclaimer](/disclaimer-policy/)[Confidentiality](/confidentiality-policy/)

[Call now](tel:+919136979390)[WhatsApp](https://wa.me/919136979390)

[](https://wa.me/919136979390)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 6 · 11:51:42</summary>

```text
Fetched https://www.corplawupdates.in/updates/mca-master-data-company-check-guide from a non-preapproved source (HTTP 200 OK, text/html, 36313 characters).
<fetched-web-content>
MCA Master Data: How to Check Company Master Data on MCA V3   

[Skip to main content](#main-content)

India Edition|Primary-Source Regulatory Tracking

[RBI Repo **6.00%**·SDF **5.75%**·MSF **6.25%**](/rbi/repo-rate)

[CLCorpLawUpdates.inCorporate Law Intelligence](/)

[Updates](/updates)[Documents](/documents)

Tools

Regulators

[Guides](/guides)

Search[](/bookmarks "Saved Bookmarks")

[Subscribe](/newsletter "Subscribe to Free Weekly Newsletter")

[CLCorpLawUpdates.inCorporate Law Intelligence](/)

A free corporate-law intelligence platform dedicated to Indian regulatory updates and compliance tools. Built for Company Secretaries, Chartered Accountants, Cost Accountants (CMA), CS/CA/CMA Students, Legal Enthusiasts, and Compliance Professionals.

[](https://www.linkedin.com/company/corplawupdates/)[](https://x.com/CorpLawUpdates)[](https://www.instagram.com/corplawupdate)[](https://whatsapp.com/channel/0029VbCfcUEEgGfGLWOTvV1A)[](https://t.me/corplawupdate)

[Add CorpLawUpdates.in to Google Preferred Sources](https://www.google.com/preferences/source?q=https://www.corplawupdates.in)

### Explore

*   [Home](/)
*   [Updates](/updates)
*   [Documents](/documents)
*   [Tools](/tools)
*   [Glossary](/glossary)
*   [About](/about)
*   [Newsletter](/newsletter)
*   [Contact](/contact)
*   [Partner With Us](/partners)

### Regulators

*   [MCAMCA](/category/mca)
*   [SEBISEBI](/category/sebi)
*   [RBIRBI](/category/rbi)
*   [NCLTNCLT](/category/nclt)
*   [IBCIBC](/category/ibc)
*   [FEMAFEMA](/category/fema)
*   [CCICCI](/category/cci)
*   [LABOURLabour Law](/category/labour)
*   [IFSCAIFSCA (GIFT City)](/category/ifsca)
*   [DTDirect Tax (CBDT)](/category/direct-tax)
*   [IDTIndirect Tax (GST)](/category/indirect-tax)

### Stay Informed

Receive our curated weekly Monday digest of Indian corporate law developments directly in your inbox.

[Subscribe free](/newsletter)

[Weekly Briefing Archive (PDF) →](/newsletters)

© 2026 CorpLawUpdates.in[About](/about)[Contact](/contact)[Privacy](/privacy-policy)[Editorial](/editorial-policy)[Terms](/terms)[Disclaimer](/disclaimer)Cookie Preferences [RSS](/api/feed.xml)

Information provided is for educational purposes only and does not constitute legal advice.

[Home](/)/[Updates](/updates)/[MCA](/category/mca)/MCA Master Data Complete Guide: How to Check ...

Ministry of Corporate Affairs — MCA21 V3 portal

MCA[MCA updates](/category/mca)

A-AA+

MCA Master Data Complete Guide: How to Check Company Master Data, Directors & Charges on MCA V3
===============================================================================================

[KS](/author/komalpreet-singh)

[Komalpreet Singh](/author/komalpreet-singh)·[CorpLaw MCA & Corporate Compliance Desk](/editorial-policy)

Curated & fact-checked corporate law intelligence. Sourced directly from Ministry of Corporate Affairs (MCA) notifications, Companies Act 2013 rules, and official Gazette of India releases.

Verified against official source · Last verified 24 November 2026

25 November 202622 min read3,570 wordsSource: [Ministry of Corporate Affairs ...](https://www.mca.gov.in/ "Ministry of Corporate Affairs — MCA21 V3 portal")Medium impact

Share[X](https://twitter.com/intent/tweet?text=MCA%20Master%20Data%20Complete%20Guide%3A%20How%20to%20Check%20Company%20Master%20Data%2C%20Directors%20%26%20Charges%20on%20MCA%20V3&url=https%3A%2F%2Fwww.corplawupdates.in%2Fupdates%2Fmca-master-data-company-check-guide%3Futm_source%3Dtwitter%26utm_medium%3Dsocial)[LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.corplawupdates.in%2Fupdates%2Fmca-master-data-company-check-guide%3Futm_source%3Dlinkedin%26utm_medium%3Dsocial)[WhatsApp](https://wa.me/?text=MCA%20Master%20Data%20Complete%20Guide%3A%20How%20to%20Check%20Company%20Master%20Data%2C%20Directors%20%26%20Charges%20on%20MCA%20V3%20https%3A%2F%2Fwww.corplawupdates.in%2Fupdates%2Fmca-master-data-company-check-guide%3Futm_source%3Dwhatsapp%26utm_medium%3Dsocial)Save

Copy

PDF

[Preferred Source](https://www.google.com/preferences/source?q=https://www.corplawupdates.in "Add CorpLawUpdates.in to Google Preferred Sources")

**Legal basis:** Ministry of Corporate Affairs — MCA21 V3, Master Data Services (mca.gov.in); Companies Act, 2013, Sections 92 and 137 (annual return and financial statements)

Executive Summary

Key Takeaways

The complete MCA master data guide: what the Registrar's record shows (CIN, status, capital, directors, charges), the current MCA V3 route — Master Data Services after sign-in — and why the old no-login pages now error or load blank. Checked live on 25 November 2026.

*   MCA master data is the Registrar of Companies' summary record for a company or LLP: CIN, status, capital, registered address, directors with DINs, last filing dates and the index of charges.
*   As checked live on Wednesday 25 November 2026, the old no-login route is gone: MCA Services → Master Data → Master Data Services redirects to the sign-in page, and the older public master-data pages return an internal application error or load blank.
*   To check a record, sign in at mca.gov.in with a registered-user account (email ID for individuals; CIN or LLPIN for a company or LLP user) and search by CIN, LLPIN or company name.
*   Viewing master data is free; the filed documents behind View Public Documents — annual return, financial statements, MoA and AoA — cost ₹100 per company.
*   Read five fields together before dealing with a company: status, date of balance sheet, date of last AGM, paid-up capital and open charges.
*   Master data does not show shareholders, turnover or profit, GST status, litigation or credit ratings — those need the filed documents or other registers.

Quick Answer
------------

MCA master data is the Registrar's summary record for a company or LLP — CIN, status, capital, address, directors with DINs, filing dates and charges. On MCA21 V3, go to mca.gov.in → MCA Services → Master Data → Master Data Services, sign in, and search by CIN, LLPIN or company name. Viewing is free; filed documents cost ₹100 per company.

[Read the official notificationMinistry of Corporate Affairs — MCA21 V3 portal · mca.gov.in](https://www.mca.gov.in/)

![MCA master data complete guide — check any company, CIN, directors and charges in one record](/api/image-proxy?url=https%3A%2F%2Fi.ibb.co%2FTDb0ZcFk%2Fmca-master-data-guide-banner-1200x675.webp&w=1200)

**Evergreen Guide** — A complete step-by-step guide, not a news update. Checked against official sources. Last verified: 24 November 2026.

**MCA master data** is the one-page official record the Ministry of Corporate Affairs keeps for every company and LLP registered in India — its CIN, status, capital, registered address, directors and charges. To check it, go to **mca.gov.in → MCA Services → Master Data → Master Data Services**, sign in with an MCA account, and search by CIN, LLPIN or company name. As checked on Wednesday 25 November 2026, the old public no-login route no longer works: the master-data pages that older guides link to return an error or load blank, and the current menu sends you to the sign-in page first.

⚡ Quick Answer

MCA master data is the [Registrar of Companies](/glossary/registrar-of-companies "Registrar of Companies definition")' summary record for a company or LLP: CIN, name, ROC, category and class, authorised and [paid-up capital](/glossary/paid-up-capital "Paid-up Capital definition"), incorporation date, registered address and email, last AGM and balance-sheet dates, company status, directors with DINs, and the index of charges. On [MCA21](/glossary/mca21 "MCA21 definition") V3 you reach it at **mca.gov.in → MCA Services → Master Data → Master Data Services**, after signing in with a registered-user account (email ID is the user ID for individuals; companies sign in with their CIN or LLPIN). Viewing master data itself is free. Filed documents — the annual return, financial statements, MoA and AoA — are a separate, paid service: View Public Documents costs ₹100 per company.

⚠ Read this first — the route changed

Most guides on the internet still say company master data can be viewed without logging in. **That is no longer true.** Checked live on Wednesday 25 November 2026: the MCA Services → Master Data menu now lists **Master Data Services**, which redirects straight to the MCA User Login / Registration page; the older "View Company / LLP Master Data" pages return an "internal application error"; and the master-data page found through the site's own search loads completely blank (its URL even carries a typo, "view-compnay-or-llp-master-data"). If a link or an old guide sends you to an error page, you are not doing anything wrong — the public route has moved behind the sign-in. This guide follows the route that works today, and the check date is stated so you can tell when it was last verified.

What is MCA master data?
------------------------

Every company incorporated under the Companies Act, 2013 and every LLP registered under the [Limited Liability Partnership](/glossary/llp "Limited Liability Partnership definition") Act, 2008 has an entry in the MCA21 registry, kept by the Registrar of Companies (ROC) for its state. Master data is the summary of that entry — the facts the ROC holds about the entity, as filed by the company itself and approved by the ROC. It is the first check before signing a contract, extending credit to a vendor, investing in or buying a business, joining as a director, or verifying that a company that has written to you actually exists.

The MCA homepage itself shows the scale of the register: as of 31 October 2026, there were **22,04,326 active companies** and **5,41,436 active LLPs** on the registry. Master data covers all of them, and it covers LLPs on the same service — you search an LLP by its LLPIN instead of a CIN.

Two things to understand before you read a record. First, master data is only as current as the company's filings: it changes when the company files the right form and the ROC approves it, so a filing approved today may not show immediately. Second, it is a summary, not the file itself — it tells you the company exists, who its directors are and whether it files on time, but the actual annual return and financial statements sit behind the paid View Public Documents service.

What the record shows: every field
----------------------------------

The master-data record has three parts: the company or LLP details, the directors and signatory details, and the index of charges. MCA's own description of the service says it provides "the details about the Company or LLP e.g. Registration Number, Name, Date of Incorporation, Company status, RoC etc." The full field list below is the MCA record itself, as the portal publishes it.

| Field | What it tells you | What to check |
| **CIN** | The company's unique 21-character Corporate Identification Number | Matches the CIN on the invoice, agreement or offer letter; use it as the identifier from here on, because names can be near-identical and CINs cannot |
| **Company name** | The exact legal name as registered | Spelling matches the GST certificate and bank account name — a brand or trade name can differ from the legal name |
| **ROC code** | The Registrar of Companies office that holds the record | Tells you which ROC to deal with if something on the record is wrong |
| **Registration number** | The company's number with its ROC (the last six digits of the CIN) | Cross-checks against the CIN |
| **Company category & sub-category** | How the company is constituted — e.g. "Company limited by Shares", "Non-govt company" | Sets expectations for who controls it; a government company or a subsidiary of a foreign company shows up here |
| **Class of company** | Private, public, [One Person Company](/glossary/one-person-company "One Person Company definition"), and similar classes | A private company cannot invite the public to buy its shares; an OPC has a single member |
| **[Authorised capital](/glossary/authorised-capital "Authorised Capital definition")** | The ceiling of [share capital](/glossary/share-capital "Share Capital definition") the company may issue | A ceiling, not money in the bank — it says nothing about funds actually raised |
| **Paid-up capital** | The capital shareholders have actually paid in | A very small paid-up capital next to a large order or credit line is a question worth asking |
| **Number of members** | Shown for companies without share capital (0 for most companies limited by shares) | Relevant mainly for Section 8 and guarantee companies |
| **Date of incorporation** | When the company was registered | A company a few months old asking for large advance payments deserves a harder look |
| **Registered address** | The official address for legal notices | Matches the address on the invoice and the agreement |
| **Email ID** | The official email registered with the ROC | Use it to check whether an email claiming to be from the company is genuine |
| **Date of last AGM** | When shareholders last met in an [annual general meeting](/glossary/annual-general-meeting "Annual General Meeting definition") | An old date means the company has not held an AGM in years — a compliance red flag |
| **Date of balance sheet** | The period end of the latest financial statements filed (AOC-4) | The fastest compliance-health check on the page: if this is two or more years old, the company is behind on filings |
| **Company status (for e-filing)** | The company's current standing — Active, Strike Off, Dormant, Under Liquidation and others | Anything other than Active needs an explanation before you deal with the company; see the status table below |

How to check MCA master data on V3: step by step
------------------------------------------------

The whole check takes a few minutes once you have an MCA account. If you do not have one yet, registration takes a few minutes and involves no payment — the steps are in our [MCA21 V3 login guide](/updates/mca21-v3-login-guide).

1.  **Open the MCA portal at mca.gov.in.** Use the official domain only — several private sites copy MCA data and present it as official, and their copies can be stale.
2.  **Go to MCA Services → Master Data → Master Data Services.** This is the current menu route, verified 25 November 2026. (If your load still shows the older menu, the same service appears there as "View Company / LLP Master Data".)
3.  **Sign in.** The portal takes you to the MCA User Login / Registration page. Individuals sign in with their registered email ID; a company or LLP user signs in with its CIN, LLPIN or FCRN. If you have no account, choose Register: the form runs through four steps — user category, personal details, contact details, login details — starting with your category (Registered User or Business User), your role (Individual, for a registered user) and your PAN, and it has no payment step.
4.  **Search by CIN, LLPIN or company name.** For a company, enter the 21-character CIN; for an LLP, its LLPIN. If you only have the name, type it and pick the right entity from the matches — confirm it using the incorporation date and the state, because many companies have similar names. Copy the CIN from the result and use it as the identifier from then on.
5.  **Read the record, then open the directors and charges sections.** The master-data page shows the company details first; the directors/signatory details and the index of charges are shown alongside it. Use the print option if you need a copy for your records.

💡 Why the sign-in? The record is still free

Signing in does not make master data paid. MCA's own V3 user guide lists Master Data services among the basic services open to a registered user, and viewing the record costs nothing — the same account also unlocks View Public Documents (paid, ₹100 per company) and the filing-status and complaint services. Only a Business User account, with a digital signature, can file forms.

Company status: what each value means
-------------------------------------

The status field is one line on the record, but it carries the most consequence. These are the values the registry uses:

| Status | What it means | What to do |
| **Active** | The company is live on the register and, in the normal case, filing | Still check the last AGM and balance-sheet dates — "Active" alone does not prove filings are current |
| **Strike Off** | The ROC has struck the company's name off the register — it no longer legally exists | Do not contract with it or pay it; a struck-off company cannot legally carry on business |
| **Under Process of Strike Off** | Strike-off proceedings are under way but not complete | Treat as high risk and ask for an explanation in writing |
| **Dormant** | The company has declared itself inactive under Section 455 of the Companies Act, 2013 | It exists but is not trading; check why it went dormant before dealing with it |
| **Under Liquidation** | The company is being wound up | Deal only with the [liquidator](/glossary/liquidator "Liquidator definition"), never with the old management |
| **Amalgamated** | The company has merged into another company | Find the surviving company's record and deal with that entity |
| **Dissolved** | The company has been wound up and dissolved | It no longer exists; do not transact with it |
| **Converted to LLP** | The company converted itself into a limited liability partnership | Look up the LLP by its LLPIN instead |

Directors and charges: the two sections that matter most
--------------------------------------------------------

**Directors and signatory details.** This section lists every current director (and [key managerial person](/glossary/key-managerial-personnel "Key Managerial Personnel definition")) with their DIN — the 8-digit [Director Identification Number](/glossary/din "DIN definition") — their name, the date they were appointed, and the date they ceased, if they have. It also shows past signatories. Two checks matter here: first, is the person signing your contract actually listed as a director? Second, have several directors resigned recently — visible through the appointment and cessation dates — which is a question worth asking before you proceed. To check what else a director is connected to, the same menu has a "View Director Details" service: enter the DIN and it shows the director's other directorships.

**Index of charges.** A [charge](/glossary/charge-companies-act "Charge definition") is a security a company creates over its assets when it borrows — a bank loan, an overdraft, a hypothecation. The index lists each charge with the assets under charge, the charge amount, the dates of creation and modification, and its status: **OPEN** means the security is still live, **CLOSED** (satisfied) means the loan has been repaid and the charge released. A company whose assets are already heavily charged to a bank has less to offer a new creditor, so read this section before extending credit or taking security yourself. What the index does not show is the loan's terms, the assets in detail, or unsecured borrowings — for those you need the filed charge documents through View Public Documents.

💡 The five-second health check

Open any company's record and read five fields together: **status** (should be Active), **date of balance sheet** (should be the last financial year), **date of last AGM** (should be within the last year), **paid-up capital** (should be proportionate to the deal), and **open charges** (should not already cover everything the company owns). If all five look right, the company is at least a live, filing entity. If two or more look wrong, ask for the filed annual return and financial statements before you go further — that is what the [MGT-7 annual return](/updates/form-mgt-7-mgt-7a-annual-return-guide-2026) and [ADT-1 auditor appointment](/updates/form-adt-1-auditor-appointment-guide) guides explain.

Checking an LLP
---------------

The same service covers LLPs: search by the LLPIN (the LLP Identification Number) instead of a CIN, and the record shows the LLP's partners with their DPINs, its registered address, and its filing dates. LLPs file different forms on different dates — Form 11, the annual return, is due by 30 May each year, and Form 8, the statement of account and solvency, is due by 30 October each year. If an LLP's record shows a balance-sheet date older than the last 30 October, its Form 8 is overdue. The "View Director / Designated Partner Details" service in the same menu covers LLP partners by DPIN.

Decoding the CIN
----------------

The CIN is a 21-character code, and each part of it can be checked against the rest of the record. Our [CIN Decoder](/tools/cin-decoder) does this automatically, but the structure is worth knowing:

| Characters | Meaning | Example |
| 1st | Listing status: L for listed, U for unlisted | U |
| 2nd–6th | Industry code (NIC — National Industrial Classification) | 74999 |
| 7th–8th | State of incorporation | DL (Delhi), MH (Maharashtra) |
| 9th–12th | Year of incorporation | 2018 |
| 13th–15th | Ownership type: PTC (private), PLC (public), OPC (one person), NPL (Section 8 not-for-profit) | PTC |
| 16th–21st | Sequential registration number with the ROC | 335210 |

So U74999DL2018PTC335210 reads as: an unlisted private company, incorporated in Delhi in 2018. If the CIN's state code says DL but the registered address on the record is in Mumbai, or the year in the CIN does not match the incorporation date, something is wrong with the CIN you were given — ask for the correct one before you rely on it.

What master data does NOT show
------------------------------

Knowing the limits matters as much as knowing the contents. Master data does **not** show shareholders (those are listed in the annual return, Form [MGT-7](/glossary/mgt-7 "MGT-7 definition")); turnover, profit or net worth (those are in the financial statements, [Form AOC-4](/glossary/form-aoc-4 "Form AOC-4 definition")); bank accounts or employees; GST registration or income-tax status; litigation or credit ratings; or the terms of any loan. For the filed documents themselves — the certificate of incorporation, memorandum and articles, annual returns, financial statements and charge documents — use **View Public Documents** on the same portal: sign in with your free registered-user account and pay ₹100 per company to view its filed record. The directors' other directorships come from the DIN search, not from the company record itself.

If the portal will not load the record
--------------------------------------

⚠ Common problems, and what they mean

*   **"Internal application error" on a master-data link** — you followed an old public link. Those pages no longer work; go to mca.gov.in and use MCA Services → Master Data → Master Data Services after signing in.
*   **A blank page from the site search** — the same cause. The master-data page the site search returns loads with no content; do not wait on it, use the signed-in route instead.
*   **The menu shows different items on different loads** — seen live on 25 November 2026: the menu sometimes shows the older five-item list and usually shows the two-item list. Either way, "Master Data Services" (or, on the older list, "View Company / LLP Master Data") is the service you want.
*   **"No record found" for a name search** — check the spelling, try the CIN instead, and remember that LLPs need the LLPIN, not a CIN. Names can also be near-identical: confirm by incorporation date and state before concluding the company does not exist.
*   **A recent filing is not reflected** — master data updates only after the ROC approves the filing. Check again after a few days; if an approved filing still does not show, raise a ticket with the MCA helpdesk quoting the SRN of the approved form.
*   **The portal is slow or unresponsive** — MCA V3 slows near filing deadlines, especially September to November. Try outside peak hours rather than refreshing repeatedly.

Frequently asked questions
--------------------------

**How do I get master data of the company from the MCA web portal?** Sign in at mca.gov.in, go to MCA Services → Master Data → Master Data Services, and search by CIN or company name (LLPIN for an LLP). The free record shows the CIN, company status, capital, registered address, directors with DINs, last filing dates and the index of charges. As checked on 25 November 2026, master data now needs a free MCA registered-user sign-in — the old no-login pages return an error or load blank.

**How do I download company master data from MCA?** Open the company record in Master Data Services after sign-in and save or print the master data page. Viewing is free; only the filed documents behind View Public Documents are paid, at ₹100 per company.

**How do I check company master data on MCA?**  
Go to mca.gov.in → MCA Services → Master Data → Master Data Services, sign in with a free MCA registered-user account, and search by the company's CIN or name (LLPIN for an LLP). The record shows the CIN, status, capital, registered address, directors with DINs, last filing dates and the index of charges. As of 25 November 2026 the search needs a sign-in; the old no-login pages return an error or load blank.

**Is MCA master data free?**  
Yes. Viewing master data costs nothing, and creating the MCA registered-user account you now need to reach it involves no payment step — the registration form runs through user category, personal details, contact details and login details, with no payment anywhere in it. Only the filed documents behind View Public Documents are paid, at ₹100 per company.

**Can I check MCA master data without login?**  
Not any more, as checked on 25 November 2026. The current menu routes Master Data through Master Data Services, which redirects to the MCA User Login / Registration page, and the older public pages return an "internal application error" or load blank. Older guides that describe a no-login search were written before this change.

**How do I get company master data from MCA by name if I do not have the CIN?**  
Search by the company name on the Master Data Services page after signing in, and pick the right entity from the matches using its incorporation date and state. Once you have the record, copy the CIN from it and use the CIN for every later search, because names can be near-identical.

**What is the difference between MCA master data and View Public Documents?**  
Master data is the free one-page summary — identity, status, capital, address, directors, charges and last filing dates. View Public Documents is the paid service (₹100 per company) that opens the actual filed forms: the certificate of incorporation, memorandum and articles, annual returns, financial statements and charge documents.

**How do I check director details on MCA?**  
On the company record, open the directors/signatory details section — it lists each director's name, DIN and appointment date. To check a director across all their companies, use "View Director Details" in the same Master Data menu and search by the DIN.

**How do I check the master data of an LLP?**  
The same service covers LLPs: search by the LLPIN instead of a CIN. The record shows the LLP's partners with DPINs, registered address and filing dates. LLPs file Form 11 (annual return) by 30 May and Form 8 (statement of account and solvency) by 30 October each year.

**Why does MCA master data show old information?**  
The record reflects filings only after the ROC approves them, so a filing approved recently may not show yet. If the details are wrong rather than merely old — a wrong address, a director who has resigned — the company has to file the correcting form (for example DIR-12 for a director change) and get it approved; you cannot edit master data directly on the portal.

Related guides and tools
------------------------

*   [MCA21 V3 Login: Step-by-Step MCA V3 Portal Login, Registration & DSC Guide](/updates/mca21-v3-login-guide) — creating the free account and signing in, which master data now requires.
*   [CIN Decoder](/tools/cin-decoder) — paste any CIN and read off listing status, industry, state, year and company type.
*   [MGT-7 & MGT-7A Complete Guide: Annual Return Due Date, Fees, Penalty & MCA V3 Filing](/updates/form-mgt-7-mgt-7a-annual-return-guide-2026) — the annual return behind the "date of balance sheet" and filing dates on the record.
*   [Form ADT-1 Complete Guide: Auditor Appointment Due Date, Fees, Penalty & MCA V3 Filing](/updates/form-adt-1-auditor-appointment-guide) — the auditor appointment the record's filing dates depend on.
*   [DIR-3 KYC Complete Guide](/updates/dir-3-kyc-web-2026-complete-guide) — the annual director KYC that keeps a DIN active on the record.

**Sources (official):** Ministry of Corporate Affairs, MCA21 V3 portal — [mca.gov.in](https://www.mca.gov.in/) (menu, Master Data Services login redirect, old master-data pages and site-search result checked live on Wednesday 25 November 2026; registration page — four steps, user category and role, PAN — checked live the same day; the portal's own descriptions: Master Data "facilitates to view the master data of the company/LLP" and Master Data Services "facilitates to view the master data of the company/LLP & directors"); MCA21 V3 Login & Registration FAQs (user types, Master Data services for registered users, registration requirements, email ID as the user ID); MCA homepage company and LLP counts as of 31 October 2026; Lok Sabha Unstarred Question 10, 21 July 2025 (company e-forms moved to MCA21 V3 on 14 July 2025). The master-data field list follows the MCA master-data record as published on the portal. Note: MCA publishes no help or FAQ page describing what master data contains beyond the one-line service descriptions above — the field list here is the portal's own published record. **Last verified: 25 November 2026.**

Advertisement

[KS](/author/komalpreet-singh)

🏛 MCA Compliance Desk

### CorpLaw MCA & Corporate Compliance Desk

Verified Source

Researched & Reviewed by:[Komalpreet Singh (Founder & Editor, CorpLawUpdates.in)](/author/komalpreet-singh)

Curated & fact-checked corporate law intelligence. Sourced directly from Ministry of Corporate Affairs (MCA) notifications, Companies Act 2013 rules, and official Gazette of India releases.

Sources:Ministry of Corporate Affairs (MCA) ·Registrar of Companies (RoC) ·Gazette of India

[\[email protected\]](/cdn-cgi/l/email-protection#01646568756e7368606d41626e73716d6076747165607564722f686f3e7274636b6462753c446568756e7368606d243331486f7074687378243331243347243331426e7373646275686e6f2432402433314c42402433314c607275647324333145607560243331426e6c716d6475642433314674686564243240243331496e76243331756e243331426964626a243331426e6c71606f782433314c6072756473243331456075602433422433314568736462756e7372243331243337243331426960736664722433316e6f2433314c42402433315732)[Editorial Standards & Policy →](/editorial-policy)

Statutory & Regulatory Disclaimer

The regulatory analysis and statutory interpretations published on CorpLawUpdates.in are compiled exclusively for educational, academic, and professional informational reference. This publication does not constitute formal legal opinion, chartered accountancy certification, or professional corporate secretarial advice. While reasonable editorial care is exercised to verify content against primary gazettes and regulator notifications, applicability varies by individual corporate structure and statutory threshold. Readers and compliance officers are advised to consult a qualified Company Secretary (CS), Chartered Accountant (CA), or Legal Practitioner before executing statutory filings or corporate decisions.

Share[X](https://twitter.com/intent/tweet?text=MCA%20Master%20Data%20Complete%20Guide%3A%20How%20to%20Check%20Company%20Master%20Data%2C%20Directors%20%26%20Charges%20on%20MCA%20V3&url=https%3A%2F%2Fwww.corplawupdates.in%2Fupdates%2Fmca-master-data-company-check-guide%3Futm_source%3Dtwitter%26utm_medium%3Dsocial)[LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.corplawupdates.in%2Fupdates%2Fmca-master-data-company-check-guide%3Futm_source%3Dlinkedin%26utm_medium%3Dsocial)[WhatsApp](https://wa.me/?text=MCA%20Master%20Data%20Complete%20Guide%3A%20How%20to%20Check%20Company%20Master%20Data%2C%20Directors%20%26%20Charges%20on%20MCA%20V3%20https%3A%2F%2Fwww.corplawupdates.in%2Fupdates%2Fmca-master-data-company-check-guide%3Futm_source%3Dwhatsapp%26utm_medium%3Dsocial)Save

Copy

PDF

[Preferred Source](https://www.google.com/preferences/source?q=https://www.corplawupdates.in "Add CorpLawUpdates.in to Google Preferred Sources")

Direct Broadcast · WhatsApp Channel

Every update, the moment it publishes
-------------------------------------

Circulars land the day they are issued. Follow our WhatsApp channel once and receive every regulatory update the same day it goes live.

[Follow Channel](https://whatsapp.com/channel/0029VbCfcUEEgGfGLWOTvV1A)

Official Sources

*   [Ministry of Corporate Affairs — MCA21 V3 portal](https://www.mca.gov.in/)

Was this article accurate and helpful?

Help us maintain high verification standards across corporate law updates.

HelpfulReport Issue

Tags:[#MCA Master Data](/updates?search=MCA%20Master%20Data)[#Company Master Data](/updates?search=Company%20Master%20Data)[#MCA V3](/updates?search=MCA%20V3)[#CIN](/updates?search=CIN)[#ROC](/updates?search=ROC)[#Director Details](/updates?search=Director%20Details)[#Company Search](/updates?search=Company%20Search)[#Evergreen Guide](/updates?search=Evergreen%20Guide)

Google Search · Preferred Source

### Follow CorpLawUpdates.in in Google Search

Add **CorpLawUpdates.in** as a Google Preferred Source to surface our verified MCA, SEBI, RBI, and IBBI briefings in eligible search results.

Official Google Search personalisation · One-click add

[Add to Preferred Sources](https://www.google.com/preferences/source?q=https://www.corplawupdates.in)

[How Google Preferred Sources works](https://developers.google.com/search/docs/appearance/preferred-sources)

Related Updates
---------------

[

![SHANTI Act 2025 in Force 24 December 2026: Private Companies Can Seek Nuclear Licence, Rules Awaited](/api/image-proxy?url=https%3A%2F%2Fi.ibb.co%2F1JPtTQRX%2Fbanner-shanti-act-2025-commencement-private-nuclear-companies-1200x675.webp&w=420)

MCAMandatory12 min

### SHANTI Act 2025 in Force 24 December 2026: Private Companies Can Seek Nuclear Licence, Rules Awaited

SHANTI Act 2025 in force 24 Dec 2026 (S.O. 6935(E)): Indian companies eligible for nuclear licences, liability caps ₹100–3,000 crore, rules awaited.

Department of Atomic Energy Notification S.O.…25 December 2026· Eff. 24 December 2026CiteSave](/updates/shanti-act-2025-commencement-private-nuclear-companies)[

![MCA Ind AS 118 Notified, Replaces Ind AS 1 from 1 April 2027: New P&L Format for Companies](/api/image-proxy?url=https%3A%2F%2Fi.ibb.co%2FYBgGXh3s%2Fbanner-mca-ind-as-118-2026-12-21-1200x675.webp&w=420)

MCAMandatory16 min

### MCA Ind AS 118 Notified, Replaces Ind AS 1 from 1 April 2027: New P&L Format for Companies

MCA notifies Ind AS 118 (G.S.R. 1068(E), 16 Dec 2026), replacing Ind AS 1 from 1 April 2027: five P&L categories, operating profit subtotal, MPM reconciliation note.

MCA Notification G.S.R. 1068(E) dated 16…21 December 2026· Eff. 1 April 2027CiteSave](/updates/mca-ind-as-118-presentation-disclosure-financial-statements)[

![Form MGT-14 Filing Guide: Due Date, Applicability, Fees, Late Fee & Penalty](/api/image-proxy?url=https%3A%2F%2Fi.ibb.co%2Fv4gSm6cP%2Fform-mgt-14-filing-guide-banner-1200x675.webp&w=420)

MCA· Medium16 min

### Form MGT-14 Filing Guide: Due Date, Applicability, Fees, Late Fee & Penalty

Complete MGT-14 guide: which resolutions Section 117(3) covers, private-company exemption, 30-day due date, ₹200–₹600 fees, 2×–12× late fee, Section 117(2) penalty and MCA V3 filing steps.

India Code — Companies Act, 2013 (Sections…9 December 2026CiteSave](/updates/form-mgt-14-filing-guide)

Browse More MCA Updates
-----------------------

[All MCA Updates](/category/mca)[All Updates](/updates)[Compliance Calendar](/calendar)[Newsletter](/newsletter)

0%
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 11:51:43</summary>

```text
Fetched https://simplysetup.com/guides/where-indias-companies-are-registered/ from a non-preapproved source (HTTP 200 OK, text/html, 53362 characters, truncated to the first 39922, then a model-extracted summary of the rest).
<fetched-web-content>
     Companies Registered in India by State and City: MCA Register Data, Updated Monthly | SimplySetup                                                         

Now live across India — Coworking, Meeting Rooms & Managed Offices, all in one place. [Explore spaces →](https://simplysetup.com/managed-spaces/)

×

 [simplysetup](https://simplysetup.com/)

[](https://simplysetup.com/contact/)

[simplysetup](https://simplysetup.com/)

Virtual Office

Virtual OfficeBusiness address, GST & registration in 50+ cities

By Use Case

[Tech Startups](https://simplysetup.com/usecase/virtual-office-for-tech-startups) [Consultants](https://simplysetup.com/usecase/virtual-office-for-consultants) [Freelancers](https://simplysetup.com/usecase/virtual-office-for-freelancers) [E-commerce](https://simplysetup.com/usecase/virtual-office-for-ecommerce) [Import / Export](https://simplysetup.com/usecase/virtual-office-for-import-export) [View all use cases →](https://simplysetup.com/usecase)

By Purpose

[Company Registration](https://simplysetup.com/virtual-office-for-company-registration/) [GST Registration](https://simplysetup.com/virtual-office-for-gst-registration/) [Bank Account Opening](https://simplysetup.com/virtual-office-for-bank-account-formation/) [MSME Registration](https://simplysetup.com/virtual-office-for-msme-registration/) [LLP Registration](https://simplysetup.com/virtual-office-for-llp-registration/) [View all purposes →](https://simplysetup.com/purpose)

By City

[Mumbai](https://simplysetup.com/virtual-office/mumbai/) [Delhi](https://simplysetup.com/virtual-office/delhi/) [Bangalore](https://simplysetup.com/virtual-office/bangalore/) [Hyderabad](https://simplysetup.com/virtual-office/hyderabad/) [Chennai](https://simplysetup.com/virtual-office/chennai/) [Pune](https://simplysetup.com/virtual-office/pune/) [Gurgaon](https://simplysetup.com/virtual-office/gurugram/) [Noida](https://simplysetup.com/virtual-office/noida/)

[View all cities →](https://simplysetup.com/virtual-office/)

Services

[Company Registration](https://simplysetup.com/registration) [GST Registration](https://simplysetup.com/gst-registration) [ROC & MCA Compliance](https://simplysetup.com/compliance) [MSME / Udyam](https://simplysetup.com/compliance/msme) [All services →](https://simplysetup.com/registration)

Not sure what you need? Get free expert advice.[Talk to an expert →](https://simplysetup.com/contact/)

Long Term Leasing

Long Term LeasingOffices and desks for months or years.

[Managed SpacePrivate, branded offices run for you on a fixed monthly fee.](https://simplysetup.com/managed-spaces/)

[Mumbai](https://simplysetup.com/managed-spaces/mumbai/) [Gurgaon](https://simplysetup.com/managed-spaces/gurugram/) [Pune](https://simplysetup.com/managed-spaces/pune/) [Bangalore](https://simplysetup.com/managed-spaces/bangalore/) [Delhi](https://simplysetup.com/managed-spaces/delhi/) [Chennai](https://simplysetup.com/managed-spaces/chennai/) [Hyderabad](https://simplysetup.com/managed-spaces/hyderabad/) [Kolkata](https://simplysetup.com/managed-spaces/kolkata/) [Ahmedabad](https://simplysetup.com/managed-spaces/ahmedabad/)

[Coworking SpaceDedicated desks and private cabins in shared, fully-equipped spaces.](https://simplysetup.com/coworking-space/)

[Mumbai](https://simplysetup.com/coworking-space/mumbai/) [Gurgaon](https://simplysetup.com/coworking-space/gurugram/) [Pune](https://simplysetup.com/coworking-space/pune/) [Bangalore](https://simplysetup.com/coworking-space/bangalore/) [Delhi](https://simplysetup.com/coworking-space/delhi/) [Chennai](https://simplysetup.com/coworking-space/chennai/) [Hyderabad](https://simplysetup.com/coworking-space/hyderabad/) [Kolkata](https://simplysetup.com/coworking-space/kolkata/) [Ahmedabad](https://simplysetup.com/coworking-space/ahmedabad/)

[Commercial RentalsBare-shell and fitted commercial office space on long-term lease.](https://simplysetup.com/commercial-rentals/)

[Mumbai](https://simplysetup.com/commercial-rentals/mumbai/) [Gurgaon](https://simplysetup.com/commercial-rentals/gurugram/) [Pune](https://simplysetup.com/commercial-rentals/pune/) [Bangalore](https://simplysetup.com/commercial-rentals/bangalore/) [Delhi](https://simplysetup.com/commercial-rentals/delhi/) [Chennai](https://simplysetup.com/commercial-rentals/chennai/) [Hyderabad](https://simplysetup.com/commercial-rentals/hyderabad/) [Kolkata](https://simplysetup.com/commercial-rentals/kolkata/) [Ahmedabad](https://simplysetup.com/commercial-rentals/ahmedabad/)

How much space does your team need?[Office space calculator →](https://simplysetup.com/office-space-calculator/)

Short Term Leasing

Short Term LeasingRooms and venues by the hour or the day.

[Meeting RoomsMeeting & conference rooms by the hour or the day.](https://simplysetup.com/meeting-rooms/)

[Mumbai](https://simplysetup.com/meeting-rooms/mumbai/) [Gurgaon](https://simplysetup.com/meeting-rooms/gurugram/) [Pune](https://simplysetup.com/meeting-rooms/pune/) [Bangalore](https://simplysetup.com/meeting-rooms/bangalore/) [Delhi](https://simplysetup.com/meeting-rooms/delhi/) [Chennai](https://simplysetup.com/meeting-rooms/chennai/) [Hyderabad](https://simplysetup.com/meeting-rooms/hyderabad/) [Kolkata](https://simplysetup.com/meeting-rooms/kolkata/) [Ahmedabad](https://simplysetup.com/meeting-rooms/ahmedabad/)

[CabinsLockable private cabins for a day or a few hours.](https://simplysetup.com/cabins/)

[Mumbai](https://simplysetup.com/cabins/mumbai/) [Gurgaon](https://simplysetup.com/cabins/gurugram/) [Pune](https://simplysetup.com/cabins/pune/) [Bangalore](https://simplysetup.com/cabins/bangalore/) [Delhi](https://simplysetup.com/cabins/delhi/) [Chennai](https://simplysetup.com/cabins/chennai/) [Hyderabad](https://simplysetup.com/cabins/hyderabad/) [Kolkata](https://simplysetup.com/cabins/kolkata/) [Ahmedabad](https://simplysetup.com/cabins/ahmedabad/)

[Event SpacesTraining rooms and event venues for offsites and workshops.](https://simplysetup.com/event-spaces/)

[Mumbai](https://simplysetup.com/event-spaces/mumbai/) [Gurgaon](https://simplysetup.com/event-spaces/gurugram/) [Pune](https://simplysetup.com/event-spaces/pune/) [Bangalore](https://simplysetup.com/event-spaces/bangalore/) [Delhi](https://simplysetup.com/event-spaces/delhi/) [Chennai](https://simplysetup.com/event-spaces/chennai/) [Hyderabad](https://simplysetup.com/event-spaces/hyderabad/) [Kolkata](https://simplysetup.com/event-spaces/kolkata/) [Ahmedabad](https://simplysetup.com/event-spaces/ahmedabad/)

Not sure which fits? Get free advice.[Talk to an expert →](https://simplysetup.com/contact/)

More

MoreCompany & resources

Resources

[GuidesGST, VPOB & APOB, company registration — explained](https://simplysetup.com/guides/) [BlogWorkspace tips & compliance updates](https://simplysetup.com/blog) [Client storiesReal engagements, anonymised — what was needed, delivered and how long it took](https://simplysetup.com/case-studies/)

Company

[About UsWho we are & how we work](https://simplysetup.com/about) [List Your SpacePartner login — add your inventory](https://simplysetup.com/partner/) [ContactTalk to our team, any city](https://simplysetup.com/contact)

Tools

[Office space calculatorHeadcount in, chargeable sq ft and seat count out — room by room.](https://simplysetup.com/office-space-calculator/) [GST state codes & addresses by stateAll 36 states and UTs with GST codes and live virtual office counts.](https://simplysetup.com/virtual-office-by-state/) [SimplySetup facts & price sheetPrices, inclusions, process and company details on one dated page.](https://simplysetup.com/facts/) [Do I need GST registration?Six questions. The threshold for your state, the rule that applies, and the address proof you will need.](https://simplysetup.com/do-i-need-gst/) [GST number searchSearch any GSTIN: legal name, trade name, status, registration date, all places of business and jurisdiction, live from the GST portal.](https://simplysetup.com/gst-number-search/) [Office rent vs virtual office calculatorCity, team size and months in; rent, deposit, fit-out and running costs against a virtual office, with the saving and the break-even.](https://simplysetup.com/office-rent-vs-virtual-office-calculator/) [Company name availability checkIs your company or LLP name already taken? Checked against the MCA register the way the Registrar checks it.](https://simplysetup.com/company-name-check/) [Company name trendsWhich words are rising and fading in the names of new Indian companies, with a search for any word.](https://simplysetup.com/statistics/company-name-trends/)

Have a question?[Talk to an expert →](https://simplysetup.com/contact/)

[Log in](https://simplysetup.com/my-account/) [Talk to an expert](https://simplysetup.com/contact/)

[simplysetup](https://simplysetup.com/)[](https://simplysetup.com/contact/)

Virtual Office

By City

[Bangalore](https://simplysetup.com/virtual-office/bangalore/) [Delhi](https://simplysetup.com/virtual-office/delhi/) [Gurgaon](https://simplysetup.com/virtual-office/gurugram/) [Pune](https://simplysetup.com/virtual-office/pune/) [Mumbai](https://simplysetup.com/virtual-office/mumbai/) [Hyderabad](https://simplysetup.com/virtual-office/hyderabad/) [Chennai](https://simplysetup.com/virtual-office/chennai/) [Noida](https://simplysetup.com/virtual-office/noida/)

[View all cities →](https://simplysetup.com/virtual-office/)

By Use Case

[Tech Startups](https://simplysetup.com/usecase/virtual-office-for-tech-startups) [Consultants](https://simplysetup.com/usecase/virtual-office-for-consultants) [Freelancers](https://simplysetup.com/usecase/virtual-office-for-freelancers) [E-commerce](https://simplysetup.com/usecase/virtual-office-for-ecommerce) [View all use cases →](https://simplysetup.com/usecase)

By Purpose

[Company Registration](https://simplysetup.com/virtual-office-for-company-registration/) [GST Registration](https://simplysetup.com/virtual-office-for-gst-registration/) [Bank Account Opening](https://simplysetup.com/virtual-office-for-bank-account-formation/) [MSME Registration](https://simplysetup.com/virtual-office-for-msme-registration/) [LLP Registration](https://simplysetup.com/virtual-office-for-llp-registration/) [View all purposes →](https://simplysetup.com/purpose)

Services

[Company Registration](https://simplysetup.com/registration) [GST Registration](https://simplysetup.com/gst-registration) [ROC & MCA Compliance](https://simplysetup.com/compliance) [MSME / Udyam](https://simplysetup.com/compliance/msme)

Long Term Leasing

[Managed Space](https://simplysetup.com/managed-spaces/) [Coworking Space](https://simplysetup.com/coworking-space/) [Commercial Rentals](https://simplysetup.com/commercial-rentals/) [Office space calculator](https://simplysetup.com/office-space-calculator/)

Short Term Leasing

[Meeting Rooms](https://simplysetup.com/meeting-rooms/) [Cabins](https://simplysetup.com/cabins/) [Event Spaces](https://simplysetup.com/event-spaces/)

More

[About Us](https://simplysetup.com/about) [Contact](https://simplysetup.com/contact) [Guides](https://simplysetup.com/guides/) [Client stories](https://simplysetup.com/case-studies/) [Office space calculator Tool](https://simplysetup.com/office-space-calculator/) [GST state codes & addresses by state Tool](https://simplysetup.com/virtual-office-by-state/) [SimplySetup facts & price sheet Tool](https://simplysetup.com/facts/) [Do I need GST registration? Tool](https://simplysetup.com/do-i-need-gst/) [GST number search Tool](https://simplysetup.com/gst-number-search/) [Office rent vs virtual office calculator Tool](https://simplysetup.com/office-rent-vs-virtual-office-calculator/) [Company name availability check Tool](https://simplysetup.com/company-name-check/) [Company name trends Tool](https://simplysetup.com/statistics/company-name-trends/) [Blog](https://simplysetup.com/blog)

[Log in / Sign up](https://simplysetup.com/my-account/)

 

[Home](https://simplysetup.com/) / [Guides](https://simplysetup.com/guides/) / Company registration

Industry report · Company registration

Where India’s companies are registered: state by state and city by city, from the MCA register
==============================================================================================

How many companies and LLPs are registered in each Indian state and city, how many are active, and where the last twelve months of incorporations went, computed from the Ministry of Corporate Affairs company master. Dated, refreshed with each MCA release, with the method stated.

Updated **11 September 2026** **5 min** read Reviewed by **SimplySetup compliance team**

Talk to an incorporation expert → [See packages & pricing](#packages)

![Where India’s companies are registered: state by state and city by city, from the MCA register](https://simplysetup.com/wp-content/uploads/2026/09/where-indias-companies-are-registered-1024x538.png)

Key takeaways
-------------

*   The MCA register holds **3,409,729** companies and LLPs with a registered office in India; **71%** are active, the rest struck off, dissolved, dormant or in liquidation.
*   **Maharashtra** alone accounts for 755,653 registrations (22% of the register). The five states with the most new incorporations in the last twelve months took 57% of them.
*   **317,437** companies and LLPs were incorporated in the twelve months to June 2026. The state table shows each state’s share, and the city table where our virtual office cities sit.
*   A registered office is what puts a company in a state: it decides the Registrar of Companies, the state stamp duty on incorporation and where notices go. It does not decide where you pay GST — that is state-wise on its own.
*   The register counts **registered offices**, not economic activity: a company registered in Delhi may operate from Bengaluru. Read the numbers as “where founders chose to register”.
*   Figures refresh when the Ministry publishes a new master file; the date under each table is the newest incorporation in the data and is the date to cite.

On this page

1.  [Key figures](#key-figures)
2.  [Companies and LLPs by state](#companies-and-llps-by-state)
3.  [Where new companies went in the last twelve months](#where-new-companies-went-in-the-last-twelve-months)
4.  [Registered offices in the cities where SimplySetup lists addresses](#registered-offices-in-the-cities-where-simplysetup-lists-addresses)
5.  [What kind of companies they are](#what-kind-of-companies-they-are)
6.  [Incorporations by year](#incorporations-by-year)
7.  [What the registered office actually decides](#what-the-registered-office-actually-decides)
8.  [Using this when you choose a name or a state](#using-this-when-you-choose-a-name-or-a-state)
9.  [Method and caveats](#method-and-caveats)
10.  [What to do next](#what-to-do-next)

On this page

1.  [Key figures](#key-figures)
2.  [Companies and LLPs by state](#companies-and-llps-by-state)
3.  [Where new companies went in the last twelve months](#where-new-companies-went-in-the-last-twelve-months)
4.  [Registered offices in the cities where SimplySetup lists addresses](#registered-offices-in-the-cities-where-simplysetup-lists-addresses)
5.  [What kind of companies they are](#what-kind-of-companies-they-are)
6.  [Incorporations by year](#incorporations-by-year)
7.  [What the registered office actually decides](#what-the-registered-office-actually-decides)
8.  [Using this when you choose a name or a state](#using-this-when-you-choose-a-name-or-a-state)
9.  [Method and caveats](#method-and-caveats)
10.  [What to do next](#what-to-do-next)

**Need this done for you?** A compliant registered office with the document kit that clears SPICe+ and INC-22, plus the incorporation filing.

Get a quote →

India has one national company register, kept by the Ministry of Corporate Affairs, and every company and LLP on it belongs to exactly one state: the state of its registered office. That single fact decides which Registrar of Companies handles its filings, which state’s stamp duty applied when it was incorporated, and where a summons or a notice is served. This report reads the register state by state and city by city.

All figures are computed from the Ministry’s company master as imported by SimplySetup; the newest incorporation in the data is dated **2 June 2026**. Counts include every entity with a CIN or LLPIN, and the Active column removes those struck off, dissolved, dormant or under liquidation.

Key figures
-----------

*   **3,409,729** companies and LLPs on the register, of which **2,411,247** (71%) are active. 510,043 are LLPs.
*   **Maharashtra** has the most registered offices: 755,653, or 22% of the register.
*   **317,437** entities were incorporated in the twelve months to June 2026. The five busiest states for new incorporations: Maharashtra (66,179), Uttar Pradesh (35,199), Delhi (28,423), Karnataka (26,455), Gujarat (25,033) — together 57% of the year’s total.
*   This edition covers 21 states and union territories.

_Not yet in this edition (the Ministry’s file for these was unavailable at import): Himachal Pradesh, Sikkim, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura, Meghalaya, Chhattisgarh, Dadra & Nagar Haveli and Daman & Diu, Goa, Lakshadweep, Puducherry, Telangana, Ladakh. They are added as the files are released; totals and shares are for the states listed._

Companies and LLPs by state
---------------------------

Ranked by total registered offices. The last column is each state’s share of incorporations in the past twelve months — where founders are registering now, as opposed to where the stock of companies sits. Click a state for its virtual office explainer and GST facts.

| # | State / UT | Companies & LLPs | Active | Incorporated, last 12 months | Share of new |

| 1 | [Maharashtra](https://simplysetup.com/guides/virtual-office-in-maharashtra/) | 755,653 | 536,185 | 66,179 | 20.8% |
| 2 | [Delhi](https://simplysetup.com/guides/virtual-office-in-delhi/) | 507,637 | 321,545 | 28,423 | 9% |
| 3 | [West Bengal](https://simplysetup.com/guides/virtual-office-in-west-bengal/) | 291,627 | 186,134 | 15,634 | 4.9% |
| 4 | [Uttar Pradesh](https://simplysetup.com/guides/virtual-office-in-uttar-pradesh/) | 278,016 | 218,474 | 35,199 | 11.1% |
| 5 | [Karnataka](https://simplysetup.com/guides/virtual-office-in-karnataka/) | 258,322 | 187,386 | 26,455 | 8.3% |
| 6 | [Tamil Nadu](https://simplysetup.com/guides/virtual-office-in-tamil-nadu/) | 251,291 | 161,498 | 21,244 | 6.7% |
| 7 | [Gujarat](https://simplysetup.com/guides/virtual-office-in-gujarat/) | 222,915 | 166,544 | 25,033 | 7.9% |
| 8 | [Haryana](https://simplysetup.com/guides/virtual-office-in-haryana/) | 132,414 | 106,012 | 17,634 | 5.6% |
| 9 | [Kerala](https://simplysetup.com/guides/virtual-office-in-kerala/) | 127,432 | 97,696 | 15,696 | 4.9% |
| 10 | [Rajasthan](https://simplysetup.com/guides/virtual-office-in-rajasthan/) | 125,408 | 92,979 | 14,777 | 4.7% |
| 11 | [Madhya Pradesh](https://simplysetup.com/guides/virtual-office-in-madhya-pradesh/) | 86,643 | 64,238 | 10,059 | 3.2% |
| 12 | Bihar | 80,418 | 61,743 | 9,758 | 3.1% |
| 13 | [Andhra Pradesh](https://simplysetup.com/guides/virtual-office-in-andhra-pradesh/) | 65,662 | 47,766 | 8,132 | 2.6% |
| 14 | [Punjab](https://simplysetup.com/guides/virtual-office-in-punjab/) | 56,837 | 37,803 | 5,291 | 1.7% |
| 15 | [Odisha](https://simplysetup.com/guides/virtual-office-in-odisha/) | 51,514 | 37,686 | 5,132 | 1.6% |
| 16 | Jharkhand | 31,841 | 24,873 | 3,602 | 1.1% |
| 17 | Assam | 26,141 | 20,519 | 3,030 | 1% |
| 18 | Uttarakhand | 23,656 | 19,140 | 3,090 | 1% |
| 19 | [Chandigarh](https://simplysetup.com/guides/virtual-office-in-chandigarh/) | 20,617 | 11,249 | 924 | 0.3% |
| 20 | [Jammu & Kashmir](https://simplysetup.com/guides/virtual-office-in-jammu-kashmir/) | 14,742 | 11,032 | 2,050 | 0.6% |
| 21 | Andaman & Nicobar Islands | 943 | 745 | 95 | 0% |

Where new companies went in the last twelve months
--------------------------------------------------

The stock of companies is dominated by the old commercial capitals; the flow of new incorporations is more spread out. Maharashtra (66,179), Uttar Pradesh (35,199), Delhi (28,423), Karnataka (26,455), Gujarat (25,033) lead the year. A state that is high on new incorporations but lower on total stock is one where a first-time founder is in the majority — which is exactly where a registered-office kit and a clean name check save the most trouble.

**Registered office, not head office.** These counts are where companies chose to register, which is often the founder’s home state or the state with the simplest stamp-duty arithmetic, not where the business trades. A Delhi-registered company selling from Bengaluru appears under Delhi here and needs a Karnataka GSTIN there.

Registered offices in the cities where SimplySetup lists addresses
------------------------------------------------------------------

Matched on the city element of the registered office address, so these are lower bounds: an address written as a suburb, a district or an industrial estate is not counted against the city. Each city links to its live virtual office listings.

| City | Companies & LLPs | Active | Incorporated, last 12 months | Virtual office |

| Delhi | 350,151 | 259,626 | 28,031 | [Addresses in Delhi](https://simplysetup.com/virtual-office/delhi/) |
| Mumbai | 204,059 | 153,981 | 14,360 | [Addresses in Mumbai](https://simplysetup.com/virtual-office/mumbai/) |
| Bangalore | 176,776 | 139,628 | 20,443 | [Addresses in Bangalore](https://simplysetup.com/virtual-office/bangalore/) |
| Kolkata | 132,208 | 91,833 | 5,801 | [Addresses in Kolkata](https://simplysetup.com/virtual-office/kolkata/) |
| Pune | 105,130 | 84,970 | 10,538 | [Addresses in Pune](https://simplysetup.com/virtual-office/pune/) |
| Chennai | 73,021 | 44,890 | 1,669 | [Addresses in Chennai](https://simplysetup.com/virtual-office/chennai/) |
| Jaipur | 51,142 | 40,069 | 6,586 | [Addresses in Jaipur](https://simplysetup.com/virtual-office/jaipur/) |
| Ahmedabad | 43,861 | 30,252 | 833 | [Addresses in Ahmedabad](https://simplysetup.com/virtual-office/ahmedabad/) |
| Lucknow | 42,698 | 34,018 | 5,185 | [Addresses in Lucknow](https://simplysetup.com/virtual-office/lucknow/) |
| Noida | 42,618 | 37,580 | 7,743 | [Addresses in Noida](https://simplysetup.com/virtual-office/noida/) |
| Gurugram | 35,856 | 26,927 | 1,632 | [Addresses in Gurugram](https://simplysetup.com/virtual-office/gurugram/) |
| Ghaziabad | 26,893 | 22,846 | 4,236 | [Addresses in Ghaziabad](https://simplysetup.com/virtual-office/ghaziabad/) |
| Indore | 25,481 | 20,898 | 3,177 | [Addresses in Indore](https://simplysetup.com/virtual-office/indore/) |
| Kochi | 23,257 | 18,039 | 2,874 | [Addresses in Kochi](https://simplysetup.com/virtual-office/kochi/) |
| Bhubaneswar | 20,013 | 15,701 | 2,220 | [Addresses in Bhubaneswar](https://simplysetup.com/virtual-office/bhubaneswar/) |
| Surat | 17,377 | 12,576 | 853 | [Addresses in Surat](https://simplysetup.com/virtual-office/surat/) |
| Vadodara | 16,034 | 12,756 | 2,050 | [Addresses in Vadodara](https://simplysetup.com/virtual-office/vadodara/) |
| Coimbatore | 13,245 | 7,477 | 79 | [Addresses in Coimbatore](https://simplysetup.com/virtual-office/coimbatore/) |
| Chandigarh | 12,082 | 8,626 | 916 | [Addresses in Chandigarh](https://simplysetup.com/virtual-office/chandigarh/) |
| Rajkot | 11,427 | 9,610 | 1,768 | [Addresses in Rajkot](https://simplysetup.com/virtual-office/rajkot/) |

What kind of companies they are
-------------------------------

By class on the register:

*   **Private**: 2,661,710 (78.1%)
*   **LLP**: 510,043 (15%)
*   **Public**: 144,096 (4.2%)
*   **One Person Company**: 88,611 (2.6%)

The private limited company remains the default vehicle; one person companies are a small share, and LLPs are counted separately. Public companies are a rounding error by count but not by size.

By principal activity (top twelve, as classified on the register):

1.  Business Services — 835,755
2.  Trading — 497,807
3.  Community, personal and Social Services — 476,051
4.  Construction — 261,613
5.  Manufacturing (Metals and Chemicals, and products thereof) — 210,012
6.  Real Estate and Renting — 202,352
7.  Finance — 154,809
8.  Manufacturing (Machinery and Equipments) — 147,235
9.  Transport, storage and Communications — 138,382
10.  Agriculture and Allied Activities — 122,473
11.  Manufacturing (Food stuffs) — 100,904
12.  Manufacturing (Textiles) — 78,974

Incorporations by year
----------------------

Entities on the register today by year of incorporation. Earlier years are thinned by strike-offs, so the table understates how many companies were formed in a given year and overstates the recent tilt; it is still the best public picture of when India’s live companies were born.

| Year of incorporation | Companies & LLPs on the register |

| 2019 | 151,168 |
| 2020 | 165,467 |
| 2021 | 197,339 |
| 2022 | 190,937 |
| 2023 | 198,082 |
| 2024 | 217,987 |
| 2025 | 292,784 |
| 2026 (to June 2026) | 150,254 |

What the registered office actually decides
-------------------------------------------

Under Section 12 of the Companies Act 2013 a company must have a registered office capable of receiving communications within thirty days of incorporation, and must file any change in FORM INC-22 within thirty days. The office fixes three things: the **Registrar of Companies** that processes every filing, the **state stamp duty** on the memorandum, articles and the SPICe+ form, and the **place of service** for notices and summons. It does not fix where the company pays GST, which is registered state by state on its own, and it does not stop the company operating anywhere else.

That is why a registered office can be a virtual office: the law asks for premises that can receive post and a visit, with a rent or lease agreement, the owner’s no-objection certificate and a utility bill not older than two months (Companies (Incorporation) Rules 2014, Rule 25). The [registered office guide](/guides/registered-office-vs-corporate-office-vs-branch-office/) covers the difference from a corporate office and a branch.

Using this when you choose a name or a state
--------------------------------------------

Every entity in these counts holds a name, and the Registrar refuses a new name that is identical to or too nearly resembles any of them, including struck-off names for two years. Check yours against the same register with the [company name availability check](/company-name-check/) before paying the reservation fee. If you are choosing a state for the registered office, the [state table](/virtual-office-by-state/) shows GST codes and our address counts, and each state’s explainer shows the GST facts that follow from an address there.

Method and caveats
------------------

1.  **Source.** Ministry of Corporate Affairs company master, published on data.gov.in as one file per state and union territory, imported in full.
2.  **Counting.** One row per CIN or LLPIN. State is the register’s own state field. Active means status “Active”; every other status (strike off, under process of striking off, dormant, under liquidation, amalgamated, dissolved) is counted in the total but not as active.
3.  **Last twelve months.** Incorporation dates in the twelve months ending on the newest incorporation date in the data.
4.  **Cities.** Parsed from the registered office address (the element before the district), matched with aliases to the cities SimplySetup lists; undercounts where the address names a locality instead.
5.  **Refresh.** Recomputed after each import of a new Ministry release; the data date is printed with the tables.
6.  **Limits.** The register records where companies are registered, not where they operate or how large they are. Address fields are free text and occasionally blank.

Figures as of 2 June 2026.

What to do next
---------------

If you are about to incorporate, check the name first, then decide the registered office state with the stamp duty and the GST facts side by side rather than defaulting to your home city. If you already have a company and need a presence in one of the states above, that is a GST registration with a place of business there, not a change of registered office; the [second-state checklist](/guides/gst-registration-in-a-second-state/) walks through it. And if you want the registered office and the name application handled together, the [Company Registration package](/company-registration/) does both.

**Still have a question about your case?**

Tell us the state, what you sell and where the stock sits. A registration specialist replies with the exact document list and timeline — free.

Talk to an expert →

Packages that cover what this guide describes
---------------------------------------------

Same three packages in every city, billed annually. Prices below are the full amount you pay, with GST at 18% shown separately and the renewal price already worked out. There are no other charges.

### Business Address

Branding, mail and correspondence

Starting from**₹399**/ month

Annual (12 × ₹399)

₹4,788

GST @ 18%

₹862

You pay, year 1

₹5,650

Renewal (15% off) + GST

₹4,070 + ₹733

*   A real commercial address in your chosen city and locality
*   Use it on your website, invoices, letterhead and visiting cards
*   Mail and courier receipt, with notification

Does not include the rent agreement, NOC and utility-bill kit, or GST / MCA filing — those come with the GST and Company packages below.

[Choose Business Address](#ssx-lead)

Most chosen

### GST Registration

New GSTIN or an Additional Place of Business

Starting from**₹799**/ month

Annual (12 × ₹799)

₹9,588

GST @ 18%

₹1,726

You pay, year 1

₹11,314

Renewal (15% off) + GST

₹8,150 + ₹1,467

*   Everything in Business Address
*   Address under the right state GST jurisdiction, with notarised or registered rent agreement, NOC, utility bill and name-board signage
*   GST application prepared and filed by our team (new registration or APOB)
*   Show-cause notice replies and verification support until the GSTIN is issued

There is no government fee for GST registration.

[Choose GST Registration](#ssx-lead)

### Company Registration

Registered office for Pvt Ltd, LLP, OPC or Section 8

Starting from**₹899**/ month

Annual (12 × ₹899)

₹10,788

GST @ 18%

₹1,942

You pay, year 1

₹12,730

Renewal (15% off) + GST

₹9,170 + ₹1,651

*   Everything in GST Registration
*   Registered-office document set accepted by the MCA: agreement, NOC, utility bill and board-resolution format
*   Same address serves as your GST principal place of business
*   Incorporation filing available as a separate service, with government fees itemised

Incorporation service fees and MCA / stamp-duty charges are shown separately on the registration pages.

[Choose Company Registration](#ssx-lead)

Additional charges: none. GST registration carries no government fee. If you also take incorporation, MCA and stamp-duty charges are itemised separately on the [registration pages](https://simplysetup.com/registration/private-limited/). Every address is on premises owned by SimplySetup or by an exclusive partner — never a resold coworking desk.

Documentation and verification
------------------------------

### What you receive

With the GST Registration and Company Registration packages. The Business Address package covers address use and mail only.

*   **Rent / leave-and-licence agreement** in your entity's name, notarised — or registered where the state requires it
*   **No-Objection Certificate** from the premises owner
*   **Utility bill** for the premises, recent, matching the address on the agreement
*   **Name-board signage** at the premises, with a photo for the application
*   **Board-resolution format** for MCA registered-office use (Company package)

Documents are usually ready within 1–3 working days of KYC. Read the full guide to [VPOB and APOB for GST registration](https://simplysetup.com/guides/vpob-apob-gst-registration/).

### How it works

1.  **KYC & readiness**You share ID, entity details and the purpose; we confirm the address and jurisdiction match what you need.
2.  **Rent agreement signed**A rent / leave-and-licence agreement is executed between you and the space for the address.
3.  **Notarised or registered**The agreement is notarised, or registered where the state's Rent Control Act requires it, so it holds up in verification.
4.  **GST / MCA filing**We prepare and file the GST registration or MCA incorporation, attaching the agreement, NOC, utility bill and signage photo.
5.  **Approval**If the officer raises a query or show-cause notice we draft and file the reply; if a physical verification is scheduled we coordinate with the space.
6.  **Start operating**GSTIN or CIN in hand, the address is live for invoices, letterheads and correspondence.

### When it gets difficult

Most applications clear first time. When they don't, this is what we do — and what we don't.

*   **Show-cause notice (SCN)** — we read the officer's objection, draft the reply with the supporting documents and file it within the notice period. Included in the GST and Company packages.
*   **Physical verification** — we coordinate with the space so the signage, agreement and NOC are on site on the day. We cannot guarantee an officer's decision.
*   **Rejection** — we re-file with the corrected documents at no extra service fee.
*   **Out of scope** — we do not file GST returns, annual filings or accounting under these packages; those are separate services.

Questions people ask
--------------------

Where does the data come from?

From the Ministry of Corporate Affairs company master published on data.gov.in, one file per state and union territory, listing every company and LLP with its CIN or LLPIN, registered office, status, class and date of incorporation. SimplySetup imports the files and computes the counts on this page; nothing is estimated.

How current is it?

The Ministry publishes the master periodically. The newest date of incorporation in the imported data is printed under each table; "last twelve months" means the twelve months ending on that date.

Why does a state's count include struck-off companies?

Because they are still on the register with a CIN. The Active column excludes them. A struck-off company's name stays blocked for two years, so the total matters when you are choosing a name.

What decides which state a company is "in"?

Its registered office under Section 12 of the Companies Act 2013, which fixes the Registrar of Companies and the state whose stamp duty applies to the incorporation documents. A company can have offices anywhere else; those are not on the register.

How are the city figures computed?

From the city element of the registered office address in the master file, matched to the cities SimplySetup lists virtual offices in, with common aliases (Bengaluru and Bangalore, Gurugram and Gurgaon, Kochi and Cochin). Addresses that name a suburb or district rather than the city are not counted, so city figures understate.

Does registering in a big state cost more?

Stamp duty on the memorandum, articles and the SPICe+ form is set by each state and differs, sometimes by a few thousand rupees on a small authorised capital. Government filing fees are the same everywhere. A registered office in another state through a virtual office is legitimate if the document kit is complete.

Can I cite these figures?

Yes, with the data date printed on the page and a link back. Quote the state table for totals and the Active column for live companies; the city figures are a lower bound because of how addresses are written.

More guides
-----------

[Company registration**TAN: what a Tax Deduction Account Number is, who needs one, how to apply, and what happens if you deduct TDS without it**

A TAN is the 10-character number every person who deducts or collects tax at source must quote on challans, returns and certificates.…

](https://simplysetup.com/guides/tan-number/)[Company registration**Startup India registration: who qualifies for DPIIT recognition, how to apply, what it actually gets you, and what it does not**

DPIIT recognition is free, takes a few days, and is the gate to every Startup India benefit: self-certification under labour and environment…

](https://simplysetup.com/guides/startup-india-dpiit-recognition/)[Company registration**DIN: what a Director Identification Number is, how to get one (with incorporation or through DIR-3), the yearly KYC, and what deactivates it**

A DIN is the 8-digit number every director of an Indian company must hold before being appointed. This guide explains what it…

](https://simplysetup.com/guides/din-director-identification-number/)

How founders handled this in practice
-------------------------------------

Real engagements, anonymised by industry and city, with what was needed, what was delivered and how long it took.

[All client stories →](https://simplysetup.com/case-studies/)

[![The landlord said no. The company still got registered.](https://simplysetup.com/wp-content/uploads/2026/09/landlord-said-no-koramangala-company-registration-768x403.png)Company registrationBangaloreA first-time tech founder in Bengaluru**The landlord said no. The company still got registered.**

Company incorporated, GST registered and the bank account opened on a commercial virtual office in Koramangala, which unlocked the payment gateway, for about ₹1,000 a month…

City **Bengaluru, Koramangala**Blocked by **Landlord refused a NOC**](https://simplysetup.com/case-studies/landlord-said-no-koramangala-company-registration/)[![A two-year contract in another state](https://simplysetup.com/wp-content/uploads/2026/09/two-year-contract-in-another-state-noida-gst-768x403.png)Virtual officeNoidaAn engineering and construction firm from Mumbai that also leases heavy equipment**A two-year contract in another state**

UP GSTIN issued on a virtual office in Noida. The company invoiced the whole contract from that address and never took physical space in the state.

Home state **Maharashtra**Needed **GSTIN in Uttar Pradesh**](https://simplysetup.com/case-studies/two-year-contract-in-another-state-noida-gst/)

Virtual offices by city
-----------------------

Live listings with the agreement, NOC and utility-bill kit this guide describes.

*   [Bangalore 121](https://simplysetup.com/virtual-office/bangalore/)
*   [Pune 95](https://simplysetup.com/virtual-office/pune/)
*   [Mumbai 92](https://simplysetup.com/virtual-office/mumbai/)
*   [Gurugram 79](https://simplysetup.com/virtual-office/gurugram/)
*   [Hyderabad 71](https://simplysetup.com/virtual-office/hyderabad/)
*   [Delhi 65](https://simplysetup.com/virtual-office/delhi/)
*   [Noida 48](https://simplysetup.com/virtual-office/noida/)
*   [Ahmedabad 34](https://simplysetup.com/virtual-office/ahmedabad/)
*   [All cities →](https://simplysetup.com/virtual-office/)

This guide is general information about Indian GST and company law as understood on the date shown above. It is not legal or tax advice for your specific situation; rules, forms and portal behaviour change. Check the current text of the CGST Act and Rules or speak to a professional before acting. SimplySetup is a private company and is not affiliated with the GST Network or the Ministry of Corporate Affairs.

[simplysetup](https://simplysetup.com/)

Workspaces and business registration for India: virtual office addresses in 46 cities, coworking and managed offices, and the GST, company and compliance filings that go with them. Operated by Simplysetup Pvt Ltd, Bengaluru.

*   [sales@simplysetup.co](mailto:sales@simplysetup.co)
*   [+91 81498 49501](tel:+918149849501)
*   38, 1st Floor, Ashwini Layout, 2nd Main, Ejipura, Bengaluru, Karnataka 560047

Talk to an expert →

[]

[The verbatim page text stops here, 39922 of 53362 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 13440 characters.]
**Page date:** The page gives no publication or last-updated date. The only date is the footer copyright: "© 2026 Simplysetup Pvt Ltd. All rights reserved."

**CIN codes:** The page lists "CIN U82990PN2022PTC215688." It contains no comment explaining the state or type codes. The only nearby location text is: "Registered office: 38, 1st Floor, Ashwini Layout, 2nd Main, Ejipura, Bengaluru, Karnataka 560047."

From general CIN conventions (not stated on the page), "PN" is typically the Maharashtra (Pune) Registrar of Companies code, and "PTC" usually denotes a private limited company. The page's registered office is in Karnataka (Bengaluru), so the "PN" state code and the registered office location differ. The page doesn't explain this, and it may reflect a change of registered office or another factor.

**Data source:** The chat widget states: "your data goes only to SimplySetup." The page names no external data source.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 4 · 11:51:50</summary>

```text
Fetched https://protax.co.in/guide/new-roc-jurisdictions-2026-company-llp-mapping from a non-preapproved source (HTTP 200 OK, text/html, 126446 characters, truncated to the first 39918, then a model-extracted summary of the rest).
<fetched-web-content>
    New ROC Jurisdictions 2026: Company and LLP Mapping Changes | ProTax             [Skip to main content](#main-content) 

[![ProTax Consultancy](/__protax/logo.svg)![ProTax Consultancy](/__protax/logo-light.svg)](/ "ProTax")

[![ProTax Consultancy](/__protax/logo.svg)](/ "ProTax")

[Free Consultation ![Free](/assets/images/blink-star.svg?v=20261106)](/contact-us#quoteForm-4 "Get Free Expert Consultation") 

*   Business Registration
    
    Company RegistrationNGO RegistrationFundraisingBusiness ConversionBusiness Closure
    
    [Company Registration](/company-registration "Company Registration")
    
    *   [Private Limited Company ![Popular Service](/assets/images/blink-star.svg?v=20261106 "Popular Service")](/private-limited-company-registration "Private Limited Company") 
    *   [Limited Liability Partnership (LLP)](/llp-registration "Limited Liability Partnership (LLP)")
    *   [One Person Company (OPC)](/one-person-company-registration "One Person Company (OPC)")
    *   [Sole Proprietorship](/sole-proprietorship-registration "Sole Proprietorship")
    *   [Partnership Firm](/partnership-firm-registration "Partnership Firm")
    *   [Producer Company](/producer-company-registration "Producer Company")
    *   [Nidhi Company](/nidhi-company-registration "Nidhi Company (information guide)")
    *   [Indian Subsidiary](/indian-subsidiary-registration "Indian Subsidiary")
    *   [Public Limited Company](/public-limited-company-registration "Public Limited Company")
    *   [Startup India](/startup-india-registration "Startup India")
    *   [80-IAC Tax Exemption](/80-iac-tax-exemption "80-IAC Tax Exemption")
    
    [NGO Registration](/ngo-registration "NGO Registration")
    
    *   [Section 8 Company](/section-8-company-registration "Section 8 Company")
    *   [Trust Registration](/trust-registration "Trust Registration")
    *   [Society Registration](/society-registration "Society Registration")
    *   [FCRA Registration](/fcra-registration "Foreign Contribution (Regulation) Act || Registration, Prior Permission, Renewal, Annaual Return, Changes in Association, Surrender, Compliance")
    *   [12A and 80G Registration](/12a-and-80g-registration "12A and 80G Registration")
    *   [12AA Registration](/12aa-registration "12AA Registration")
    *   [CSR-1 Registration](/csr-registration "CSR-1 Registration")
    
    Fundraising
    
    *   [Startup Grants ![Startup Grants Index](/assets/images/blink-star.svg?v=20261106 "Startup Grants Index")](/grants "Startup Grants & Funding Schemes in India") 
    *   [Investment Pitch Deck](/investment-pitch-deck "Investment Pitch Deck")
    *   [Seed Funding](/seed-funding "Seed Funding")
    
    [Convert Your Business](/business-conversion-services "Convert Your Business")
    
    *   [Pvt to Public Ltd Company](/convert-private-limited-company-to-public-limited-company "Pvt to Public Ltd Company")
    *   [LLP to Pvt Ltd Company](/convert-llp-to-private-limited-company "LLP to Pvt Ltd Company")
    *   [OPC to Pvt Ltd Company](/convert-opc-to-private-limited-company "OPC to Pvt Ltd Company")
    *   [Proprietorship to Pvt Ltd Company](/convert-sole-proprietorship-to-private-limited-company "Proprietorship to Pvt Ltd Company")
    *   [Partnership to Pvt Ltd Company](/convert-partnership-firm-to-private-limited-company "Partnership to Pvt Ltd Company")
    *   [Pvt Ltd to OPC Company](/convert-private-limited-company-to-opc "Pvt Ltd to OPC Company")
    *   [Partnership to LLP Company](/convert-partnership-firm-to-llp "Partnership to LLP Company")
    *   [Public to Pvt Ltd Company](/convert-public-limited-company-to-private-limited-company "Public to Pvt Ltd Company")
    
    [Business Closure](/business-closure-services "Business Closure")
    
    *   [Closure of Pvt Ltd Company](/close-private-limited-company "Closure of Pvt Ltd Company")
    *   [Closure of LLP](/close-llp "Closure of LLP")
    *   [Closure of OPC](/close-opc "Closure of OPC")
    *   [Closure of Sole Proprietorship](/close-sole-proprietorship "Closure of Sole Proprietorship")
    *   [Closure of Partnership Firm](/close-partnership-firm "Closure of Partnership Firm")
    *   [Closure of Nidhi Company](/close-nidhi-company "Closure of Nidhi Company")
    *   [Closure of Section 8 Company](/close-section-8-company "Closure of Section 8 Company")
    *   [Closure of Public Limited Company](/close-public-limited-company "Closure of Public Limited Company")
    *   [Dissolution of Trust](/dissolve-trust "Dissolution of Trust")
    *   [Dissolution of Society](/dissolve-society "Dissolution of Society")
    
    [![Glass office tower with a stepped facade against a blue sky](/assets/images/header/spot-company-480.webp?v=20261106)Company registrationStart a Private Limited CompanyWe prepare and file your SPICe+ application with the MCA, covering name approval, DIN, PAN and TAN.See the process and fees](/private-limited-company-registration "Start a Private Limited Company: We prepare and file your SPICe+ application with the MCA, covering name approval, DIN, PAN and TAN.")
    
    Prefer to talk to a business advisor first?
    
    Request a call back
    
*   Tax & Compliance
    
    GST ServicesIncome TaxCorporate CompliancesEvent-Based ROCAccounting & FinanceLegal & Advisory
    
    [Goods & Services Tax (GST)](/gst-services "Goods & Services Tax (GST)")
    
    *   [GST Registration](/gst-registration "GST Registration")
    *   [GST Return Filing](/gst-return-filing "GST Return Filing")
    *   [GST Annual Return Filing (GSTR-9)](/gstr9-return-filing "GST Annual Return Filing (GSTR-9)")
    *   [GST Reconciliation](/gst-reconciliation-services "GST Reconciliation")
    *   [GST E-Invoicing Software](/gst-e-invoicing "GST E-Invoicing Software")
    *   [GST LUT Form](/gst-lut-form "GST LUT Form")
    *   [GST Notice](/gst-notice-reply "GST Notice (information guide)")
    *   [GST Registration for Foreigners](/gst-registration-for-foreigners "GST Registration for Foreigners")
    *   [GST Invoicing & Filing Software](/gst-invoicing-software "GST Invoicing & Filing Software")
    *   [GST Amendment](/gst-amendment "GST Amendment")
    *   [GST Cancellation](/gst-cancellation "GST Cancellation")
    *   [GSTR-10](/gstr-10-final-return "GSTR-10")
    *   [GST Software for Accountants](/gst-software-accountants "GST Software for Accountants")
    
    [Income Tax](/income-tax-filing "Income Tax")
    
    *   [Income Tax E-Filing](/income-tax-return-filing "Income Tax E-Filing")
    *   [Business Tax Filing](/business-tax-filing "Business Tax Filing")
    *   [ITR-1 Return Filing](/itr-1-return-filing "ITR-1 Return Filing")
    *   [ITR-2 Return Filing](/itr-2-return-filing "ITR-2 Return Filing")
    *   [ITR-3 Return Filing](/itr-3-return-filing "ITR-3 Return Filing")
    *   [ITR-4 Return Filing](/itr-4-return-filing "ITR-4 Return Filing")
    *   [ITR-5 Return Filing](/itr-5-return-filing "ITR-5 Return Filing")
    *   [ITR-6 Return Filing](/itr-6-return-filing "ITR-6 Return Filing")
    *   [ITR-7 Return Filing](/itr-7-return-filing "ITR-7 Return Filing")
    *   [15CA - 15CB Filing](/15ca-15cb-filing "15CA - 15CB Filing (information guide)")
    *   [TAN Registration](/tan-registration "TAN Registration")
    *   [TDS Return Filing](/tds-return-filing "TDS Return Filing")
    *   [Income Tax Notice](/income-tax-notice "Income Tax Notice (information guide)")
    
    [Corporate Compliances](/corporate-compliance-services "Corporate Compliances")
    
    *   [Private Limited Compliance ![Popular Service](/assets/images/blink-star.svg?v=20261106 "Popular Service")](/private-limited-company-compliance "Private Limited Compliance") 
    *   [LLP Annual Compliance](/llp-compliance "LLP Annual Compliance")
    *   [OPC Annual Compliance](/one-person-company-compliance "OPC Annual Compliance")
    *   [Nidhi Company Compliance](/nidhi-company-compliance "Nidhi Company Compliance")
    *   [Section 8 Compliance](/section-8-company-compliance "Section 8 Compliance")
    *   [DIR-3 KYC Filing](/dir-3-kyc-filing "DIR-3 KYC Filing")
    *   [Share Transfer Filing](/share-transfer "Share Transfer Filing")
    *   [ADT-1 Filing](/adt-1-filing "ADT-1 Filing")
    *   [DPT-3 Filing](/dpt-3-filing "DPT-3 Filing")
    *   [ROC Annual Filing](/roc-annual-filing "ROC Annual Filing")
    *   [XBRL Filing Services](/xbrl-filing "XBRL Filing Services")
    *   [Compliance Health Check](/compliance-health-check "Compliance Health Check")
    *   [INC-20A Filing](/inc-20a-filing "INC-20A Filing")
    *   [Partnership Firm Compliance](/partnership-firm-compliance "Partnership Firm Compliance")
    *   [Society Annual Compliance](/society-annual-compliance "Society Annual Compliance")
    *   [Trust Annual Compliance](/trust-annual-compliance "Trust Annual Compliance")
    
    [Event-Based ROC Filings](/event-based-roc-compliance-services "Event-Based ROC Filings")
    
    *   [Add Partner in LLP](/llp-partner-addition "Add Partner in LLP")
    *   [Remove Partner from LLP](/llp-partner-removal "Remove Partner from LLP")
    *   [Change LLP Agreement](/llp-agreement-change "Change LLP Agreement")
    *   [Add Director](/appointment-of-director "Add Director")
    *   [Remove Director](/removal-of-director "Remove Director")
    *   [Increase Share Capital](/increase-authorized-share-capital "Increase Share Capital")
    *   [Change Office Address](/change-registered-office-company-address "Change Office Address")
    *   [Change Company Name](/change-company-name "Change Company Name")
    *   [Change Business Activity](/changing-objectives-of-business "Change Business Activity")
    *   [Issue New Shares](/issue-of-shares "Issue New Shares")
    *   [Change Auditor](/change-of-auditor "Change Auditor")
    *   [Update Director KYC](/director-kyc-update "Update Director KYC")
    *   [Create Company Charge](/charge-creation-filing "Create Company Charge")
    *   [Close Company Charge](/charge-satisfaction-filing "Close Company Charge")
    *   [Change Management Details](/management-change-filing "Change Management Details")
    *   [Change Director Address](/director-address-change "Change Director Address")
    
    [Accounting & Finance](/accounting-and-finance-services "Accounting & Finance")
    
    *   [Accounting Services](/accounting-services "Accounting Services")
    *   [Bookkeeping Services ![Popular Service](/assets/images/blink-star.svg?v=20261106 "Popular Service")](/bookkeeping-services "Bookkeeping Services") 
    *   [Monthly Bookkeeping](/monthly-bookkeeping-services "Monthly Bookkeeping")
    *   [Zoho Books Accounting](/zoho-books-accounting-services "Zoho Books Accounting")
    *   [E-commerce Accounting](/e-commerce-accounting-services "E-commerce Accounting")
    *   [Marketplace Reconciliation](/marketplace-reconciliation-services "Marketplace Reconciliation")
    *   [MIS & Monthly Financial Reporting](/mis-reporting-services "MIS & Monthly Financial Reporting")
    *   [Virtual CFO Support](/virtual-cfo-services "Virtual CFO Support")
    *   [Tax Audit](/tax-audit-services "Tax Audit (information guide)")
    *   [Financial Audit](/financial-audit-services "Financial Audit (information guide)")
    *   [Business Due Diligence](/business-due-diligence "Business Due Diligence")
    *   [HR & Payroll Management](/hr-payroll-management-services "HR & Payroll Management")
    *   [Accounts Payable Support](/accounts-payable-services "Accounts Payable Support")
    
    [Legal & Advisory Guides](/legal-and-advisory-services "Legal & Advisory Guides")
    
    *   [Corporate Legal Matters](/corporate-legal-services "Corporate Legal Matters (information guide)")
    *   [Startup Legal Essentials](/startup-legal-services "Startup Legal Essentials (information guide)")
    *   [Business Advisory](/business-advisory-services "Business Advisory (information guide)")
    *   [Legal Notice](/legal-notice-drafting "Legal Notice (information guide)")
    *   [Business Contracts](/contract-drafting-services "Business Contracts (information guide)")
    *   [Power of Attorney](/power-of-attorney-drafting "Power of Attorney (information guide)")
    *   [Shareholder Agreements](/shareholder-agreement-drafting "Shareholder Agreements (information guide)")
    *   [Compliance Advisory](/compliance-advisory-services "Compliance Advisory (information guide)")
    
    [![Fanned stack of document sheets in teal light](/assets/images/header/spot-gst-480.webp?v=20261106)GSTGST registration assistanceDocument checks, the REG-01 application on the GST portal and help with any REG-03 clarification notice.See documents and steps](/gst-registration "GST registration assistance: Document checks, the REG-01 application on the GST portal and help with any REG-03 clarification notice.")
    
    Need help with tax or [compliance](/compliance-services)?
    
    Request a call back
    
*   Trademark & IP
    
    TrademarkCopyrightPatentInfringementDesign & Logo
    
    [Trademark & IP](/intellectual-property-services "Intellectual Property Rights, Trademark Registration, Copyright, Patent Filing in India")
    
    *   [Trademark Registration](/trademark-registration "Trademark Registration")
    *   [Trademark Objection](/trademark-objection "Trademark Objection (information guide)")
    *   [Trademark Certificate](/trademark-certificate "Trademark Certificate")
    *   [Trademark Opposition](/trademark-opposition "Trademark Opposition (information guide)")
    *   [Trademark Hearing](/trademark-hearing "Trademark Hearing (information guide)")
    *   [Trademark Rectification](/trademark-rectification "Trademark Rectification (information guide)")
    *   [Trademark Renewal](/trademark-renewal "Trademark Renewal")
    *   [Trademark Transfer](/trademark-transfer "Trademark Transfer")
    *   [Expedited TM Registration](/expedited-trademark-registration "Expedited TM Registration")
    *   [USA Trademark Registration](/usa-trademark-registration "USA Trademark Registration (information guide)")
    *   [International Trademark](/international-trademark-registration "International Trademark")
    
    Copyright Services
    
    *   [Copyright Registration](/copyright-registration "Copyright Registration")
    *   [Copyright Objection](/copyright-objection "Copyright Objection (information guide)")
    
    Patent Services
    
    *   [Patent Registration](/patent-registration "Patent Registration (information guide)")
    
    Infringement & Protection
    
    *   [Trademark Infringement Notice](/trademark-infringement-notice "Trademark Infringement Notice (information guide)")
    
    Design & Logo
    
    *   [Logo Designing](/logo-designing "Logo Designing")
    *   [Design Registration](/design-registration "Design Registration")
    *   [Design Objection](/design-objection "Design Objection (information guide)")
    
    [![Abstract blue and white sculpted form](/assets/images/header/spot-trademark-480.webp?v=20261106)Brand protectionTrademark registration assistanceClass selection, a search of existing marks and filing of Form TM-A with the Trade Marks Registry.See how filing works](/trademark-registration "Trademark registration assistance: Class selection, a search of existing marks and filing of Form TM-A with the Trade Marks Registry.")
    
    Protect your brand today!
    
    Request a call back
    
*   Licenses
    
    Business & MunicipalFood, Health & ProductImport, Export & TradeLabour & OperationsEnvironmental
    
    Business & Municipal Licenses
    
    *   [Trade License Registration](/trade-license-registration "Trade License Registration")
    *   [Shop & Establishment License](/shop-and-establishment-act-registration "Shop & Establishment License")
    *   [MSME Registration](/msme-registration "MSME (Micro, Small & Medium Enterprises) Registration in India")
    *   [Liquor License Registration](/liquor-license "Liquor License Registration")
    *   [Factory License Registration](/factory-license-registration "Factory License Registration")
    *   [Fire Safety License](/fire-safety-license "Fire Safety License")
    *   [Professional Tax Registration](/professional-tax-registration "Professional Tax Registration")
    *   [Labour Welfare Registration](/labour-welfare-fund-registration "Labour Welfare Registration")
    *   [Legal Metrology Registration](/legal-metrology-registration "Weights & Mesures License Registration in India")
    *   [Cold Storage License](/cold-storage-license "Cold Storage License")
    *   [RERA Agent Registration](/rera-agent-registration "RERA (Real Estate Regulatory Authority) Registration in India")
    *   [Udyam Registration](/udyam-registration "Udyam Registration")
    *   [RNI Registration (PRGI)](/rni-registration "RNI Registration (PRGI)")
    *   [ISSN Registration](/issn-registration "ISSN Registration")
    *   [ISBN Registration](/isbn-registration "ISBN Registration")
    *   [ZED Certification](/zed-certification "ZED Certification")
    
    Food, Health & Product Licenses
    
    *   [FSSAI Registration ![Popular Service](/assets/images/blink-star.svg?v=20261106 "Popular Service")](/fssai-registration "FSSAI (Food Safety and Standards Authority of India) License Registration in India") 
    *   [FSSAI License](/fssai-license "FSSAI License")
    *   [Drug & Cosmetic License](/drug-cosmetic-license-india "Drug & Cosmetic License")
    *   [AYUSH License Registration](/ayush-license-registration "AYUSH (Ministry of Ayurveda, Yoga & Naturopathy, Unani, Siddha and Homoeopathy) License Registration in India")
    *   [Halal Certification](/halal-certification "Halal Certification")
    *   [BIS ISI Registration](/bis-isi-certification "BIS (Bureau of Indian Standards) Certification in India")
    *   [Hallmark Registration](/hallmark-registration "Hallmark Registration")
    *   [Barcode Registration](/barcode-registration "Barcode (GS1 Standard) Registration in India")
    *   [Medical Device Registration](/medical-device-registration "Medical Device Registration")
    *   [Cosmetic Manufacturing License](/cosmetic-manufacturing-license "Cosmetic Manufacturing License")
    *   [Nutraceutical License](/nutraceutical-license "Nutraceutical License")
    *   [Food Import Clearance (FSSAI)](/food-import-clearance-services "Food Import Clearance (FSSAI)")
    *   [CE Certification](/ce-certification "CE Certification")
    *   [GMP Certification](/gmp-certification "GMP Certification")
    
    Import, Export & Trade Registrations
    
    *   [IEC Registration ![Popular Service](/assets/images/blink-star.svg?v=20261106 "Popular Service")](/iec-registration "Import Export Code (IEC) Registration in India") 
    *   [ICEGATE Registration](/icegate-registration "ICEGATE (Indian Customs EDI Gateway) Registration in India")
    *   [RCMC Registration](/rcmc-registration "RCMC (Registration Cum Membership Certificate) Registration in India")
    *   [FIEO Registration](/fieo-registration "FIEO (Federation of Indian Export Organisations) Membership in India")
    *   [APEDA Registration](/apeda-registration "APEDA (Agricultural and Processed Food Products Export Development Authority) Registration in India")
    *   [Spice Board Registration](/spice-board-registration "Spice Board Registration")
    *   [Customs Clearance](/customs-clearance-services "Customs Clearance (information guide)")
    *   [DGFT Digital Signature (DSC)](/dgft-digital-signature-certificate "DGFT (Direcorate General of Foreign Trade) Digital Signature Certificate (DSC) Registration in India")
    *   [LEI Code Registration](/lei-code-registration "LEI (Legal Entity Identifier) Registration in India")
    *   [Certificate of Incumbency](/certificate-of-incumbency "Certificate of Incumbency")
    *   [Merchant Exporter Registration](/merchant-exporter-registration "Merchant Exporter Registration")
    *   [AD Code Registration](/ad-code-registration "AD Code (Authorized Dealer Code) Registration in India")
    *   [SAFTA Certificate of Origin](/safta-certificate-of-origin "SAFTA Certificate of Origin")
    *   [TEXPROCIL Registration](/texprocil-registration "TEXPROCIL Registration")
    
    Labour, Workforce & Operations
    
    *   [PF Registration](/pf-registration "Employee Provident Fund (EPF) Registration in India")
    *   [ESI Registration](/esi-registration "Employee State Insurance (ESI) Registration in India")
    *   [CLRA Labour License](/clra-labour-license "CLRA (Contract Labour Regulation and Abolition) Registration in India")
    *   [PSARA License](/psara-license "PSARA (Private Security Agencies Regulation Act) License Registration in India")
    *   [Contractor License](/contractor-license "Contractor License")
    *   [Digital Signature Certificate](/digital-signature-certificate "DSC (Digital Signature Certificate) Registration in India")
    *   [NGO DARPAN Registration](/darpan-registration "DARPAN (NGO-PS) Portal Registration in India")
    *   [Factory Plan Approval](/factory-plan-approval "Factory Plan Approval")
    *   [Electrical Contractor License](/electrical-contractor-license "Electrical Contractor License")
    *   [Lift Installation License](/lift-installation-license "Lift Installation License")
    *   [Employment Exchange Registration](/employment-exchange-registration "Employment Exchange Registration")
    *   [ISO Registration ![Popular Service](/assets/images/blink-star.svg?v=20261106 "Popular Service")](/iso-certification "ISO (International Organization for Standardization) Certification in India") 
    
    Environmental & Pollution Control
    
    *   [Consent to Establish (CTE)](/consent-to-establish "Consent to Establish (CTE)")
    *   [EPR Registration](/epr-registration "EPR Registration")
    *   [Plastic Waste Authorization](/plastic-waste-authorization "Plastic Waste Authorization")
    *   [EPR Authorization for E-Waste](/epr-authorization-e-waste "EPR Authorization for E-Waste")
    *   [Environmental Impact Assessment](/environmental-impact-assessment "Environmental Impact Assessment (information guide)")
    *   [Environmental Audit](/environmental-audit-services "Environmental Audit (information guide)")
    
    [![Check mark tile on a blue background](/assets/images/header/spot-licenses-480.webp?v=20261106)LicensesWhich licenses does your business need?Registrations listed by business activity, from shop and trade licenses to IEC and labour registrations, with what each requires.Browse all licenses](/licenses-and-registrations "Which licenses does your business need?: Registrations listed by business activity, from shop and trade licenses to IEC and labour registrations, with what each requires.")
    
    Need help choosing the right [license](/licenses-and-registrations)?
    
    Request a call back
    
*   Others
    
    Websites & Software ![New](/assets/images/blink-star.svg?v=20261106) Automation & AI ![New](/assets/images/blink-star.svg?v=20261106) Data Privacy & SecurityInternational BusinessRegulatory Licensing
    
    Website, Software & ERP Development
    
    *   [Website Development Services](/website-development-services "Website Development Services")
    *   [Business Website Development](/business-website-development "Business Website Development")
    *   [Landing Page Development](/landing-page-development "Landing Page Development")
    *   [Custom Software Development](/custom-software-development "Custom Software Development")
    *   [Business Software Development](/business-software-development "Business Software Development")
    *   [ERP Implementation Services](/erp-implementation-services "ERP Implementation Services")
    *   [Zoho ERP Implementation](/zoho-erp-implementation "Zoho ERP Implementation")
    
    Business Process Automation & AI Integration
    
    *   [Business Process Automation](/business-process-automation "Business Process Automation")
    *   [Workflow Automation](/workflow-automation "Workflow Automation")
    *   [CRM Automation](/crm-automation "CRM Automation")
    *   [Sales Process Automation](/sales-process-automation "Sales Process Automation")
    *   [Lead Management Automation](/lead-management-automation "Lead Management Automation")
    *   [AI Integration Services](/ai-integration-services "AI Integration Services")
    *   [AI Business Automation](/ai-business-automation "AI Business Automation")
    *   [AI Workflow Automation](/ai-workflow-automation "AI Workflow Automation")
    
    Data Privacy & Security Compliance
    
    *   [GDPR Compliance](/gdpr-compliance-services "GDPR Compliance")
    *   [SOC 2 Compliance](/soc-2-compliance-services "SOC 2 Compliance")
    *   [HIPAA Compliance](/hipaa-compliance-services "HIPAA Compliance")
    *   [PCI DSS Compliance](/pci-dss-compliance-services "PCI DSS Compliance")
    *   [DPDP Compliance](/dpdp-compliance-services "DPDP Compliance")
    
    [International Company Registration](/international-company-registration "International Company Registration")
    
    *   [UAE/Dubai Company Registration](/dubai-company-registration "UAE/Dubai Company Registration")
    *   [USA Company Registration](/usa-company-registration "USA Company Registration")
    *   [UK Company Registration](/uk-company-registration "UK Company Registration")
    *   [Netherlands Company Registration](/netherlands-company-registration "Netherlands Company Registration")
    *   [Singapore Company Registration](/singapore-company-registration "Singapore Company Registration")
    *   [Hong Kong Company Registration](/hong-kong-company-registration "Hong Kong Company Registration")
    *   [Canada Company Registration](/canada-company-registration "Canada Company Registration")
    *   [Australia Company Registration](/australia-company-registration "Australia Company Registration")
    *   [New Zealand Company Registration](/new-zealand-company-registration "New Zealand Company Registration")
    
    Regulatory Registration Assistance
    
    *   [NBFC Registration](/nbfc-registration "NBFC Registration")
    *   [NBFC Annual Compliance](/nbfc-annual-compliance "NBFC Annual Compliance")
    *   [Insurance Broker License](/insurance-broker-license "Insurance Broker License")
    *   [Insurance Surveyors and Loss Assessors Registration](/insurance-surveyors-registration "Insurance Surveyors and Loss Assessors Registration")
    *   [Insurance Marketing Firm Registration](/insurance-marketing-firm-registration "Insurance Marketing Firm Registration")
    
    [![Source code open in an editor on a laptop](/assets/images/header/spot-tech-480.webp?v=20261106)TechnologyWebsites and software for your businessBusiness websites, landing pages, ERP and custom software, scoped, built and supported by our development team.View development services](/website-development-services "Websites and software for your business: Business websites, landing pages, ERP and custom software, scoped, built and supported by our development team.")
    
    Not sure which service fits your business? Talk it through.
    
    Request a call back
    
*   Tools
    
    Tax & GSTBusiness SetupInvestment Documents Finders ![New](/assets/images/blink-star.svg?v=20261106) 
    
    Tax & GST Calculators
    
    *   [GST Calculator](/tools/gst-calculator "GST Calculator")
    *   [Income Tax Calculator](/tools/income-tax-calculator "Income Tax Calculator")
    *   [TDS Rate Calculator](/tools/tds-calculator "TDS Rate Calculator")
    *   [Advance Tax Calculator](/tools/advance-tax-calculator "Advance Tax Calculator")
    *   [GST Late Fee Calculator](/tools/gst-late-fee-calculator "GST Late Fee Calculator")
    *   [Depreciation Calculator](/tools/depreciation-calculator "Depreciation Calculator")
    
    Business Setup Calculators
    
    *   [MCA Fee Calculator](/tools/mca-fee-calculator "MCA Fee Calculator")
    *   [Company Incorporation Cost Calculator](/tools/company-incorporation-cost-calculator "Company Incorporation Cost Calculator")
    *   [LLP Cost Calculator](/tools/llp-cost-calculator "LLP Cost Calculator")
    *   [Stamp Duty Calculator](/tools/stamp-duty-calculator "Stamp Duty Calculator")
    *   [Business Setup Calculator](/tools/business-setup-calculator "Business Setup Calculator")
    *   [ROC Fee Calculator](/tools/roc-fee-calculator "ROC Fee Calculator")
    
    Investment & Financial Calculators
    
    *   [SIP Calculator](/tools/sip-calculator "SIP Calculator")
    *   [Step-Up SIP Calculator](/tools/step-up-sip-calculator "Step-Up SIP Calculator")
    *   [Lumpsum Investment Calculator](/tools/lumpsum-calculator "Lumpsum Investment Calculator")
    *   [Mutual Fund Calculator](/tools/mutual-fund-calculator "Mutual Fund Calculator")
    *   [Compound Interest Calculator](/tools/compound-interest-calculator "Compound Interest Calculator")
    *   [CAGR Calculator](/tools/cagr-calculator "CAGR Calculator")
    *   [SWP Calculator](/tools/swp-calculator "SWP Calculator")
    *   [EMI Calculator](/tools/emi-calculator "EMI Calculator")
    *   [Home Loan EMI Calculator](/tools/home-loan-emi-calculator "Home Loan EMI Calculator")
    *   [Personal Loan EMI Calculator](/tools/personal-loan-emi-calculator "Personal Loan EMI Calculator")
    *   [Car Loan EMI Calculator](/tools/car-loan-emi-calculator "Car Loan EMI Calculator")
    *   [Bike Loan EMI Calculator](/tools/bike-loan-emi-calculator "Bike Loan EMI Calculator")
    *   [Mortgage Loan Calculator](/tools/mortgage-loan-calculator "Mortgage Loan Calculator")
    *   [Gold Loan EMI Calculator](/tools/gold-loan-emi-calculator "Gold Loan EMI Calculator")
    *   [Loan Eligibility Calculator](/tools/loan-eligibility-calculator "Loan Eligibility Calculator")
    *   [SBI Home Loan Eligibility Calculator](/tools/sbi-home-loan-eligibility-calculator "SBI Home Loan Eligibility Calculator")
    *   [HDFC Home Loan EMI Calculator](/tools/hdfc-home-loan-emi-calculator "HDFC Home Loan EMI Calculator")
    *   [BOI Home Loan EMI Calculator](/tools/boi-home-loan-emi-calculator "BOI Home Loan EMI Calculator")
    *   [FD Calculator](/tools/fd-calculator "FD Calculator")
    *   [RD Calculator](/tools/rd-calculator "RD Calculator")
    *   [PPF Calculator](/tools/ppf-calculator "PPF Calculator")
    *   [NPS Calculator](/tools/nps-calculator "NPS Calculator")
    *   [NSC Calculator](/tools/nsc-calculator "NSC Calculator")
    *   [Post Office MIS Calculator](/tools/post-office-mis-calculator "Post Office MIS Calculator")
    *   [KVP Calculator](/tools/kvp-calculator "KVP Calculator")
    *   [Stock Return Calculator](/tools/stock-return-calculator "Stock Return Calculator")
    *   [Stock Average Calculator](/tools/stock-average-calculator "Stock Average Calculator")
    *   [Stock Dividend Calculator](/tools/stock-dividend-calculator "Stock Dividend Calculator")
    *   [Stock Split Calculator](/tools/stock-split-calculator "Stock Split Calculator")
    *   [Stock Bonus Calculator](/tools/stock-bonus-calculator "Stock Bonus Calculator")
    *   [Stock Capital Gain Calculator](/tools/stock-capital-gain-calculator "Stock Capital Gain Calculator")
    *   [Margin Trading Calculator](/tools/margin-calculator "Margin Trading Calculator")
    *   [Inflation Calculator](/tools/inflation-calculator "Inflation Calculator")
    *   [Retirement Planning Calculator](/tools/retirement-planning-calculator "Retirement Planning Calculator")
    *   [Goal Planning Calculator](/tools/goal-planning-calculator "Goal Planning Calculator")
    *   [Savings Goal Calculator](/tools/savings-goal-calculator "Savings Goal Calculator")
    *   [Simple Interest Calculator](/tools/simple-interest-calculator "Simple Interest Calculator")
    
    Document Generators
    
    *   [Invoice Generator](/tools/invoice-generator "Invoice Generator")
    *   [GST Invoice Generator](/tools/gst-invoice-generator "GST Invoice Generator")
    *   [Rent Receipt Generator](/tools/rent-receipt-generator "Rent Receipt Generator")
    *   [Salary Slip Generator](/tools/salary-slip-generator "Salary Slip Generator")
    *   [Delivery Challan Generator](/tools/delivery-challan-generator "Delivery Challan Generator")
    *   [Offer Letter Generator](/tools/offer-letter-generator "Offer Letter Generator")
    *   [Appointment Letter Generator](/tools/appointment-letter-generator "Appointment Letter Generator")
    *   [Experience Letter Generator](/tools/experience-letter-generator "Experience Letter Generator")
    *   [Relieving Letter Generator](/tools/relieving-letter-generator "Relieving Letter Generator")
    *   [Resignation Letter Generator](/tools/resignation-letter-generator "Resignation Letter Generator")
    *   [Employment Agreement Generator](/tools/employment-agreement-generator "Employment Agreement Generator")
    *   [Rental Agreement Generator](/tools/rental-agreement-generator "Rental Agreement Generator")
    *   [Commercial Rental Agreement](/tools/commercial-rental-agreement-generator "Commercial Rental Agreement")
    *   [NDA Generator](/tools/nda-generator "NDA Generator")
    *   [Partnership Deed Generator](/tools/partnership-deed-generator "Partnership Deed Generator")
    *   [MoU Generator](/tools/mou-generator "MoU Generator")
    *   [Consultancy Agreement Generator](/tools/consultancy-agreement-generator "Consultancy Agreement Generator")
    *   [Vendor Agreement Generator](/tools/vendor-agreement-generator "Vendor Agreement Generator")
    *   [Affidavit Generator](/tools/affidavit-generator "Affidavit Generator")
    *   [NOC Generator](/tools/noc-generator "NOC Generator")
    *   [Power of Attorney Generator](/tools/power-of-attorney-generator "Power of Attorney Generator")
    *   [Bonafide Certificate Generator](/tools/bonafide-certificate-generator "Bonafide Certificate Generator")
    *   [Income Certificate Generator](/tools/income-certificate-generator "Income Certificate Generator")
    *   [GST Consent Letter Generator](/tools/gst-consent-letter-generator "GST Consent Letter Generator")
    *   [GST Authorization Letter](/tools/gst-authorization-letter-generator "GST Authorization Letter")
    *   [Money Recovery Legal Notice](/tools/legal-notice-money-recovery-generator "Money Recovery Legal Notice")
    *   [Cheque Bounce Legal Notice](/tools/legal-notice-cheque-bounce-generator "Cheque Bounce Legal Notice")
    *   [Consumer Protection Legal Notice](/tools/legal-notice-consumer-protection-generator "Consumer Protection Legal Notice")
    *   [AGM Notice Generator](/tools/agm-notice-generator "AGM Notice Generator")
    *   [Legal Heir Certificate Generator](/tools/legal-heir-certificate-generator "Legal Heir Certificate Generator")
    
    Finders & Lookups
    
    *   [NIC Code Finder](/nic-codes "NIC Code Finder - search NIC-2025 and NIC-2008 business activity codes")
    *   [HSN Code Finder](/hsn-codes "HSN Code Finder - search HSN codes with GST rates chapter-wise")
    *   [SAC Code Finder](/sac-codes "SAC Code Finder - search SAC codes with GST rates section-wise")
    *   [Trademark Class Finder](/trademark-classes "Trademark Class Finder - find your Nice Classification class across all 45 classes")
    
    [![Calculator keypad and a white pen on a desk](/assets/images/header/spot-tools-480.webp?v=20261106)Free toolGST calculatorAdd GST to a price or take it out of one, with the CGST, SGST and IGST split shown.Open the calculator](/tools/gst-calculator "GST calculator: Add GST to a price or take it out of one, with the CGST, SGST and IGST split shown.")
    
    Explore all free business tools & calculators[View all tools](/tools)
    

Search all services

[Blogs](/blog) [Guides](/guide) [Grants](/grants) [About Us](/about-us) [Contact Us](/contact-us) [Careers](/careers) [Partner With Us](/partner-with-us)

Dark Mode

[Free Consultation![Free](/assets/images/blink-star.svg?v=20261106)](/contact-us#quoteForm-4 "Get Free Expert Consultation")

[Blogs](/blog) [Guides](/guide) [Grants](/grants) [About Us](/about-us) [Contact Us](/contact-us) [Careers](/careers) [Partner With Us](/partner-with-us)

PROTAX GUIDES

[Home](/) / [Guides](/guide)

New ROC Jurisdictions 2026: Company and LLP Mapping Changes
===========================================================

Complete guide to the 2026 ROC jurisdiction restructuring by MCA. New ROC offices, Delhi-Haryana bifurcation, Mumbai-Nagpur split, state-wise mapping, CIN changes, and impact on companies and LLPs explained.

By [P J Divya](/author/pj-divya) · 58 min read

![New ROC Jurisdictions 2026: Company and LLP Mapping Changes](/cms/assets/images/guides/apr-26/new-roc-jurisdictions-2026.webp?v=20261106)

The Ministry of Corporate Affairs (MCA) restructured Registrar of Companies (ROC) jurisdictions across India through a notification dated 27 February 2025, issued under Section 396 of the Companies Act, 2013 and Section 81 of the Limited Liability Partnership (LLP) Act, 2008. The restructuring created new ROC offices, bifurcated overburdened jurisdictions, and reassigned state-wise and district-wise company and LLP mappings. The changes affect every company and LLP whose registered office falls within a restructured jurisdiction. ROC Delhi was split into ROC Delhi (NCT of Delhi only) and ROC Gurugram (Haryana). ROC Mumbai was bifurcated to carve out ROC Nagpur (Vidarbha region). The total number of ROC offices in India increased from 20 to 23 after the restructuring.

The provision is particularly significant for India's alternative investment industry and the broader corporate ecosystem. India crossed 25,00,000 active companies on the MCA register in 2024, and the growing concentration in certain ROC offices necessitated structural reform. The February 2025 notification addresses this by creating dedicated ROC offices in economically significant regions and improving the physical accessibility of the Registrar for stakeholders who previously had to travel to distant ROC offices for physical document submissions, hearings, and inspections.

*   **Notification date** -- 27 February 2025, under Section 396 of the Companies Act, 2013 and Section 81 of the LLP Act, 2008

*   **New ROC offices** -- ROC Gurugram (Haryana), ROC Nagpur (Vidarbha region), plus restructured jurisdiction boundaries for ROC Lucknow, ROC Kanpur, and ROC Chandigarh

*   **Total ROC offices** -- 23 offices covering all states and union territories

*   **Automatic remapping** -- CIN and LLPIN records updated by MCA; no filing required from companies or LLPs

*   **No change in registration number** -- Only the state code in CIN/LLPIN updates; the registration number remains the same

*   **Pending filings transferred** -- All pending SRNs and applications moved to the new jurisdictional ROC automatically

What is ROC Jurisdiction?
-------------------------

**ROC jurisdiction** is the geographical area assigned to a specific Registrar of Companies office for administering company and LLP registrations, filings, and compliance enforcement. Every company incorporated under the Companies Act, 2013 and every LLP registered under the LLP Act, 2008 falls under the jurisdiction of one ROC office, determined by the state or union territory where its registered office is located.

The ROC is the principal regulatory authority at the local level under the Ministry of Corporate Affairs. The ROC office handles incorporation of new companies and LLPs, acceptance and processing of annual returns and financial statements, registration and satisfaction of charges (mortgages and liens), processing of name changes and registered office shifts, maintaining the register of companies and public inspection records, initiating prosecution and compounding of offences under the Companies Act, and issuing certificates of incorporation, name change, and conversion.

Each ROC office is headed by a Registrar 

[The verbatim page text stops here, 39918 of 126446 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 86528 characters.]
**Page date:** The page does not state a publication or last-updated date. Its only dates are the notification date and the filing-calendar deadlines.

**What the page says about CIN and LLPIN changes:**

- On Haryana companies: "The state code in the CIN changes from DL to HR" (the page then gives the example U72200DL2020PTC123456 → U72200HR2020PTC123456).
- On Haryana LLPs: "The state code in the LLPIN changes from DL to HR"
- On Vidarbha (Mumbai–Nagpur split): "The CIN retains the MH state code."
- On LLPs generally: "The state code within the LLPIN updates to reflect the new ROC jurisdiction."

The page also says the CIN change is automatic, but advises raising a grievance if the old state code still appears after 15 days.

**Notification cited:** The page cites an "MCA notification dated 27 February 2025," published in the "Gazette of India, Extraordinary, Part II, Section 3, Sub-section (i)." It gives no S.O. or G.S.R. number. It states the notification was issued under Section 396 of the Companies Act, 2013 and Section 81 of the LLP Act, 2008.

The page calls this the "2026 restructuring" while dating the notification 2025, so the year is inconsistent. Verify the gazette reference directly on the MCA website or in the Gazette of India before relying on it.
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 11:52:30 IST

**Failed fetch:** item 3 (myhq.in) returned HTTP 403 Forbidden. That is a permanent refusal, so sending the URL again would fail the same way. The other six pages loaded.

Quotes from these non-preapproved sources are kept under 125 characters.

## 1. dev.to (dev.to/datadaemon, read 2026-12-29)
- **Date:** published 2026-10-30, updated 2026-12-27. The page says the data was "read on 30 October 2026".
- **Codes:** The page covers only the newer codes. It says: "One in four new CINs (26%) carries a newer state code: UW, PN, MR, DC, WR, ME or TZ." Its table maps UW to RoC Uttar Pradesh II, PN to RoC Pune, MR to RoC Mumbai II, DC to RoC Delhi II, WR to RoC Kolkata II, ME to RoC Nagpur and TZ to RoC Coimbatore. It counts 4,609 of 17,622 new CINs (26%) with these codes.
- **OD/OR, TS/TG, UT/UR, CT/CG:** not mentioned.
- **Type codes:** the page lists PTC (private), NPL (Section 8), OPC, FTC (foreign subsidiary), PLC (public), and GOI/SGC (government).
- **Data source:** "**Source:** the MCA register as mirrored by companies.dubleu.co, a public company directory that lists incorporations by date." This is a third-party mirror, not MCA itself. The article promotes the author's Apify actor. Its FAQ says: "MCA does not offer a public REST API for new incorporations".

## 2. simplysetup.com (read 2026-12-29)
- **Date:** the page says "Updated **11 September 2026**" and "Figures as of 2 June 2026." The model-extracted summary of the page's tail says there is no date, but the verbatim text contradicts that, so I rely on the verbatim text.
- **Codes:** the verbatim text has no CIN state or type codes and no code comments. The tail summary reports one CIN, "U82990PN2022PTC215688", with no explanation of its codes. Its reading of PN as Pune and PTC as private is the summary's own inference, not page text.
- **OD/OR, TS/TG, UT/UR, CT/CG:** none appear as codes. Telangana and Chhattisgarh are missing from the state table. The page says they are "Not yet in this edition (the Ministry's file for these was unavailable at import)."
- **Data source:** "Ministry of Corporate Affairs company master, published on data.gov.in as one file per state and union territory, imported in full." The summary also reports a chat-widget claim that I could not verify.

## 3. myhq.in/blog/cin-number: FAILED
- HTTP 403 Forbidden. I have no state codes or code-change information from this page.

## 4. protax.co.in (read 2026-12-29)
- **Date:** the page has no publication or update date. Its only dates are the notification date (27 February 2025) and the filing deadlines.
- **Effect on CIN/LLPIN (verbatim):** "**No change in registration number** -- Only the state code in CIN/LLPIN updates; the registration number remains the same." Also: "CIN and LLPIN records updated by MCA; no filing required from companies or LLPs."
- **From the model-extracted summary of the page's tail (not verbatim):** a Haryana example, "The state code in the CIN changes from DL to HR", and "The CIN retains the MH state code" for the Vidarbha (Nagpur) split. The page advises raising a grievance if the old code still appears after 15 days.
- **Notification cited (verbatim):** "a notification dated 27 February 2025, issued under Section 396 of the Companies Act, 2013 and Section 81 of the Limited Liability Partnership (LLP) Act, 2008." The tail summary adds "Gazette of India, Extraordinary, Part II, Section 3, Sub-section (i)" with no S.O. or G.S.R. number. The page calls this the "2026 restructuring" while dating it 2025, and tells readers to verify it on the MCA site or in the Gazette. I could not verify the notification.
- The page says the ROC offices "increased from 20 to 23".

## 5. vaaya.ai/blog/mca-master-data (read 2026-12-29)
- **Date:** "By Apoorv Khanna, December 8, 2026, updated December 19, 2026." The portal was checked on 19 December 2026.
- **Login:** the table says "Yes, an MCA V3 account. Registration asks for your PAN." The FAQ says "On 19 December 2026 that menu opened the MCA login page first."
- **Captcha:** for the mcacdm.nic.in bulk export, the page says "solve the captcha, and it downloads a CSV. No MCA login is needed."
- **API:** the page describes no MCA API. Its only programmatic route is Vaaya's paid agent, "An AI agent with Vaaya pulls each record for ₹1, up to 100 a call".
- **Terms on automated access or scraping:** none. The page has no statement on terms of service, scraping or automated access.

## 6. corplawupdates.in (read 2026-12-29)
- **Date:** published 25 November 2026. The page gives "Last verified: 25 November 2026" in its sources and "Last verified 24 November 2026" in the header, so the two dates differ.
- **Login:** "To check a record, sign in at mca.gov.in with a registered-user account." The old route is "gone": "MCA Services → Master Data → Master Data Services redirects to the sign-in page". The older public pages "return an internal application error or load blank."
- **Captcha:** not mentioned.
- **API:** not mentioned. The page does not mention mcacdm.nic.in.

## 7. ofinlegal.com/tools-calculators/cin-llpin-lookup/ (read 2026-12-29)
- **Date:** "Rules checked 20 October 2026" and "Updated 20 October 2026."
- **Exact sentence:** "MCA has not published a public specification of the CIN." The format section adds: "MCA has not published a formal specification, so the tool reads the parts as they appear on CINs that MCA has issued."
- **Validation rules:** the page gives no formal rule set or regex. It states the rules as:
  - CIN: "21 characters: listing status, activity code, state, year, class and registration number."
  - Positions: 1 is L or U; 2–6 is the NIC activity code; 7–8 is the state; 9–12 is the year; 13–15 is the class; 16–21 is the registration number.
  - LLPIN: "in the pattern of three letters, a hyphen and four digits; foreign LLPs get an FLLPIN."
  - Spaces are ignored, and the example error reads "Year: Must be 4 digits."
- **State codes in its table:** 36 codes, including CT, OR, TG and UR. It does not list OD, TS, UT or CG, and it does not list the newer codes PN, MR, ME, UW, DC, WR or TZ.

## Across the pages
- None of the pages I could read reports OD, TS, UT or CG as CIN codes in new registrations.
- The ofinlegal table includes OR, TG, UR and CT, but the dev.to and simplysetup pages do not discuss them.
- The seven newer codes come only from dev.to, and its counts come from its own mirror-based sample.
