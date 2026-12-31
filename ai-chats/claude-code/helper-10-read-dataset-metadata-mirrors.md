# Helper 10: Read dataset metadata mirrors

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 14:36:58 IST to 29 December 2026, 14:37:30 IST |
| Contains | 7 tool calls |
| Agent ID | `agent-ae313b2bdcd46406c` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 14:36:58 IST

Fetch and quote verbatim (do not reproduce any API key):
1. https://gimi9.com/en/dataset/in_company-master-data/ — all resources listed, update dates, any note such as "data is up to 03/11/2023", LLP resource
2. https://github.com/Paras078/roc-scraper — resource IDs, fields, freshness, limits, LLP coverage
3. https://dataful.in/datasets/1609/ — source, LLP
4. https://newcompanydata.in/mca-data — mcacdm.nic.in portal description, data.gov.in comparison, dates
5. https://vaaya.ai/blog/mca-master-data — everything on mcacdm.nic.in and data.gov.in: freshness, columns, limits
6. https://capitalscope.farbeenterprise.com/sources — anything on data.gov.in company master data
7. https://apify.com/publicrows/mca-company-master — statements on API max records per query, freshness and LLP
Wanted especially: evidence on whether data.gov.in company data contains registrations after November 2023, and whether a separate LLP master data dataset/resource ID exists. Report which failed.

<details>
<summary>Tool call 1 · WebFetch: https://gimi9.com/en/dataset/in_company-master-data/ · 14:37:00</summary>

**url:** `https://gimi9.com/en/dataset/in_company-master-data/`

**prompt:**

```text
List all resources in this dataset with their names, formats, IDs/URLs, and update dates. Quote verbatim any note such as "data is up to" dates, and any mention of LLP (limited liability partnership) data. Do not reproduce any API key.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://github.com/Paras078/roc-scraper · 14:37:01</summary>

**url:** `https://github.com/Paras078/roc-scraper`

**prompt:**

```text
Report verbatim: any resource IDs, dataset/resource identifiers, fields/columns, data freshness or "data up to" statements, record limits or API max records, and any mention of LLP (limited liability partnership) coverage. Do not reproduce any API key.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://dataful.in/datasets/1609/ · 14:37:01</summary>

**url:** `https://dataful.in/datasets/1609/`

**prompt:**

```text
Report the data source named on this page, any LLP (limited liability partnership) coverage, dates/update info, and quote verbatim the relevant lines. Do not reproduce any API key.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://newcompanydata.in/mca-data · 14:37:02</summary>

**url:** `https://newcompanydata.in/mca-data`

**prompt:**

```text
Report verbatim: the description of the mcacdm.nic.in portal, any comparison with data.gov.in, all dates mentioned (especially any "up to" or last-updated dates, and any mention of registrations after November 2023), and any LLP coverage. Do not reproduce any API key.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://vaaya.ai/blog/mca-master-data · 14:37:02</summary>

**url:** `https://vaaya.ai/blog/mca-master-data`

**prompt:**

```text
Report everything said about mcacdm.nic.in and data.gov.in: freshness/dates, columns/fields, record limits, and any LLP coverage. Quote verbatim the key lines. Do not reproduce any API key.
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://capitalscope.farbeenterprise.com/sources · 14:37:03</summary>

**url:** `https://capitalscope.farbeenterprise.com/sources`

**prompt:**

```text
Report anything on data.gov.in company master data: dataset names, resource IDs, dates, freshness, and any LLP coverage. Quote verbatim. Do not reproduce any API key.
```

</details>

<details>
<summary>Tool call 7 · WebFetch: https://apify.com/publicrows/mca-company-master · 14:37:03</summary>

**url:** `https://apify.com/publicrows/mca-company-master`

**prompt:**

```text
Report verbatim statements about: API max records per query, data freshness/update dates, and LLP (limited liability partnership) coverage. Do not reproduce any API key.
```

</details>

<details>
<summary>Output of tool call 1 · 14:37:04</summary>

```text
Fetched https://gimi9.com/en/dataset/in_company-master-data/ from a non-preapproved source (HTTP 200 OK, text/html, 321 characters).
<fetched-web-content>
  접근 제한 안내 / Access Restricted 

한국어 설정 안내
=========

본 서비스는 현재 **한국어 브라우저 환경**에서만 이용 가능합니다.

브라우저 설정에서 기본 언어를 **한국어(ko-KR)**로 변경하신 후 다시 시도해 주세요.

* * *

This service is only available for users with **Korean language settings**.

Please change your browser's language preference to **Korean (ko-KR)** to access the site.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 3 · 14:37:04</summary>

```text
Fetched https://dataful.in/datasets/1609/ from a non-preapproved source (HTTP 200 OK, text/html, 7549 characters).
<fetched-web-content>
 

[![Dataful](/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2Flogo.2glw07aqwfo-8.png&w=384&q=75)![](/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2Flogo-white.1ush-zvji9yd9.png&w=384&q=75)](/)

[Datasets](/datasets/)Categories

[Collections >](/collections/)

Popular collections

[See all collections](/collections/)

[District Data](/datasets/?type=5)[HFIs](/datasets/?type=4)[Sectors](/sectors/)[States](/states/)

[Mentions](/mentions/)[Showcase](/showcase/)Other Products

AI Products

[GoPie ↗](https://gopie.ai/)[Tagore AI ↗](https://tagore.ai/)[CSR Insights ↗](https://csr.dataful.in/)

[Insights ↗](https://insights.dataful.in)[District Crimes ↗New](https://distcrimes.dataful.in/)

MCP

[Docs](/mcp/docs/)[Terms](/mcp/terms/)[Privacy Policy](/mcp/privacy-policy/)

[Pricing](/plans/)

Sign in

Loading data…

[![Dataful](/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2Flogo-white.1ush-zvji9yd9.png&w=384&q=75)](/)

A Factly product.

Explore
-------

[Datasets](/datasets/)[Collections](/collections/)[Sectors](/sectors/)[Who We Serve](/whoweserve/)[Mentions](/mentions/)

About
-----

[About Us](https://factlymedia.com/)[Team](https://factlymedia.com/teams)[FAQs](/faqs/)[Terms and Conditions](/terms-and-conditions/)[Contact Us](/contact-us/)

© 2014-2026 Factly Media & Research[](https://twitter.com/Dataful_factly)[](https://www.linkedin.com/showcase/dataful-factly/)[](https://www.youtube.com/@Dataful_factly)[](https://www.instagram.com/dataful_factly/)[](https://github.com/factly)

Dataset - Master Data: Year and State-wise Number of Indian, Foreign and LLP Companies Registered in India

[Datasets](/datasets/) /

Master Data: Year and State-wise Number of Indian, Foreign and LLP Companies Registered in India
================================================================================================

This Dataset contains Year and State-wise statistics of total number of Indian, Foreign and limited liability partnership (LLP) Companies registered in India Note: Data is not available in MCA Website for Indian and LLP Companies during 2021 November and 2022 March

Data PreviewMetadataColumnsCitation

Datasheet

Loading dataset details

| Column | Column | Column | Column | Column |

| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |
| placeholder | placeholder | placeholder | placeholder | placeholder |

Sample from the dataset, for your reference.

Download

CSVXLSXJSON

*   Rows: 0,000
*   Columns: 00
*   Time period: **2015 to 2026**
*   Last Updated: **09 September 2026**

[Datasets](/datasets/) /

Master Data: Year and State-wise Number of Indian, Foreign and LLP Companies Registered in India
================================================================================================

This Dataset contains Year and State-wise statistics of total number of Indian, Foreign and limited liability partnership (LLP) Companies registered in India Note: Data is not available in MCA Website for Indian and LLP Companies during 2021 November and 2022 March

Download CSV

XLSXPARQUET

*   Rows: **1194**
*   Columns: **6**
*   Time period: **2015 to 2026**
*   Last Updated: **09 September 2026**

Data PreviewMetadataColumnsCitationCollection

Datasheet

Data preview
------------

| year | state | company\_type | value | unit | note |

| 2026 | Andaman and Nicobar Islands | Indian Companies | 36 | value in absolute number |  |
| 2026 | Andaman and Nicobar Islands | LLP Companies | 16 | value in absolute number |  |
| 2026 | Andhra Pradesh | Indian Companies | 2967 | value in absolute number |  |
| 2026 | Andhra Pradesh | LLP Companies | 1642 | value in absolute number |  |
| 2026 | Arunachal Pradesh | Indian Companies | 76 | value in absolute number |  |
| 2026 | Arunachal Pradesh | LLP Companies | 34 | value in absolute number |  |
| 2026 | Assam | Indian Companies | 962 | value in absolute number |  |
| 2026 | Assam | LLP Companies | 772 | value in absolute number |  |
| 2026 | Bihar | Indian Companies | 3937 | value in absolute number |  |
| 2026 | Bihar | LLP Companies | 902 | value in absolute number |  |

Sample from the dataset, for your reference.

Metadata
--------

Number of Rows1194

Number of Columns6

Time Period2015 to 2026

Sectors[Corporate](/sectors/15/)

Organisation[Ministry of Corporate Affairs](/datasets/?organisation=106)

Sources

[Ministry of Corporate Affairs](https://www.mca.gov.in/content/mca/global/en/data-and-reports/company-statistics/indian-foreign-companies-llps/total-companies-registered.html)

Update FrequencyYearly

Last Updated09 September 2026

GranularityYearly, State

Time Saved2.5 hours

Units

value in absolute number

Tags[companies registration](/search/?q=companies%20registration)[registration of companies in India](/search/?q=registration%20of%20companies%20in%20India)[registration of llp companies](/search/?q=registration%20of%20llp%20companies)+15

Columns
-------

Column metadata

| Column | Type | Distinct | Count | Description |

| year | Int64 | 89 | 1194 | The calendar year to which the company registration data pertains. |
| state | String | 37 | 1194 | The Indian state or union territory where the companies were registered. |
| company\_type | String | 3 | 1194 | The legal form of the registered entities, such as Indian companies or LLPs. |
| value | Int64 | 575 | 1194 | The number of company registrations recorded for the given year, state, and company type. |
| unit | String | 1 | 1194 | The unit of measurement for the value, expressed as an absolute number. |
| note | String | 1 | 0 | Optional remarks or annotations accompanying the record. |

Citation
--------

Ministry of Corporate Affairs. (2026). Master Data: Year and State-wise Number of Indian, Foreign and LLP Companies Registered in India \[Data set\]. Dataful. https://dataful.in/datasets/1609

Copy citation

Collection
----------

This dataset is part of the below collections.

[CollectionMaster Collection: Year, Month, State and Registrar of Companies (RoCs) wise Companies Registered in India5 datasets](/collections/190/)[CollectionLLP Companies Registered in India15 datasets](/collections/191/)[CollectionCompanies Registered in India10 datasets](/collections/192/)[CollectionForeign Companies Registered in India5 datasets](/collections/193/)

Download CSV

XLSXPARQUET

*   Rows: **1194**
*   Columns: **6**
*   Time period: **2015 to 2026**
*   Last Updated: **09 September 2026**

### Related datasets

[Master Data: Year and Registrars of Companies (RoC)-wise Number of Indian, Foreign and LLP Companies Registered in IndiaMinistry of Corporate Affairs · 2016 to 2026](/datasets/1374)[Master Data: Year-, Month- and State-wise Number of Indian, Foreign and LLP Companies Registered in IndiaMinistry of Corporate Affairs · 2015 to 2026](/datasets/1605)[Master Data: Year-, Month- and Registrar-office-wise Number of Indian, Foreign and LLP Companies Registered in IndiaMinistry of Corporate Affairs · 2016 to 2026](/datasets/1358)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 14:37:05</summary>

```text
Fetched https://github.com/Paras078/roc-scraper from a non-preapproved source (HTTP 200 OK, text/html, 16565 characters).
<fetched-web-content>
                                                       GitHub - Paras078/roc-scraper: Search Indian companies (MCA RoC master data via data.gov.in) · GitHub                                                           

[Skip to content](#start-of-content)   

  

     

Navigation Menu
---------------

[](/)

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2FParas078%2Froc-scraper)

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

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2FParas078%2Froc-scraper)

[Sign up](/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E&source=header-repo&source_repo=Paras078%2Froc-scraper)

Appearance settings

You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert

            

1.  [Paras078](/Paras078)
2.  [roc-scraper](/Paras078/roc-scraper)

Repository navigation
---------------------

*   [Code](/Paras078/roc-scraper)
*   [Issues](/Paras078/roc-scraper/issues)
*   [Pull requests](/Paras078/roc-scraper/pulls)
*   [Actions](/Paras078/roc-scraper/actions)
*   [Projects](/Paras078/roc-scraper/projects)
*   [Security and quality](/Paras078/roc-scraper/security)
*   [Insights](/Paras078/roc-scraper/pulse)

More items

 [](/Paras078/roc-scraper)

![Paras078](https://avatars.githubusercontent.com/u/41908985?s=60&v=4)

**[roc-scraper](/Paras078/roc-scraper)**

Public

*   [Notifications](/login?return_to=%2FParas078%2Froc-scraper)You must be signed in to change notification settings
*   [Fork0 (0)](/login?return_to=%2FParas078%2Froc-scraper)
*   [Star0 (0)](/login?return_to=%2FParas078%2Froc-scraper)You must be signed in to star a repository

About
-----

Search Indian companies (MCA RoC master data via data.gov.in)

### Resources

[Readme](#readme-ov-file)

[Activity](/Paras078/roc-scraper/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/Paras078/roc-scraper/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FParas078%2Froc-scraper&report=Paras078+%28user%29)

main

[Branches](/Paras078/roc-scraper/branches)[Tags](/Paras078/roc-scraper/tags)

[](/Paras078/roc-scraper/branches)[](/Paras078/roc-scraper/tags)

Go to file

Code

Open more actions menu

Latest commit
-------------

History
-------

[12 Commits](/Paras078/roc-scraper/commits/main/)

[](/Paras078/roc-scraper/commits/main/)12 Commits

Folders and files
-----------------

Name

Name

Last commit message

Last commit date

[.github/workflows](/Paras078/roc-scraper/tree/main/.github/workflows "This path skips through empty directories")

[.github/workflows](/Paras078/roc-scraper/tree/main/.github/workflows "This path skips through empty directories")

[api](/Paras078/roc-scraper/tree/main/api "api")

[api](/Paras078/roc-scraper/tree/main/api "api")

[.gitignore](/Paras078/roc-scraper/blob/main/.gitignore ".gitignore")

[.gitignore](/Paras078/roc-scraper/blob/main/.gitignore ".gitignore")

[.python-version](/Paras078/roc-scraper/blob/main/.python-version ".python-version")

[.python-version](/Paras078/roc-scraper/blob/main/.python-version ".python-version")

[.vercelignore](/Paras078/roc-scraper/blob/main/.vercelignore ".vercelignore")

[.vercelignore](/Paras078/roc-scraper/blob/main/.vercelignore ".vercelignore")

[README.md](/Paras078/roc-scraper/blob/main/README.md "README.md")

[README.md](/Paras078/roc-scraper/blob/main/README.md "README.md")

[RELEASE.md](/Paras078/roc-scraper/blob/main/RELEASE.md "RELEASE.md")

[RELEASE.md](/Paras078/roc-scraper/blob/main/RELEASE.md "RELEASE.md")

[app.py](/Paras078/roc-scraper/blob/main/app.py "app.py")

[app.py](/Paras078/roc-scraper/blob/main/app.py "app.py")

[build\_db.py](/Paras078/roc-scraper/blob/main/build_db.py "build_db.py")

[build\_db.py](/Paras078/roc-scraper/blob/main/build_db.py "build_db.py")

[com.roc-scraper.fetch.plist](/Paras078/roc-scraper/blob/main/com.roc-scraper.fetch.plist "com.roc-scraper.fetch.plist")

[com.roc-scraper.fetch.plist](/Paras078/roc-scraper/blob/main/com.roc-scraper.fetch.plist "com.roc-scraper.fetch.plist")

[disposable.txt](/Paras078/roc-scraper/blob/main/disposable.txt "disposable.txt")

[disposable.txt](/Paras078/roc-scraper/blob/main/disposable.txt "disposable.txt")

[fetch.py](/Paras078/roc-scraper/blob/main/fetch.py "fetch.py")

[fetch.py](/Paras078/roc-scraper/blob/main/fetch.py "fetch.py")

[index.html](/Paras078/roc-scraper/blob/main/index.html "index.html")

[index.html](/Paras078/roc-scraper/blob/main/index.html "index.html")

[sync\_turso.py](/Paras078/roc-scraper/blob/main/sync_turso.py "sync_turso.py")

[sync\_turso.py](/Paras078/roc-scraper/blob/main/sync_turso.py "sync_turso.py")

[turso.py](/Paras078/roc-scraper/blob/main/turso.py "turso.py")

[turso.py](/Paras078/roc-scraper/blob/main/turso.py "turso.py")

[vercel.json](/Paras078/roc-scraper/blob/main/vercel.json "vercel.json")

[vercel.json](/Paras078/roc-scraper/blob/main/vercel.json "vercel.json")

[verify.html](/Paras078/roc-scraper/blob/main/verify.html "verify.html")

[verify.html](/Paras078/roc-scraper/blob/main/verify.html "verify.html")

[verify.py](/Paras078/roc-scraper/blob/main/verify.py "verify.py")

[verify.py](/Paras078/roc-scraper/blob/main/verify.py "verify.py")

View all files

Repository files navigation
---------------------------

*   [README](#)

More items

Company Search (RoC master data)
================================

[](#company-search-roc-master-data)

Search Indian companies by name or CIN, over the Ministry of Corporate Affairs [RoC company master data](https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data) from data.gov.in (Government Open Data License – India). Python stdlib only.

*   `fetch.py` pulls each state from the data.gov.in API once a week (that weekday's states, plus any never fetched).
*   `build_db.py` rebuilds `roc.db` (SQLite full-text index), keeping each record's "last updated" date while it is unchanged.
*   `sync_turso.py` pushes only the changes from fresh CSVs into the hosted (Turso) copy.
*   `app.py` + `index.html` is the search UI: typo tolerant, with a state filter.

Run locally
-----------

[](#run-locally)

    echo YOUR_KEY > ~/.datagov_key && chmod 600 ~/.datagov_key
    python3 fetch.py goa && python3 build_db.py && python3 app.py   # http://127.0.0.1:8000
    

Self-checks: `python3 fetch.py --test`, `build_db.py --test`, `app.py --test`.

Hosting (free tiers): Vercel + Turso + GitHub Actions
-----------------------------------------------------

[](#hosting-free-tiers-vercel--turso--github-actions)

*   **Turso** (Mumbai, database `mca`) holds the same SQLite schema `build_db.py` produces, uploaded with `turso db create mca --from-file roc.db` (WAL mode). After an upload, read every table once (`SELECT count(*)`): first reads of a fresh upload are slow (>10 s).
*   **The daily refresh runs on a Mac** (`com.roc-scraper.fetch.plist`, launchd, 06:00 or on wake): `fetch.py` (today's states + any overdue >8 days), `sync_turso.py` (pushes only state files newer than Turso's copy, writing only new/changed/removed companies), then `build_db.py` (local copy). Needs `~/.datagov_key`, `~/.turso_mca_rw`, and `SSL_CERT_FILE` behind an HTTPS-inspecting proxy. data.gov.in refuses GitHub's servers, so `.github/workflows/refresh.yml` is manual-only, kept for a runner hosted in India.
*   **Vercel** serves `index.html` and the search API (`api/index.py` -> `app.py`). Env: `TURSO_URL`, `TURSO_TOKEN` (read-only). Every push to `main` redeploys.

The typo-correction word list (`vocab`, `fix`) is only refreshed by a full rebuild + re-upload.

Work email verification (`/verify`)
-----------------------------------

[](#work-email-verification-verify)

For internal agents. The agent enters a customer ID (1–6 digits), the customer's name, company and work email, plus the access key. The page shows:

*   whether the domain is **disposable** (from [disposable-email-domains](https://github.com/disposable-email-domains/disposable-email-domains), vendored as `disposable.txt`), **personal** (Gmail and similar), and able to **receive mail** (an MX lookup over DNS-over-HTTPS)
*   the **name ↔ email** match: strong, partial, none, or shared address (`hr@`, `info@` …)
*   the **company ↔ domain** match (a heuristic) and whether the company is in the **MCA records** (with its status)
*   the **company website** check: the email domain's site is read for a CIN or LLPIN (companies must print theirs, under Companies Act s.12). The CIN is matched against the entered company, even when it's outdated because the company converted from private to public. Results are _confirmed_, _different CIN_ (often a group company), _no CIN shown_ or _couldn't read_; the last two are not red flags.
*   and it emails the customer a **6-digit code** (they read it back) **plus a confirm link**. Tapping Confirm also verifies, and records who owns the customer's network (from the internet registry, via RDAP). A company leased line usually carries the company's name; home broadband and mobile data (Jio, Airtel …) don't count either way. The agent's page updates on its own.

How codes are handled:

*   They're stored only as HMAC hashes, in a separate Turso DB (`mca-otp`), so the site's token for the company data stays read-only.
*   Each code expires in 10 minutes and allows 5 tries.
*   Resending waits 60 seconds. There are at most 5 codes per address per hour and 250 per day (Brevo's free tier allows 300).
*   Rows older than a day are deleted.

| Vercel env | Value |

| `VERIFY_KEY` | agents' access key (local copy: `~/.mca_verify_key`) |
| `OTP_TURSO_URL`, `OTP_TURSO_TOKEN` | the `mca-otp` DB (token: `~/.turso_mca_otp`) |
| `BREVO_KEY`, `OTP_FROM` | Brevo API key and the verified sender address the code comes from |

Brevo: turn **off** IP blocking (Security → Authorised IPs), because Vercel sends from changing addresses. The website fetcher only follows https links on the email's own domain, and refuses names that resolve to private addresses.

Locally, without `BREVO_KEY`, the code is printed to the server log, and codes go to `otp.db`. Self-test: `python3 verify.py`. Refresh the disposable list now and then by re-downloading `disposable_email_blocklist.conf` over `disposable.txt`.

About
-----

Search Indian companies (MCA RoC master data via data.gov.in)

### Resources

[Readme](#readme-ov-file)

[Activity](/Paras078/roc-scraper/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/Paras078/roc-scraper/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FParas078%2Froc-scraper&report=Paras078+%28user%29)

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
<summary>Output of tool call 5 · 14:37:05</summary>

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
<summary>Output of tool call 4 · 14:37:05</summary>

```text
The server returned HTTP 404 Not Found.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 6 · 14:37:06</summary>

```text
Fetched https://capitalscope.farbeenterprise.com/sources from a non-preapproved source (HTTP 200 OK, text/html, 21316 characters).
<fetched-web-content>
Data sources and licences | CapitalScope

[Skip to content](#main)

[![Farbe CapitalScope](/brand/capitalscope-logo-144.png?v=1)CapitalScope](/)

Search companies, LLPs, partnership firms, investors, sectors, CIN, LLPIN, GSTIN or Udyam number

[Pricing](/pricing)[Sign in](/login)[Create free account](/register)

[](/search)Menu

Search companies, LLPs, partnership firms, investors, sectors, CIN, LLPIN, GSTIN or Udyam number

Search

[Sign in](/login)[Create free account](/register)

[Home](/)[Companies](/companies)[Unlisted](/unlisted)[Screener](/screener)

Explore

[Company register](/registry)[Lender loans](/loans)[Industries](/industries)[Directors](/directors)[States](/states)[Cities](/cities)[Recently updated](/recently-updated)[Trending companies](/trending)[Company lists](/lists)[Contracts & FDA records](/contracts-approvals)[Compare companies](/compare)[Ask the analyst](/analyst)[Pricing](/pricing)[Install the app](/install)

[Companies](/companies)[Unlisted](/unlisted)[Screener](/screener)

[Company register](/registry)[Lender loans](/loans)[Industries](/industries)[Directors](/directors)[States](/states)[Company lists](/lists)More ▾

[Directors](/directors)[States](/states)[Company lists](/lists)[Contracts & FDA records](/contracts-approvals)[Compare companies](/compare)[Ask the analyst](/analyst)[Cities](/cities)[Recently updated](/recently-updated)[Trending companies](/trending)[Install the app](/install)

Data sources
============

Where CapitalScope's data comes from, on what terms and how it is used. A source is collected automatically only once its licence review is approved; a restricted source, or one whose licence review or terms do not allow its data to be shown, is only linked to.

1.  [Home](/)
2.  /Data sources

| Source | Licence / terms | Use on CapitalScope | Reliability | Citations |

[Insolvency and Bankruptcy Board of India — public announcements](https://ibbi.gov.in/public-announcement)

Attribution: Source: Insolvency and Bankruptcy Board of India (ibbi.gov.in), public announcements.

Public record

[Terms](https://ibbi.gov.in/home/website-policy)

Not collected automatically until its licence is reviewed

Licence review: Review required

Display allowed: Unclear

95/100

0

[Ministry of Corporate Affairs — MCA21 company records](https://www.mca.gov.in/)

Facts checked by staff against the public company and director master data, one record at a time. MCA's copyright policy forbids reproducing, storing or archiving its content without written consent: no automated collection, no copying of MCA files (use the openly licensed data.gov.in copy instead).

Attribution: Source: Ministry of Corporate Affairs (MCA21).

Public record

[Terms](https://www.mca.gov.in/)

Linked only: not collected

Licence review: Not allowed

Display allowed: No

95/100

0

[NSDL — list of securities (ISINs)](https://nsdl.com/participant/securities-company-search)

Indian companies' securities in NSDL's list of ISINs (INE… and IN9…; the list had about 2,64,000 rows on 8 Oct 2026): shares, preference shares, debentures, bonds and commercial paper, with their description, coupon, maturity and the face value when the description states it. NSDL's list gives no status. Issuers are named, never identified by CIN, so each issuer is matched to a company by name once and its ISINs are linked only on a clear match; by default only linked ISINs are kept (setting market.isin\_keep\_unmatched).

Attribution: Source: National Securities Depository Limited (NSDL), list of securities.

Public record

[Terms](https://nsdl.com/disclaimer)

Collected automatically

Licence review: Approved

Display allowed: Yes

95/100

1,09,220

1,09,220 ISINs

[Offer documents filed with SEBI (DRHP, RHP) — facts entered by hand](https://www.sebi.gov.in/)

Facts staff take by hand from an issuer's draft or red herring prospectus (stage, filing date, issue details, figures), each with a link to the document on sebi.gov.in. Offer documents are the issuers' own documents and copyright: they are linked, never republished, and SEBI's copyright policy, which lets its own material be reproduced with permission, excludes them. SEBI's own lists of filings are a separate source, “SEBI — public issue filing lists”.

Attribution: Source: offer documents filed with SEBI.

Public record

[Terms](https://www.sebi.gov.in/)

Not collected automatically until its licence is reviewed

Licence review: Review required

Display allowed: Unclear

95/100

602

[SEBI — public issue filing lists (DRHP, RHP, prospectus)](https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=3&ssid=15&smid=10)

The lists of draft red herring prospectuses, red herring prospectuses and prospectuses filed with SEBI (about 2,262 drafts on 8 Oct 2026): the issuer, the stage and the date, linked to SEBI's page. A filing linked to a company records its DRHP or RHP step in the IPO pipeline.

Attribution: Source: Securities and Exchange Board of India (sebi.gov.in), Filings — Public Issues.

Public record

[Terms](https://www.sebi.gov.in/website-policy.html)

Not collected automatically until its licence is reviewed

Licence review: Review required

Display allowed: Unclear

95/100

0

[Securities and Exchange Board of India — RSS feed (orders, filings, alerts)](https://www.sebi.gov.in/sebirss.xml)

Attribution: Source: Securities and Exchange Board of India (sebi.gov.in).

Public record

[Terms](https://www.sebi.gov.in/website-policy.html)

Not collected automatically until its licence is reviewed

Licence review: Review required

Display allowed: Unclear

95/100

0

[US Treasury (OFAC) — Specially Designated Nationals list](https://ofac.treasury.gov/specially-designated-nationals-and-blocked-persons-list-sdn-human-readable-lists)

Indian companies on OFAC's list of Specially Designated Nationals that the list itself identifies by CIN (73 entries on 23 Dec 2026). People, and links between companies and people, are never stored.

Attribution: Source: U.S. Department of the Treasury, Office of Foreign Assets Control (OFAC), SDN list.

Open licence

[US government work (no copyright)](https://ofac.treasury.gov/)

[Terms](https://ofac.treasury.gov/)

Collected automatically

Licence review: Approved

Display allowed: Yes

95/100

70

[BSE — listings and disclosures](https://www.bseindia.com/)

BSE's terms prohibit reproduction or redistribution without its written consent. Not used as a data source; link to BSE pages only and take facts from the company's own filings.

Attribution: Source: BSE.

Restricted — do not import

[Terms](https://www.bseindia.com/static/about/Terms_condition.htm)

Linked only: not collected

Licence review: Not allowed

Display allowed: No

90/100

0

Company annual reports and audited financial statements

Each financial period links to the report it was taken from (a source document).

Public record

Entered by staff or imported from files

Licence review: Approved

Display allowed: Yes

90/100

86,664

[Export-Import Bank of the United States — authorizations (open data)](https://img.exim.gov/s3fs-public/dataset/vbhv-d8am/data.json)

Authorisations for borrowers in India since October 2006: EXIM direct loans and the bank loans EXIM guarantees (117 approved and not cancelled on 9 Oct 2026, for 43 borrowers). Export credit insurance and working-capital guarantees to US exporters are not loans to the Indian company and are left out.

Attribution: Source: Export-Import Bank of the United States, Authorizations From 10/01/2006 (EXIM open data).

Open licence

[US government open data (no restrictions)](https://img.exim.gov/s3fs-public/documents/EXIM%20Open%20Data%20Plan_1-01.pdf)

[Terms](https://www.exim.gov/policies)

Collected automatically

Licence review: Approved

Display allowed: Yes

90/100

117

[IFC — Investment Services projects (World Bank FinancesOne)](https://financesone.worldbank.org/ifc-investment-services-projects/DS00499)

IFC's India projects (574 on 9 Oct 2026): each project's loan and guarantee amounts (USD million, as approved by IFC's Board), dates and status. Equity and risk-management products are not loans and are left out. Borrowers are named, never identified by CIN, so each is matched to a company by name.

Attribution: The World Bank: IFC Investment Services Projects (DS00499): FinancesOne, financesone.worldbank.org. CC BY 4.0.

Open licence

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[Terms](https://financesone.worldbank.org/terms)

Collected automatically

Licence review: Approved

Display allowed: Yes

90/100

344

[Ministry of Corporate Affairs — company master data (Open Government Data Platform India)](https://www.data.gov.in/catalog/company-master-data)

One all-India resource, 'Registrars of Companies (RoC)-wise Company Master Data' (resource 4dbe5667-7b6b-41d7-82af-211562424d9a): every company, LLP and foreign company registered with MCA, republished by data.gov.in every few months, with CIN, LLPIN or FCRN, name, status, class, category, sub-category, listing, registration date, state, RoC, authorised and paid-up capital, registered office and principal activity. Each version runs some weeks behind MCA's own register (the version read and its newest registrations are shown with the data). Read through the API (personal key); the API returns at most 10,000 records per query, so runs read windows of registration dates. Companies and LLPs on file are refreshed from it, and the whole register can be searched on CapitalScope. GODL allows commercial reuse with attribution, never implying endorsement, and excludes personal information: e-mail addresses are not imported.

Version read in full: MCA open data published 13 Oct 2026 (registrations to 5 Aug 2026), 37,38,721 records.

Attribution: Ministry of Corporate Affairs, Registrars of Companies (RoC)-wise Company Master Data, Open Government Data Platform India, https://www.data.gov.in/catalog/company-master-data. Published under the Government Open Data License – India: https://www.data.gov.in/Godl

Open licence

[Government Open Data License – India](https://www.data.gov.in/Godl)

[Terms](https://www.data.gov.in/terms-of-use)

Collected automatically

Licence review: Approved

Display allowed: Yes

90/100

2,52,534

[National Stock Exchange of India — listings and disclosures](https://www.nseindia.com/)

NSE's terms forbid automated collection (including scraping) and copying or redistributing its content without written permission. Not used as a data source; link to NSE pages only and take facts from the company's own filings.

Attribution: Source: National Stock Exchange of India.

Restricted — do not import

[Terms](https://www.nseindia.com/static/nse-terms-of-use)

Linked only: not collected

Licence review: Not allowed

Display allowed: No

90/100

0

[US Food and Drug Administration — establishments and recalls (India)](https://open.fda.gov/data/downloads/)

Three FDA lists, establishments and firms in India only: drug establishments registered with the FDA (1,086 on 23 Dec 2026, with the operations registered), medical device establishments (389, from openFDA) and recalls of drugs, devices and food by firms in India (333 enforcement reports, from openFDA). Only names of companies and LLPs are kept. A registration is a listing, not an approval, certification or endorsement of the site by the FDA.

Attribution: Data provided by the U.S. Food and Drug Administration (fda.gov, open.fda.gov).

Open licence

[US government open data (CC0 1.0)](https://open.fda.gov/license/)

[Terms](https://open.fda.gov/terms/)

Collected automatically

Licence review: Approved

Display allowed: Yes

90/100

1,662

[World Bank — contract awards in investment project financing](https://financesone.worldbank.org/contract-awards-in-investment-project-financing/DS00005)

Contracts financed by the World Bank (IBRD, IDA) and awarded to suppliers in India since the bank's fiscal year 2020: supplier, contract, project, amount in US dollars and signing date (36,086 awards on 23 Dec 2026). Only suppliers whose name is a company's or an LLP's are kept (about 4,600 awards); individuals, proprietors and other firms are not stored. Suppliers are named, never identified by CIN, so each is matched to a company by name and linked only on a clear match; joint ventures are not linked.

Attribution: The World Bank: Contract Awards in Investment Project Financing (DS00005): FinancesOne, financesone.worldbank.org. CC BY 4.0.

Open licence

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

[Terms](https://financesone.worldbank.org/terms)

Collected automatically

Licence review: Approved

Display allowed: Yes

90/100

4,462

[GLEIF — Legal Entity Identifier (LEI) records](https://www.gleif.org/en/about/open-data)

LEIs of Indian companies registered with MCA (registration authority RA000394), matched by CIN. About 400,000 LEI records had an Indian legal address on 6 Oct 2026; only those identified by a CIN are used (sole proprietors and entities without a CIN are skipped).

Attribution: LEI data: Global Legal Entity Identifier Foundation (GLEIF), CC0.

Open licence

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

[Terms](https://www.gleif.org/en/about/open-data)

Collected automatically

Licence review: Approved

Display allowed: Yes

85/100

9,83,322

[GLEIF — LEI records of Indian partnership firms](https://www.gleif.org/en/about/open-data)

Partnership firms only (GLEIF legal forms A0PS and K4OX: 86,988 on 8 Oct 2026). Firms are matched by their GSTIN, Udyam number or IEC, or by their LEI when GLEIF has none of these. Left out: records registered with MCA (those are LLPs, read by gleif-lei), sole proprietors and numbers carrying a person's or a family's PAN (personal data), PANs of companies, associations and trusts, names ending in LLP or Limited, and annulled or duplicate LEIs.

Attribution: LEI data: Global Legal Entity Identifier Foundation (GLEIF), CC0.

Open licence

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

[Terms](https://www.gleif.org/en/about/open-data)

Collected automatically

Licence review: Approved

Display allowed: Yes

85/100

3,87,606

[GLEIF — Level 2 relationship records (who owns whom)](https://www.gleif.org/en/lei-data/access-and-use-lei-data/level-2-data-who-owns-whom)

Direct and ultimate parents (accounting consolidation), international branches and fund managers of every LEI CapitalScope holds, and the reason GLEIF gives when an entity reports no parent. Read from GLEIF's golden copy files: both full files (about 490,000 relationships and 6.4 million exceptions worldwide on 8 Oct 2026, of which about 21,000 relationships touch an MCA-registered LEI) are loaded every day (09:00 India time), so an LEI added the day before is complete too. Names and countries of entities CapitalScope does not hold come from the GLEIF API.

Attribution: LEI data: Global Legal Entity Identifier Foundation (GLEIF), CC0.

Open licence

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

[Terms](https://www.gleif.org/en/about/open-data)

Collected automatically

Licence review: Approved

Display allowed: Yes

85/100

3,10,419

21,764 relationship records · 2,82,705 reporting exceptions · 5,950 entity records

[Ministry of MSME — units registered under Udyam (Open Government Data Platform India)](https://www.data.gov.in/resource/list-msme-registered-units-under-udyam)

The Ministry of MSME's list of enterprises registered under Udyam (4,74,19,129 units on 23 Dec 2026). For companies and LLPs on the register it gives the date of the MSME registration, the district and the activities registered (NIC 2008 codes), kept in the register database. The list gives no Udyam number and no size class.

Attribution: Ministry of Micro, Small and Medium Enterprises, List of MSME Registered Units under UDYAM, Open Government Data Platform India, data.gov.in. Published under the Government Open Data License – India: https://www.data.gov.in/Godl

Open licence

[Government Open Data License – India](https://www.data.gov.in/Godl)

[Terms](https://www.data.gov.in/Godl)

Collected automatically

Licence review: Approved

Display allowed: Yes

80/100

0

Annual reports of other companies the director serves

A seat at this company that another company's annual report states for one of its own directors: part of a board, never the whole of it. The company's own annual report ranks above it.

Public record

Entered by staff or imported from files

Licence review: Approved

Display allowed: Yes

75/100

323

[Aswath Damodaran (NYU Stern): India industry multiples, betas and cost of capital](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html)

Industry-level multiples, margins, betas and costs of capital for 96 groupings of Indian listed companies, updated once a year in January. The figures are aggregates (total value ÷ total earnings), not medians. Loaded into a benchmark set by an administrator (Admin → Valuation) from the files the author publishes; the files themselves are not kept in CapitalScope's code.

Attribution: Aswath Damodaran, NYU Stern School of Business, India industry datasets (January 2026 update), pages.stern.nyu.edu/~adamodar. Aggregates of listed Indian companies; the company data behind them comes from commercial data services and is not republished here.

Unknown — check before use

[Terms](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datahistory.html#rules)

Not collected automatically until its licence is reviewed

Licence review: Review required

Display allowed: Yes

70/100

0

CapitalScope analysts

Classifications and estimates made by CapitalScope staff. Estimates always carry origin 'estimated'.

Permission granted

Entered by staff or imported from files

Licence review: Approved

Display allowed: Yes

70/100

0

Company websites, press releases and investor presentations

Public record

Entered by staff or imported from files

Licence review: Approved

Display allowed: Yes

70/100

5,525

User and company submissions

Unverified until a staff member checks them against a primary source.

Permission granted

Entered by staff or imported from files

Licence review: Approved

Display allowed: Yes

30/100

0

Citations: how many notes on CapitalScope's stored records name the source, counted every few hours. A note covers one value or a whole record, so a record may carry one note or several. GLEIF's Level 2 relationship records, its reporting exceptions (the reason an entity gives for reporting no parent; each entity counts once), its reference data on parents and subsidiaries not on CapitalScope, and NSDL's ISINs carry their source on the record itself, and each such record counts once. The company register's records (MCA open data) are not counted here; the MCA row gives the version read and its records.

![Farbe CapitalScope](/brand/capitalscope-logo-light-144.png?v=1)

India's Private Market Intelligence Platform. A financial information service by [Farbe Enterprise](https://farbeenterprise.com).

[Follow Farbe CapitalScope on LinkedIn](https://www.linkedin.com/showcase/capitalscope-farbe/)

[](https://www.youtube.com/@capitalscopefarbe "YouTube")[](https://www.instagram.com/farbecscope/ "Instagram")[](https://www.facebook.com/profile.php?id=61597461302269 "Facebook")[](https://x.com/farbecscope "X")[](https://whatsapp.com/channel/0029Vb9MiD4LtOj79AxsUp1I "WhatsApp channel")[](https://t.me/capitalscopefarbe "Telegram channel")

Contact
-------

E-mail: [info@FarbeEnterprise.com](mailto:info@FarbeEnterprise.com)

Address: Plot No 2900 28 29 30 31, Ankleshwar, Gujarat 393002, India

CapitalScope is not a stock broker, investment adviser, research analyst, portfolio manager or dealer registered with the Securities and Exchange Board of India (SEBI), and is not an exchange. It does not buy, sell or arrange trades in any security, and nothing on the site is investment advice or a recommendation to buy or sell any security. Information comes from public, licensed and user-submitted sources and may be delayed, incomplete or changed.

Platform
--------

*   [Companies](/companies)
*   [Unlisted](/unlisted)
*   [Screener](/screener)

Explore
-------

*   [Company register](/registry)
*   [Lender loans](/loans)
*   [Industries](/industries)
*   [Directors](/directors)
*   [States](/states)
*   [Cities](/cities)
*   [Recently updated](/recently-updated)
*   [Trending companies](/trending)
*   [Company lists](/lists)
*   [Contracts & FDA records](/contracts-approvals)
*   [Compare companies](/compare)
*   [Ask the analyst](/analyst)

CapitalScope
------------

*   [About CapitalScope](/about)
*   [Pricing](/pricing)
*   [API for institutions](/developers)
*   [Data & methodology](/methodology)
*   [Data sources](/sources)
*   [Corrections](/corrections)
*   [Contact](/contact)
*   [Feature requests](/feature-requests)
*   [Install the app](/install)

Legal
-----

*   [Terms of use](/terms)
*   [Privacy policy](/privacy)
*   [Data & financial information disclaimer](/disclaimer)
*   [Risk disclosure](/risk-disclosure)
*   [Unlisted securities disclosure](/unlisted-securities-disclosure)

© 2026 Farbe Enterprise. All rights reserved.Each record page names its sources; all of them are on the [data sources](/sources) page.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 7 · 14:37:06</summary>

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

### Helper · 29 December 2026, 14:37:30 IST

## Report: 7 URLs (2 failed, 5 read)

**Failed**
- **gimi9.com** (https://gimi9.com/en/dataset/in_company-master-data/): HTTP 200, but the page was a language gate ("This service is only available for users with Korean language settings"). No resources, dates or notes were visible. Re-fetching will return the same gate.
- **newcompanydata.in** (https://newcompanydata.in/mca-data): HTTP 404. Permanent, so resending the URL will fail the same way. Nothing from this page is reported.

**1. GitHub, Paras078/roc-scraper (read)**
- Describes its source as "the Ministry of Corporate Affairs [RoC company master data](https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data) from data.gov.in (Government Open Data License – India)."
- No resource ID appears in the README. Fields are not listed. There is no record limit.
- Freshness: `fetch.py` "pulls each state from the data.gov.in API once a week," and `build_db.py` keeps "each record's 'last updated' date."
- LLP: the README says "companies" throughout. Its verify feature mentions "CIN or LLPIN" on company websites, which is not LLP master data coverage.
- No API key appears on the page (the README only shows `echo YOUR_KEY`).

**2. Dataful, dataset 1609 (read)**
- This is aggregate counts, not company records. Title: "Master Data: Year and State-wise Number of Indian, Foreign and LLP Companies Registered in India."
- Source: Ministry of Corporate Affairs, linked to mca.gov.in's company-statistics page. It is not data.gov.in.
- Note (verbatim): "Data is not available in MCA Website for Indian and LLP Companies during 2021 November and 2022 March."
- Time period 2015 to 2026. "Last Updated: 09 September 2026." Update frequency: Yearly.
- LLP: yes. Columns are year, state, company_type (includes "LLP Companies"), value, unit, note. Rows: 1,194.
- Related datasets on the same site that I did not fetch: 1605 (year-, month- and state-wise), 1374 (RoC-wise) and 1358 (registrar-office-wise).

**3. newcompanydata.in:** failed (see above).

**4. Vaaya blog, vaaya.ai/blog/mca-master-data (read)**
- Vendor marketing page. Its claims are unverified.
- On mcacdm.nic.in: "the Corporate Data Management portal at mcacdm.nic.in, which the Ministry owns." Its Master Data page "has three exports, Company Master Data, LLP Master Data and Foreign Master Data."
- Export method: "Pick a state and an industrial classification… solve the captcha, and it downloads a CSV. No MCA login is needed, and the page links a metadata file that describes the fields."
- Freshness: the page only says "We checked the page on 19 December 2026." It gives no data as-of date.
- Limits: none stated for the export. The "up to 100 a call" figure refers to Vaaya's agent, not MCA.
- data.gov.in: not mentioned anywhere on the page.
- Record-level fields (from the MCA portal, not the export): CIN, status, capital, incorporation date, address, directors and DINs, charges.
- The page says the MCA home page listed "22,23,344 active companies and 5,49,464 active LLPs as of 30 November 2026."

**5. CapitalScope, /sources (read)**
- Lists one data.gov.in resource: "One all-India resource, 'Registrars of Companies (RoC)-wise Company Master Data' (resource 4dbe5667-7b6b-41d7-82af-211562424d9a)."
- Coverage: "every company, LLP and foreign company registered with MCA." Identifiers: "CIN, LLPIN or FCRN."
- Freshness: "republished by data.gov.in every few months… Each version runs some weeks behind MCA's own register."
- Version read: "MCA open data published 13 Oct 2026 (registrations to 5 Aug 2026), 37,38,721 records."
- Limit: "the API returns at most 10,000 records per query, so runs read windows of registration dates."
- Licence: Government Open Data License – India. E-mail addresses are not imported.
- No separate LLP resource is named.
- Source URLs: https://www.data.gov.in/catalog/company-master-data (listed here, not fetched).

**6. Apify, publicrows/mca-company-master (read)**
- Describes the data as "the official MCA register (3.7 million records, data.gov.in)."
- Max per query: no maximum is stated. The `limit` input is "Records per API page, 1 to 1,000 (default 100)." It also says "the source answers 1,000 rows in about 3 seconds." This conflicts with CapitalScope's 10,000-per-query figure.
- Freshness: "Each run fetches live from the source." Elsewhere: "Registrations are present through 2026-08-05 at the time of writing; the Ministry refreshes the register roughly monthly."
- LLP: "Look up any Indian company or LLP by CIN or registered name," and the `cins` input accepts "CINs or LLPINs." It describes one register, not a separate LLP dataset.
- Pricing is stated two ways: "from $14.40 / 1,000 companies" and "$0.0025 each ($2.50 per 1,000)."

**Answers to the two priority questions**
- **Registrations after November 2023 in data.gov.in:** Yes, according to two third-party pages, not data.gov.in itself. CapitalScope says the version published 13 Oct 2026 has "registrations to 5 Aug 2026." Apify says the register "currently runs to 5 August 2026." Apify's sample filter also covers 2026-07-28 to 2026-08-05. I did not fetch data.gov.in, so this is unverified there. The Dataful aggregates (MCA website, not data.gov.in) also run to 2026.
- **Separate LLP master data resource ID on data.gov.in:** None found. The one data.gov.in resource named (4dbe5667-7b6b-41d7-82af-211562424d9a) covers companies, LLPs and foreign companies together. The separate "LLP Master Data" export is described only on mcacdm.nic.in (Vaaya), with no ID.

**Not fetched:** the data.gov.in pages (https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data and https://www.data.gov.in/catalog/company-master-data), as they are on a different host. Checking the resource ID and its latest registration date directly on data.gov.in would settle the November 2023 question.
