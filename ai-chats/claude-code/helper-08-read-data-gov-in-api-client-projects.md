# Helper 8: Read data.gov.in API client projects

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:33:02 IST to 29 December 2026, 11:33:49 IST |
| Contains | 6 tool calls |
| Agent ID | `agent-a5aaf9fe24806308b` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:33:02 IST

Fetch these about data.gov.in's company master data API. Report verbatim field names, filter syntax, resource ID, sample responses, key registration steps, limits, whether LLPs/LLPINs are found, listing status field name, and any reported problems: timeouts, IP/geographic blocking outside India, stale data, exact-match quirks. Do NOT reproduce any API key.
1. https://github.com/retiredbatmanforsale/mca-company-lookup-poc
2. https://github.com/itxkarthik/jobhunt/issues/26
3. https://github.com/shrinivas-sn/india-company-master-api
4. https://github.com/Rohitmishra-coder/CIN-Scope
5. https://apify.com/nexgendata/ogd-india-companies-registry
6. https://econabhishek.github.io/datagovindia
State which failed.

<details>
<summary>Tool call 1 · WebFetch: https://github.com/retiredbatmanforsale/mca-company-lookup-poc · 11:33:04</summary>

**url:** `https://github.com/retiredbatmanforsale/mca-company-lookup-poc`

**prompt:**

```text
Report verbatim: the data.gov.in resource ID, every field name listed (exact spelling), filter syntax (e.g. filters[...] parameters), sample API response JSON (field values may be redacted, but keep field names), registration steps for the API key (describe steps, never reproduce any key), rate or record limits, whether LLP / LLPIN records are included, the field name that shows listing status (e.g. listed/unlisted or similar), and any reported problems: timeouts, IP or geographic blocking outside India, stale data, exact-match quirks. Do not reproduce any API key. Note any section that is absent.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://github.com/itxkarthik/jobhunt/issues/26 · 11:33:05</summary>

**url:** `https://github.com/itxkarthik/jobhunt/issues/26`

**prompt:**

```text
Report verbatim: the data.gov.in resource ID, every field name mentioned (exact spelling), filter syntax, sample API response, registration steps for the API key (describe, never reproduce any key), rate or record limits, whether LLP / LLPIN records are included, the field name for listing status, and any reported problems: timeouts, IP or geographic blocking outside India, stale data, exact-match quirks. Do not reproduce any API key. Note any section that is absent.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://github.com/shrinivas-sn/india-company-master-api · 11:33:06</summary>

**url:** `https://github.com/shrinivas-sn/india-company-master-api`

**prompt:**

```text
Report verbatim: the data.gov.in resource ID, every field name listed (exact spelling), filter syntax (e.g. filters[...] parameters), sample API response JSON (keep field names), registration steps for the API key (describe, never reproduce any key), rate or record limits, whether LLP / LLPIN records are included, the field name that shows listing status, and any reported problems: timeouts, IP or geographic blocking outside India, stale data, exact-match quirks. Do not reproduce any API key. Note any section that is absent.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://github.com/Rohitmishra-coder/CIN-Scope · 11:33:07</summary>

**url:** `https://github.com/Rohitmishra-coder/CIN-Scope`

**prompt:**

```text
Report verbatim: the data.gov.in resource ID, every field name listed (exact spelling), filter syntax (e.g. filters[...] parameters), sample API response JSON (keep field names), registration steps for the API key (describe, never reproduce any key), rate or record limits, whether LLP / LLPIN records are included, the field name that shows listing status, and any reported problems: timeouts, IP or geographic blocking outside India, stale data, exact-match quirks. Do not reproduce any API key. Note any section that is absent.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://apify.com/nexgendata/ogd-india-companies-registry · 11:33:07</summary>

**url:** `https://apify.com/nexgendata/ogd-india-companies-registry`

**prompt:**

```text
Report verbatim: the data.gov.in resource ID if mentioned, every field name listed (exact spelling), filter syntax, sample response, registration steps for any API key (describe, never reproduce any key), rate or record limits, whether LLP / LLPIN records are included, the field name for listing status, and any reported problems: timeouts, IP or geographic blocking outside India, stale data, exact-match quirks. Do not reproduce any API key. Note any section that is absent.
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://econabhishek.github.io/datagovindia · 11:33:08</summary>

**url:** `https://econabhishek.github.io/datagovindia`

**prompt:**

```text
Report verbatim: the data.gov.in resource ID, every field name listed (exact spelling), filter syntax (e.g. filters[...] parameters), sample API response JSON (keep field names), registration steps for the API key (describe, never reproduce any key), rate or record limits, whether LLP / LLPIN records are included, the field name that shows listing status, and any reported problems: timeouts, IP or geographic blocking outside India, stale data, exact-match quirks. Do not reproduce any API key. Note any section that is absent.
```

</details>

<details>
<summary>Output of tool call 1 · 11:33:12</summary>

```text
Fetched https://github.com/retiredbatmanforsale/mca-company-lookup-poc from a non-preapproved source (HTTP 200 OK, text/html, 15486 characters).
<fetched-web-content>
                                                       GitHub - retiredbatmanforsale/mca-company-lookup-poc: Look up Indian companies by CIN using MCA master data via data.gov.in (Python, stdlib only) · GitHub                                                           

[Skip to content](#start-of-content)   

  

     

Navigation Menu
---------------

[](/)

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Fretiredbatmanforsale%2Fmca-company-lookup-poc)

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

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Fretiredbatmanforsale%2Fmca-company-lookup-poc)

[Sign up](/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E&source=header-repo&source_repo=retiredbatmanforsale%2Fmca-company-lookup-poc)

Appearance settings

You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert

            

1.  [retiredbatmanforsale](/retiredbatmanforsale)
2.  [mca-company-lookup-poc](/retiredbatmanforsale/mca-company-lookup-poc)

Repository navigation
---------------------

*   [Code](/retiredbatmanforsale/mca-company-lookup-poc)
*   [Issues](/retiredbatmanforsale/mca-company-lookup-poc/issues)
*   [Pull requests](/retiredbatmanforsale/mca-company-lookup-poc/pulls)
*   [Actions](/retiredbatmanforsale/mca-company-lookup-poc/actions)
*   [Projects](/retiredbatmanforsale/mca-company-lookup-poc/projects)
*   [Security and quality](/retiredbatmanforsale/mca-company-lookup-poc/security)
*   [Insights](/retiredbatmanforsale/mca-company-lookup-poc/pulse)

More items

 [](/retiredbatmanforsale/mca-company-lookup-poc)

![retiredbatmanforsale](https://avatars.githubusercontent.com/u/195813695?s=60&v=4)

**[mca-company-lookup-poc](/retiredbatmanforsale/mca-company-lookup-poc)**

Public

*   [Notifications](/login?return_to=%2Fretiredbatmanforsale%2Fmca-company-lookup-poc)You must be signed in to change notification settings
*   [Fork0 (0)](/login?return_to=%2Fretiredbatmanforsale%2Fmca-company-lookup-poc)
*   [Star0 (0)](/login?return_to=%2Fretiredbatmanforsale%2Fmca-company-lookup-poc)You must be signed in to star a repository

About
-----

Look up Indian companies by CIN using MCA master data via data.gov.in (Python, stdlib only)

### Resources

[Readme](#readme-ov-file)

[MIT license](#MIT-1-ov-file)

[Activity](/retiredbatmanforsale/mca-company-lookup-poc/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/retiredbatmanforsale/mca-company-lookup-poc/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2Fretiredbatmanforsale%2Fmca-company-lookup-poc&report=retiredbatmanforsale+%28user%29)

main

[Branches](/retiredbatmanforsale/mca-company-lookup-poc/branches)[Tags](/retiredbatmanforsale/mca-company-lookup-poc/tags)

[](/retiredbatmanforsale/mca-company-lookup-poc/branches)[](/retiredbatmanforsale/mca-company-lookup-poc/tags)

Go to file

Code

Open more actions menu

Latest commit
-------------

History
-------

[2 Commits](/retiredbatmanforsale/mca-company-lookup-poc/commits/main/)

[](/retiredbatmanforsale/mca-company-lookup-poc/commits/main/)2 Commits

Folders and files
-----------------

Name

Name

Last commit message

Last commit date

[.env.example](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/.env.example ".env.example")

[.env.example](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/.env.example ".env.example")

[.gitignore](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/.gitignore ".gitignore")

[.gitignore](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/.gitignore ".gitignore")

[LICENSE](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/LICENSE "LICENSE")

[LICENSE](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/LICENSE "LICENSE")

[README.md](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/README.md "README.md")

[README.md](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/README.md "README.md")

[mca\_poc.py](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/mca_poc.py "mca_poc.py")

[mca\_poc.py](/retiredbatmanforsale/mca-company-lookup-poc/blob/main/mca_poc.py "mca_poc.py")

View all files

Repository files navigation
---------------------------

*   [README](#)
*   [MIT license](#)

More items

MCA Company Master Data PoC (via data.gov.in)
=============================================

[](#mca-company-master-data-poc-via-datagovin)

Look up any Indian company by **CIN** using official Ministry of Corporate Affairs (MCA) data, published on the Open Government Data Platform India ([data.gov.in](https://data.gov.in)).

*   Python 3.8+, standard library only (nothing to install)
*   Free, self-serve API key
*   About 3.7 million companies, refreshed periodically by MCA

Data source
-----------

[](#data-source)

| Platform | Open Government Data Platform India (data.gov.in), NIC / MeitY |
| Dataset | Registrars of Companies (RoC)-wise Company Master Data, published by MCA |
| Resource ID | `4dbe5667-7b6b-41d7-82af-211562424d9a` |
| Endpoint | `GET https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a` |
| Auth | API key as a query parameter (`api-key=...`) |
| License | [Government Open Data License - India](https://data.gov.in/government-open-data-license-india) |

This is a periodic snapshot of the MCA register, not a real-time feed. Directors (DIN), charges, filings and financials are not part of this dataset.

Setup
-----

[](#setup)

1.  Sign up at [data.gov.in](https://data.gov.in), then go to **My Account > Generate API key**.
2.  Clone this repo and create your `.env`:
    
    git clone https://github.com/retiredbatmanforsale/mca-company-lookup-poc.git && cd mca-company-lookup-poc
    cp .env.example .env
    # edit .env and set DATA\_GOV\_IN\_API\_KEY=<your key>
    
3.  Check the connection:
    
    python3 mca\_poc.py probe
    

Without a key the script falls back to data.gov.in's public sample key, which is capped at 10 records and is often rate-limited (HTTP 429). Use your own key.

Usage
-----

[](#usage)

python3 mca\_poc.py probe                          # dataset title, record count, field list
python3 mca\_poc.py cin <CIN\>                      # exact lookup by CIN
python3 mca\_poc.py name "EXACT REGISTERED NAME"   # exact lookup by company name
python3 mca\_poc.py cin <CIN\> --save               # also write output/\*.csv and \*.json
python3 mca\_poc.py dump --limit 1000              # save N records to output/
python3 mca\_poc.py name infosys --csv master.csv  # partial-name search on a downloaded CSV

Example
-------

[](#example)

    $ python3 mca_poc.py cin U58201HR2025PTC128914
    [info] filters[CIN]=U58201HR2025PTC128914  (0.27s, total=1)
    
    --- record 1 ---
      CIN                             : U58201HR2025PTC128914
      CompanyName                     : LEX AI TECHNOLOGIES PRIVATE LIMITED
      CompanyROCcode                  : ROC Delhi
      CompanyCategory                 : Company limited by shares
      CompanySubCategory              : Non-government company
      CompanyClass                    : Private
      AuthorizedCapital               : 1500000.00
      PaidupCapital                   : 100000.00
      CompanyRegistrationdate_date    : 2025-02-25
      Registered_Office_Address       : ...,Gurgaon,Haryana,122002-India
      Listingstatus                   : Unlisted
      CompanyStatus                   : Active
      CompanyStateCode                : haryana
      ...
    

Raw API call
------------

[](#raw-api-call)

curl -G "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a" \\
  --data-urlencode "api-key=$DATA\_GOV\_IN\_API\_KEY" \\
  --data-urlencode "format=json" \\
  --data-urlencode "limit=10" \\
  --data-urlencode "filters\[CIN\]=U58201HR2025PTC128914"

Response shape:

{
  "title": "Registrars of Companies (RoC)-wise Company Master Data",
  "total": 1,
  "count": 1,
  "field": \[{"id": "CIN", "name": "CIN", "type": "keyword"}, "..."\],
  "records": \[{"CIN": "U58201HR2025PTC128914", "CompanyName": "...", "CompanyStatus": "Active", "...": "..."}\]
}

Fields returned
---------------

[](#fields-returned)

`CIN`, `CompanyName`, `CompanyROCcode`, `CompanyCategory`, `CompanySubCategory`, `CompanyClass`, `AuthorizedCapital`, `PaidupCapital`, `CompanyRegistrationdate_date`, `Registered_Office_Address`, `Listingstatus`, `CompanyStatus`, `CompanyStateCode`, `CompanyIndian/Foreign Company`, `nic_code`, `CompanyIndustrialClassification`

Notes and limits
----------------

[](#notes-and-limits)

*   API filters are exact match only. For partial name search, download the dataset CSV from data.gov.in and use `--csv`.
*   Field IDs are case-sensitive in the API (`CIN`, `CompanyName`). The script detects them automatically from the response.
*   For real-time MCA data (directors, charges, filings), use MCA's partner API gateway, which requires formal onboarding with MCA.

License
-------

[](#license)

Code: MIT. Data: Government Open Data License - India, source MCA via data.gov.in.

About
-----

Look up Indian companies by CIN using MCA master data via data.gov.in (Python, stdlib only)

### Resources

[Readme](#readme-ov-file)

[MIT license](#MIT-1-ov-file)

[Activity](/retiredbatmanforsale/mca-company-lookup-poc/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/retiredbatmanforsale/mca-company-lookup-poc/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2Fretiredbatmanforsale%2Fmca-company-lookup-poc&report=retiredbatmanforsale+%28user%29)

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
<summary>Output of tool call 3 · 11:33:13</summary>

```text
Fetched https://github.com/shrinivas-sn/india-company-master-api from a non-preapproved source (HTTP 200 OK, text/html, 16024 characters).
<fetched-web-content>
                                                       GitHub - shrinivas-sn/india-company-master-api · GitHub                                                           

[Skip to content](#start-of-content)   

  

     

Navigation Menu
---------------

[](/)

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Fshrinivas-sn%2Findia-company-master-api)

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

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Fshrinivas-sn%2Findia-company-master-api)

[Sign up](/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E&source=header-repo&source_repo=shrinivas-sn%2Findia-company-master-api)

Appearance settings

You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert

            

1.  [shrinivas-sn](/shrinivas-sn)
2.  [india-company-master-api](/shrinivas-sn/india-company-master-api)

Repository navigation
---------------------

*   [Code](/shrinivas-sn/india-company-master-api)
*   [Issues](/shrinivas-sn/india-company-master-api/issues)
*   [Pull requests](/shrinivas-sn/india-company-master-api/pulls)
*   [Actions](/shrinivas-sn/india-company-master-api/actions)
*   [Projects](/shrinivas-sn/india-company-master-api/projects)
*   [Security and quality](/shrinivas-sn/india-company-master-api/security)
*   [Insights](/shrinivas-sn/india-company-master-api/pulse)

More items

 [](/shrinivas-sn/india-company-master-api)

![shrinivas-sn](https://avatars.githubusercontent.com/u/211715583?s=60&v=4)

**[india-company-master-api](/shrinivas-sn/india-company-master-api)**

Public

*   [Notifications](/login?return_to=%2Fshrinivas-sn%2Findia-company-master-api)You must be signed in to change notification settings
*   [Fork0 (0)](/login?return_to=%2Fshrinivas-sn%2Findia-company-master-api)
*   [Star0 (0)](/login?return_to=%2Fshrinivas-sn%2Findia-company-master-api)You must be signed in to star a repository

About
-----

[india-company-master-api.vercel.app](https://india-company-master-api.vercel.app)

### Resources

[Readme](#readme-ov-file)

[MIT license](#MIT-1-ov-file)

[Activity](/shrinivas-sn/india-company-master-api/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/shrinivas-sn/india-company-master-api/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2Fshrinivas-sn%2Findia-company-master-api&report=shrinivas-sn+%28user%29)

main

[Branches](/shrinivas-sn/india-company-master-api/branches)[Tags](/shrinivas-sn/india-company-master-api/tags)

[](/shrinivas-sn/india-company-master-api/branches)[](/shrinivas-sn/india-company-master-api/tags)

Go to file

Code

Open more actions menu

Latest commit
-------------

History
-------

[20 Commits](/shrinivas-sn/india-company-master-api/commits/main/)

[](/shrinivas-sn/india-company-master-api/commits/main/)20 Commits

Folders and files
-----------------

Name

Name

Last commit message

Last commit date

[.github/workflows](/shrinivas-sn/india-company-master-api/tree/main/.github/workflows "This path skips through empty directories")

[.github/workflows](/shrinivas-sn/india-company-master-api/tree/main/.github/workflows "This path skips through empty directories")

[DOCS](/shrinivas-sn/india-company-master-api/tree/main/DOCS "DOCS")

[DOCS](/shrinivas-sn/india-company-master-api/tree/main/DOCS "DOCS")

[api](/shrinivas-sn/india-company-master-api/tree/main/api "api")

[api](/shrinivas-sn/india-company-master-api/tree/main/api "api")

[backend](/shrinivas-sn/india-company-master-api/tree/main/backend "backend")

[backend](/shrinivas-sn/india-company-master-api/tree/main/backend "backend")

[frontend](/shrinivas-sn/india-company-master-api/tree/main/frontend "frontend")

[frontend](/shrinivas-sn/india-company-master-api/tree/main/frontend "frontend")

[seo](/shrinivas-sn/india-company-master-api/tree/main/seo "seo")

[seo](/shrinivas-sn/india-company-master-api/tree/main/seo "seo")

[.env.example](/shrinivas-sn/india-company-master-api/blob/main/.env.example ".env.example")

[.env.example](/shrinivas-sn/india-company-master-api/blob/main/.env.example ".env.example")

[.gitignore](/shrinivas-sn/india-company-master-api/blob/main/.gitignore ".gitignore")

[.gitignore](/shrinivas-sn/india-company-master-api/blob/main/.gitignore ".gitignore")

[LICENSE](/shrinivas-sn/india-company-master-api/blob/main/LICENSE "LICENSE")

[LICENSE](/shrinivas-sn/india-company-master-api/blob/main/LICENSE "LICENSE")

[README.md](/shrinivas-sn/india-company-master-api/blob/main/README.md "README.md")

[README.md](/shrinivas-sn/india-company-master-api/blob/main/README.md "README.md")

[api.json](/shrinivas-sn/india-company-master-api/blob/main/api.json "api.json")

[api.json](/shrinivas-sn/india-company-master-api/blob/main/api.json "api.json")

[package-lock.json](/shrinivas-sn/india-company-master-api/blob/main/package-lock.json "package-lock.json")

[package-lock.json](/shrinivas-sn/india-company-master-api/blob/main/package-lock.json "package-lock.json")

[package.json](/shrinivas-sn/india-company-master-api/blob/main/package.json "package.json")

[package.json](/shrinivas-sn/india-company-master-api/blob/main/package.json "package.json")

[vercel.json](/shrinivas-sn/india-company-master-api/blob/main/vercel.json "vercel.json")

[vercel.json](/shrinivas-sn/india-company-master-api/blob/main/vercel.json "vercel.json")

View all files

Repository files navigation
---------------------------

*   [README](#)
*   [MIT license](#)

More items

India Company Master Data (MCA) Lookup API
==========================================

[](#india-company-master-data-mca-lookup-api)

Free, keyless, CORS-enabled REST API serving Ministry of Corporate Affairs (MCA) company master records — look up a registered Indian company by 21-character CIN, search by company name prefix, browse by state with cursor pagination, and inspect precomputed state counts.

Attribution & Licence
---------------------

[](#attribution--licence)

Data: Ministry of Corporate Affairs via data.gov.in, Government Open Data License - India.

Source resource: [Registrars of Companies (RoC)-wise Company Master Data](https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data) (`4dbe5667-7b6b-41d7-82af-211562424d9a`).

No Personal Data Rule
---------------------

[](#no-personal-data-rule)

Director names, Director Identification Numbers (DINs), and email addresses from MCA21 are **never** collected, stored, or exposed by this API. Only public corporate registry fields (CIN, company name, ROC, category, class, capital, registration date, registered office address, listing/company status, state code, NIC code, and industrial classification) are served.

Monthly Refresh & Data Lag
--------------------------

[](#monthly-refresh--data-lag)

*   Scheduled monthly refresh runs on the 3rd of each month at `05:17 UTC` (`.github/workflows/monthly-ingest.yml`), upserting only new or changed rows in batches of 500 within an 8,000,000-write safety cap.
*   At research time (`2026-12-12`), the upstream `data.gov.in` resource carried `updated_date` **13/10/2026** (3,738,721 rows total, newest incorporation observed 30/12/2025). Fresh incorporations appear only after MCA updates the `data.gov.in` dataset.

Endpoints
---------

[](#endpoints)

| Method & Path | Description | Limits & Validation |

| `GET /v1/company/{cin}` | Exact lookup by 21-char CIN or LLPIN (`ACQ-3882`) | Must match the CIN pattern `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$` or `^[A-Z]{3}-[0-9]{4}$` (400 if malformed, 404 if absent) |
| `GET /v1/search?name={prefix}` | Case-insensitive company name prefix search | `name` ≥ 3 characters; `limit` default 20, max 50; cursor pagination via `cursor` |
| `GET /v1/companies?state={state}` | Cursor-paged company list for one lower-case state | `state` required (`odisha`, `puducherry` and `chhattisgarh` also accepted); a page may hold fewer than `limit` rows, so follow `next_cursor` until it is null; `limit` default 20, max 50; no other filters in v1 |
| `GET /v1/stats/state` | Precomputed company counts per state | Reads only `state_counts` |
| `GET /meta` | Dataset `source_updated_date`, `row_count`, `ingested_at`, attribution, licence | — |
| `GET /health` | Service health check | `Cache-Control: no-store` |

Rate limits and retries
-----------------------

[](#rate-limits-and-retries)

No API key or signup required. Each IP can make **100 requests per 15 minutes**; answers served from the CDN cache do not count.

*   Responses carry `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset` (cached ones may show old values).
*   Over the limit: HTTP 429, `error.code` `RATE_LIMITED`, `error.retry_after_seconds` and `Retry-After`. Wait, then continue from the same cursor.
*   Bulk reading: use `limit=50`, follow `meta.next_cursor` one request at a time, and keep what you already have.
*   HTTP 503 `DB_UNAVAILABLE`: retry after `Retry-After` seconds.

Local Development
-----------------

[](#local-development)

npm --prefix backend install
npm test
node backend/scripts/ingest.js --fixture backend/test/fixtures/companies.json
npm start

Built by
--------

[](#built-by)

Built and maintained by [Shrinivas Nemagoudar](https://www.shrinivasn.com/) ([GitHub](https://github.com/shrinivas-sn)). Why this API exists, and how to report a bug, a data error or a feature request: [About page](https://india-company-master-api.vercel.app/about). More free India data APIs by Shrinivas Nemagoudar: [37 more on the About page](https://india-company-master-api.vercel.app/about#more-apis).

About
-----

[india-company-master-api.vercel.app](https://india-company-master-api.vercel.app)

### Resources

[Readme](#readme-ov-file)

[MIT license](#MIT-1-ov-file)

[Activity](/shrinivas-sn/india-company-master-api/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/shrinivas-sn/india-company-master-api/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2Fshrinivas-sn%2Findia-company-master-api&report=shrinivas-sn+%28user%29)

Releases
--------

Packages
--------

Used by
-------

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
<summary>Output of tool call 5 · 11:33:13</summary>

````text
Fetched https://apify.com/nexgendata/ogd-india-companies-registry from a non-preapproved source (HTTP 200 OK, text/markdown, 15551 characters).
<fetched-web-content>
# India MCA Company Lookup — CIN & Registry Data API (`nexgendata/ogd-india-companies-registry`) Actor

India Ministry of Corporate Affairs (MCA) company master data via data.gov.in OGD: CIN, company name, ROC, category, capital, registration date, registered office, listing status and NIC industry. Filter by CIN list, incorporation date range or industry code. For B2B prospecting, KYC, due diligence.

- **URL**: https://apify.com/nexgendata/ogd-india-companies-registry.md
- **Developed by:** [NexGenData](https://apify.com/nexgendata) (community)
- **Category:** Get company registries & filings
- **Actor type:** AI tools
- **Features:** Limited permissions
- **Stats:** 44 total users, 0 monthly users, 100.0% runs succeeded, 0 bookmarks
- **User rating**: No ratings yet

## Pricing

from $50.00 / 1,000 companies

This Actor is paid per event. You are not charged for the Apify platform usage, but only a fixed price for specific events.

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

## India MCA Company Lookup

India MCA Company Lookup is a NexGenData tool on Apify that returns company records with CIN, ROC, capital, status and registered office from the MCA master data on India's Open Government Data platform.

**No API key needed.** A shared key pool is built in (100 records per request; keys rotate automatically if one is throttled). Pass your own data.gov.in key as `api_key` only if you want dedicated throughput.

India MCA company registry records — CIN, ROC, category, capital and master data.

> Factual public records — assembled for research and monitoring.

### 📊 Sample Output

![6 real rows delivered by India MCA Company Lookup — CIN & Registry Data API — run 6EakDs0FNCWrcQNHx on build 0.0.21](https://api.apify.com/v2/key-value-stores/8gLgXMBveEI1tTz1z/records/ogd-india-companies-registry-sample)

| `cin` | `company_name` | `roc_code` | `registration_date` | `company_status` | `industrial_classification` |
|---|---|---|---|---|---|
| ABD-0345 | Titan Winners Fund Management LLP | ROC Haryana | 2023-02-10 | Active | Finance |
| U52100HR2015OPC056314 | COVEY RETAIL (OPC) PRIVATE LIMITED | ROC Delhi | 2015-08-06 | Strike Off | Trading |
| U51909DL2019PTC351212 | ABSENTIA TRADERS PRIVATE LIMITED | ROC Delhi | 2019-06-11 | Active | Trading |
| U51909DL2019PTC351862 | ZEBBOI CERAMICS PRIVATE LIMITED | ROC Delhi | 2019-06-26 | Active | Trading |
| U51909DL2019PTC351870 | NISHAD OVERSEAS PRIVATE LIMITED | ROC Delhi | 2019-06-26 | Active | Trading |
| U51909DL2019PTC351879 | HIGH SPIRIT TRADING VENTURES PRIVATE LIMITED | ROC Delhi | 2019-06-26 | Active | Trading |

Real rows from run `6EakDs0FNCWrcQNHx` on build 0.0.21 (2026-09-25), unedited apart from masked emails/phones and shortened long text; fields the source does not publish are empty.

### ⚙ Sample inputs

This is the Store example input — the same input Apify's automated check runs — so it is proven to return rows on the current build. Paste it into the input form, or send it through the API, CLI or a schedule:

```json
{
  "company_name_contains": "INFRAPROP",
  "max_results": 50,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
```

### 🔧 Input reference

| Field | Type | Default | What it does |
|---|---|---|---|
| `company_name_contains` | string | `""` | Substring match on company name (case-insensitive). |
| `company_names` | array | `[]` | Optional list of company name parts. Each entry runs exactly like `company_name_contains` and returns the same records, charged the same per record, as a run of its own. |
| `roc` | string | `""` | Registrar of Companies office (e.g. 'ROC Delhi', 'ROC Mumbai'). |
| `state` | string | `""` | Substring match on registered address (state name). |
| `cins` | array | `[]` | Only these CINs. While data.gov.in is down, only companies in the monthly MCA registers read can be found. |
| `incorporated_after` | string |  | YYYY-MM-DD: only companies registered on or after this date (new incorporations); the monthly registers are read back to this month, up to 12 months. |
| `incorporated_before` | string |  | YYYY-MM-DD: only companies registered on or before this date. |
| `industry_code` | string |  | NIC activity code or its first digits (e.g. `62` computer programming). |
| `max_results` | integer | `25` | Maximum company records. |
| `api_key` | string |  | Optional. Your own data.gov.in API key. Leave blank and the actor uses a built-in shared key pool (100 records per request, keys rotate automatically if one is throttled). Supply… |
| `proxyConfiguration` | object | `{"useApifyProxy": false}` | Apify proxy (optional). |

### 🧾 JSON sample record

One real record from run `6EakDs0FNCWrcQNHx` (emails/phones masked, long text shortened):

```json
{
  "cin": "ABD-0345",
  "company_name": "Titan Winners Fund Management LLP",
  "roc_code": "ROC Haryana",
  "category": "",
  "subcategory": "",
  "company_class": "",
  "authorized_capital": "",
  "paidup_capital": "",
  "registration_date": "2023-02-10",
  "address": "3rd Floor, M3M Urbana Business Park, North Tower and Part of South Tower,sector 67,Bhondsi,Gurgaon,Haryana,India-122102",
  "listing_status": "",
  "company_status": "Active",
  "state_code": "haryana",
  "indian_or_foreign": "",
  "nic_code": "",
  "industrial_classification": "Finance",
  "scraped_at": "2026-09-25T00:18:28.054517Z"
}
```

### 💰 Pricing

| Event | Price (USD) | When it is charged |
|---|---|---|
| Actor Start (`apify-actor-start`) | $0.01 | Charged when the Actor starts running. Number of events charged depends on Actor memory (one event per GB, minimum one event). |
| Company (`apify-default-dataset-item`) | $0.05 | Single Indian company master record (CIN, capital, address, status, industry). |

Pay-per-event: you pay only for what the run delivers. A run that delivers nothing bills no result events (only the actor-start event, when the actor defines one). Example: a run that delivers 100 results costs 100 × $0.05 = $5.00 plus the start fee.

### 🔗 Related Actors

More from the NexGenData **India & South Asia** family:

- [MCA India Company Registry — CIN & Master Data](https://apify.com/nexgendata/mca-company-registry?fpr=2ayu9b)
- [NSE India Company Announcements Scraper](https://apify.com/nexgendata/nse-bse-announcements?fpr=2ayu9b)
- [NSE India Stock Screener — NIFTY 50 Data API](https://apify.com/nexgendata/nse-india-stock-screener?fpr=2ayu9b)
- [Colombo CSE Stock Screener — Sri Lanka Data API](https://apify.com/nexgendata/sri-lanka-cse-market-data?fpr=2ayu9b)

8 more in this family on the [NexGenData Store page](https://apify.com/nexgendata?fpr=2ayu9b).

### 📊 What you get

Clean JSON, one record per company (full output has 17 fields):

- `cin` — Cin
- `company_name` — Company name
- `roc_code` — Roc code
- `category` — Category
- `subcategory` — Subcategory
- `company_class` — Company class
- `authorized_capital` — Authorized capital
- `paidup_capital` — Paidup capital
- `registration_date` — Registration date
- `address` — Address

**Pricing:** $0.05 per company (Pay-Per-Event) — about **20 companies per $1**.

### 🤖 Use with AI agents

Point Claude, the OpenAI Agents SDK, an n8n flow or any MCP-aware client at it and pull official records on demand.

**Sample agent prompt:**

```
Look up Indian companies with 'Infosys' in the name and return CIN, status, registration date and paid-up capital.
```

**Agentic payments (x402):** Supports agentic payment via x402 — agents can call this actor with USDC, no API key required.

### 🔗 Related regulatory actors

**Company records across jurisdictions:**

[Delaware](https://apify.com/nexgendata/delaware-corporations-search-scraper) · [US State Filings](https://apify.com/nexgendata/business-registration-lookup) · [GLEIF LEI](https://apify.com/nexgendata/gleif-lei-entity-resolution) · [UK PSC](https://apify.com/nexgendata/uk-psc-beneficial-ownership) · [HK Registry](https://apify.com/nexgendata/hk-companies-registry) · [Taiwan MOEA](https://apify.com/nexgendata/taiwan-moea-company-registry)

**Government data & filings:** [Federal Register](https://apify.com/nexgendata/federal-register-rules-scraper) · [Treasury Auctions](https://apify.com/nexgendata/us-treasury-auction-results) · [Treasury Yields](https://apify.com/nexgendata/treasury-yields-bonds) · [FEC Expenditures](https://apify.com/nexgendata/fec-independent-expenditures-scraper) · [FEC Contributions](https://apify.com/nexgendata/fec-campaign-finance-intelligence) · [IRS 990](https://apify.com/nexgendata/irs-990-nonprofit-explorer-scraper) · [Nonprofit 990 Records](https://apify.com/nexgendata/nonprofit-irs-990-intelligence)

***

*Public official records and enforcement data, assembled for research and monitoring.*

# Actor input Schema

## `company_name_contains` (type: `string`):

Substring match on company name (case-insensitive).

## `company_names` (type: `array`):

Optional list of company name parts. Each entry is searched exactly like 'Company name filter' (same other settings, the same maximum results per entry) and returns the same records, charged the same per record, as a run of its own. Leave empty to use the single field.

## `roc` (type: `string`):

Registrar of Companies office (e.g. 'ROC Delhi', 'ROC Mumbai').

## `state` (type: `string`):

Substring match on registered address (state name).

## `cins` (type: `array`):

Only these Corporate Identification Numbers (21 characters each). While data.gov.in is down, only companies in the monthly MCA registers read can be found.

## `incorporated_after` (type: `string`):

Date as YYYY-MM-DD. Only companies registered on or after this date. While data.gov.in is down, the monthly MCA registers are read back to this month (up to 12 months).

## `incorporated_before` (type: `string`):

Date as YYYY-MM-DD. Only companies registered on or before this date.

## `industry_code` (type: `string`):

NIC activity code or its first digits (e.g. 62 for computer programming). Only companies whose activity code starts with it.

## `max_results` (type: `integer`):

Maximum company records.

## `api_key` (type: `string`):

Optional. Your own data.gov.in API key. Leave blank and the actor uses a built-in shared key pool (100 records per request, keys rotate automatically if one is throttled). Supply your own only if you want dedicated throughput.

## `proxyConfiguration` (type: `object`):

Apify proxy (optional).

## Actor input object example

```json
{
  "company_name_contains": "",
  "roc": "",
  "state": "",
  "max_results": 25,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
```

# Actor output Schema

## `results` (type: `string`):

Default dataset of India MCA Company Lookup — CIN & Registry Data API records (20 fields per row: cin, company_name, roc_code, category, subcategory, company_class, authorized_capital, paidup_capital, registration_date, address, listing_status, company_status, state_code, indian_or_foreign, nic_code, industrial_classification…).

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
    "company_name_contains": "",
    "roc": "",
    "state": "",
    "max_results": 25,
    "proxyConfiguration": {
        "useApifyProxy": false
    }
};

// Run the Actor and wait for it to finish
const run = await client.actor("nexgendata/ogd-india-companies-registry").call(input);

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
    "company_name_contains": "",
    "roc": "",
    "state": "",
    "max_results": 25,
    "proxyConfiguration": { "useApifyProxy": False },
}

# Run the Actor and wait for it to finish
run = client.actor("nexgendata/ogd-india-companies-registry").call(run_input=run_input)

# Fetch and print Actor results from the run's dataset (if there are any)
print(f"💾 Check your data here: https://console.apify.com/storage/datasets/{run.default_dataset_id}")
for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item)

# 📚 Want to learn more 📖? Go to → https://docs.apify.com/api/client/python/docs

```

## CLI example

```bash
echo '{
  "company_name_contains": "",
  "roc": "",
  "state": "",
  "max_results": 25,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}' |
apify call nexgendata/ogd-india-companies-registry --silent --output-dataset

```

## MCP server setup

```json
{
    "mcpServers": {
        "apify": {
            "type": "http",
            "url": "https://mcp.apify.com/?tools=actors,docs,nexgendata/ogd-india-companies-registry,apify/web-fetch,apify/web-search"
        }
    }
}
```

The hosted server signs you in with OAuth on first connect, so no API token belongs in this config. Clients without OAuth support can send an `Authorization: Bearer <APIFY_API_TOKEN>` header instead, using a token from API & Integrations in Apify Console (https://console.apify.com/settings/integrations).

## OpenAPI specification

Download the OpenAPI definition: https://api.apify.com/v2/actors/li3bAvs3cQEgLSHGt/builds/l5zbtwTRLVqw1bMbf/openapi.json

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 2 · 11:33:13</summary>

```text
Fetched https://github.com/itxkarthik/jobhunt/issues/26 from a non-preapproved source (HTTP 200 OK, text/html, 14345 characters).
<fetched-web-content>
                                                         sources: Indian company registrations from MCA master data (data.gov.in API) · Issue #26 · itxkarthik/jobhunt · GitHub                                             

[Skip to content](#start-of-content)   

  

     

Navigation Menu
---------------

[](/)

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Fitxkarthik%2Fjobhunt%2Fissues%2F26)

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

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2Fitxkarthik%2Fjobhunt%2Fissues%2F26)

[Sign up](/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E%2Fvoltron%2Fissues_fragments%2Fissue_layout&source=header-repo&source_repo=itxkarthik%2Fjobhunt)

Appearance settings

You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert

               

1.  [itxkarthik](/itxkarthik)
2.  [jobhunt](/itxkarthik/jobhunt)

Repository navigation
---------------------

*   [Code](/itxkarthik/jobhunt)
*   [Issues3 (3)](/itxkarthik/jobhunt/issues)
*   [Pull requests1 (1)](/itxkarthik/jobhunt/pulls)
*   [Actions](/itxkarthik/jobhunt/actions)
*   [Projects](/itxkarthik/jobhunt/projects)
*   [Security and quality](/itxkarthik/jobhunt/security)
*   [Insights](/itxkarthik/jobhunt/pulse)

More items

                                                                                                    [](/itxkarthik/jobhunt)

sources: Indian company registrations from MCA master data (data.gov.in API) #26
================================================================================

[New issue](/login?return_to=https://github.com/itxkarthik/jobhunt/issues/26)

Copy link

[New issue](/login?return_to=https://github.com/itxkarthik/jobhunt/issues/26)

Copy link

Closed

[#31](https://github.com/itxkarthik/jobhunt/pull/31)

Closed

[sources: Indian company registrations from MCA master data (data.gov.in API)](/itxkarthik/jobhunt/issues/26#top)#26

[#31](https://github.com/itxkarthik/jobhunt/pull/31)

Copy link

Labels

[companies](https://github.com/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22companies%22)Startup and company tracking[enhancement](https://github.com/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22enhancement%22)New feature or request[sources](https://github.com/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22sources%22)Job and data sources

Milestone

[

M7.4 Companies and agent tools

](https://github.com/itxkarthik/jobhunt/milestone/5)

Description
-----------

[![@itxkarthik](https://avatars.githubusercontent.com/u/151866143?u=361500f282a0a25210d3758f8a005c0605675b07&v=4&size=48)](https://github.com/itxkarthik)

[itxkarthik](https://github.com/itxkarthik)

opened [on Nov 18, 2026](https://github.com/itxkarthik/jobhunt/issues/26#issue-6475773096)

Issue body actions

India has no free equivalent of Form D. The closest official, legal source is the Ministry of Corporate Affairs company master data on the data.gov.in API.

Findings (checked 2026-11-19)
-----------------------------

*   Dataset "Registrars of Companies (RoC)-wise Company Master Data", resource `4dbe5667-7b6b-41d7-82af-211562424d9a`, updated 2026-10-13.
*   Fields: CIN, CompanyName, CompanyClass, CompanyCategory, AuthorizedCapital, PaidupCapital, CompanyRegistrationdate\_date, CompanyStatus, CompanyStateCode, nic\_code, CompanyIndustrialClassification, Registered\_Office\_Address.
*   Access is through `api.data.gov.in` with a free API key. `www.data.gov.in/robots.txt` disallows crawling the website, so use only the API.
*   Record the licence (Government Open Data License – India) and its attribution terms in the package doc comment once confirmed.
*   Not usable: Startup India publishes only counts. MCA21 filings (PAS-3 and similar) are paid and manual. Inc42, Entrackr and Tracxn terms forbid automated collection; they stay browser links.

Scope
-----

*   `jobhunt companies import mca --since 90d --nic 62,63 --state KA,MH`: active private companies registered recently in IT industry codes, as company leads with country IN, city and state, and the dataset URL as the source.
*   Paid-up capital is stored per import. A large jump between imports is flagged as a _possible_ raise (tag `capital-increase`), never as a confirmed round.
*   The API key comes from config or `JOBHUNT_DATAGOV_API_KEY`, never the command line. The source stays off until a key is set.
*   No personal data: the registered office address stays out of contacts.

Acceptance
----------

*    Offline fixture tests for parsing, the NIC and date filters, and the capital-jump flag.
*    Rate limited, and a repeat run doesn't re-add companies.

Activity
--------

1.  [![](https://avatars.githubusercontent.com/u/151866143?s=64&u=361500f282a0a25210d3758f8a005c0605675b07&v=4)itxkarthik](/itxkarthik)
    
    added this to the [M7.4 Companies and agent tools](https://github.com/itxkarthik/jobhunt/milestone/5) milestone [on Nov 18, 2026](https://github.com/itxkarthik/jobhunt/issues/26#event-36573583810)
    
2.  [![](https://avatars.githubusercontent.com/u/151866143?s=64&u=361500f282a0a25210d3758f8a005c0605675b07&v=4)itxkarthik](/itxkarthik)
    
    added
    
    [enhancement](/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22enhancement%22)New feature or request
    
    [companies](/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22companies%22)Startup and company tracking
    
    [sources](/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22sources%22)Job and data sources
    
    [on Nov 18, 2026](https://github.com/itxkarthik/jobhunt/issues/26#event-36573586998)
    
3.  [![](https://avatars.githubusercontent.com/u/151866143?s=64&u=361500f282a0a25210d3758f8a005c0605675b07&v=4)itxkarthik](/itxkarthik)
    
    added a commit that references this issue [on Nov 19, 2026](https://github.com/itxkarthik/jobhunt/issues/26#event-36663235959)
    
    [
    
    fix(companies): retry HN boards after outages, track every MCA capital
    
    
    
    ](https://github.com/itxkarthik/jobhunt/commit/ec6669e46cf7b0c4ad19dd34f96f83acf7535f14)
    
    ...
    
    [ec6669e](https://github.com/itxkarthik/jobhunt/commit/ec6669e46cf7b0c4ad19dd34f96f83acf7535f14)
    
4.  [![](https://avatars.githubusercontent.com/u/151866143?s=64&u=361500f282a0a25210d3758f8a005c0605675b07&v=4)itxkarthik](/itxkarthik)
    
    closed this as [completed](/itxkarthik/jobhunt/issues?q=is%3Aissue%20state%3Aclosed%20archived%3Afalse%20reason%3Acompleted)in [24a3c1a](https://github.com/itxkarthik/jobhunt/commit/24a3c1aceeb83352a40408034319a8801d0723f5)[on Nov 19, 2026](https://github.com/itxkarthik/jobhunt/issues/26#event-36667492529)
    
5.  [![](https://avatars.githubusercontent.com/u/151866143?s=64&u=361500f282a0a25210d3758f8a005c0605675b07&v=4)itxkarthik](/itxkarthik)
    
    added a commit that references this issue [on Nov 19, 2026](https://github.com/itxkarthik/jobhunt/issues/26#event-36667497861)
    
    [](https://github.com/itxkarthik/jobhunt/commit/2b63581ff81042a16e712454cb2ce4b680da4015)
    
    [](https://github.com/itxkarthik/jobhunt/commit/2b63581ff81042a16e712454cb2ce4b680da4015)
    
    [Merge pull request](https://github.com/itxkarthik/jobhunt/commit/2b63581ff81042a16e712454cb2ce4b680da4015) [#31](https://github.com/itxkarthik/jobhunt/pull/31): companies and agent tools, part 2
    
    ...
    
    [2b63581](https://github.com/itxkarthik/jobhunt/commit/2b63581ff81042a16e712454cb2ce4b680da4015)
    

[Sign up for free](/signup?return_to=https://github.com/itxkarthik/jobhunt/issues/26) **to join this conversation on GitHub.** Already have an account? [Sign in to comment](/login?return_to=https://github.com/itxkarthik/jobhunt/issues/26)

Metadata
--------

Metadata
--------

### Assignees

No one assigned

### Labels

[companies](https://github.com/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22companies%22)Startup and company tracking[enhancement](https://github.com/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22enhancement%22)New feature or request[sources](https://github.com/itxkarthik/jobhunt/issues?q=state%3Aopen%20label%3A%22sources%22)Job and data sources

### Type

No type

### Projects

No projects

### Milestone

*   [
    
    M7.4 Companies and agent tools
    
    ](https://github.com/itxkarthik/jobhunt/milestone/5)

### Relationships

None yet

### Development

No branches or pull requests

Issue actions
-------------

*   ![](https://github.githubassets.com/assets/github-copilot-app-light-15ad5534265eeacd.svg)Open in GitHub Copilot app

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
<summary>Output of tool call 4 · 11:33:13</summary>

```text
Fetched https://github.com/Rohitmishra-coder/CIN-Scope from a non-preapproved source (HTTP 200 OK, text/html, 14603 characters).
<fetched-web-content>
                                                       GitHub - Rohitmishra-coder/CIN-Scope · GitHub                                                           

[Skip to content](#start-of-content)   

  

     

Navigation Menu
---------------

[](/)

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2FRohitmishra-coder%2FCIN-Scope)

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

[Sign in](/login?return_to=https%3A%2F%2Fgithub.com%2FRohitmishra-coder%2FCIN-Scope)

[Sign up](/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E&source=header-repo&source_repo=Rohitmishra-coder%2FCIN-Scope)

Appearance settings

You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert

            

1.  [Rohitmishra-coder](/Rohitmishra-coder)
2.  [CIN-Scope](/Rohitmishra-coder/CIN-Scope)

Repository navigation
---------------------

*   [Code](/Rohitmishra-coder/CIN-Scope)
*   [Issues](/Rohitmishra-coder/CIN-Scope/issues)
*   [Pull requests](/Rohitmishra-coder/CIN-Scope/pulls)
*   [Actions](/Rohitmishra-coder/CIN-Scope/actions)
*   [Projects](/Rohitmishra-coder/CIN-Scope/projects)
*   [Security and quality](/Rohitmishra-coder/CIN-Scope/security)
*   [Insights](/Rohitmishra-coder/CIN-Scope/pulse)

More items

 [](/Rohitmishra-coder/CIN-Scope)

![Rohitmishra-coder](https://avatars.githubusercontent.com/u/81231200?s=60&v=4)

**[CIN-Scope](/Rohitmishra-coder/CIN-Scope)**

Public

*   [Notifications](/login?return_to=%2FRohitmishra-coder%2FCIN-Scope)You must be signed in to change notification settings
*   [Fork0 (0)](/login?return_to=%2FRohitmishra-coder%2FCIN-Scope)
*   [Star0 (0)](/login?return_to=%2FRohitmishra-coder%2FCIN-Scope)You must be signed in to star a repository

About
-----

No description, website, or topics provided.

### Resources

[Readme](#readme-ov-file)

[MIT license](#MIT-1-ov-file)

[Activity](/Rohitmishra-coder/CIN-Scope/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/Rohitmishra-coder/CIN-Scope/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FRohitmishra-coder%2FCIN-Scope&report=Rohitmishra-coder+%28user%29)

main

[Branches](/Rohitmishra-coder/CIN-Scope/branches)[Tags](/Rohitmishra-coder/CIN-Scope/tags)

[](/Rohitmishra-coder/CIN-Scope/branches)[](/Rohitmishra-coder/CIN-Scope/tags)

Go to file

Code

Open more actions menu

Latest commit
-------------

History
-------

[3 Commits](/Rohitmishra-coder/CIN-Scope/commits/main/)

[](/Rohitmishra-coder/CIN-Scope/commits/main/)3 Commits

Folders and files
-----------------

Name

Name

Last commit message

Last commit date

[ai-chats](/Rohitmishra-coder/CIN-Scope/tree/main/ai-chats "ai-chats")

[ai-chats](/Rohitmishra-coder/CIN-Scope/tree/main/ai-chats "ai-chats")

[.env](/Rohitmishra-coder/CIN-Scope/blob/main/.env ".env")

[.env](/Rohitmishra-coder/CIN-Scope/blob/main/.env ".env")

[LICENSE](/Rohitmishra-coder/CIN-Scope/blob/main/LICENSE "LICENSE")

[LICENSE](/Rohitmishra-coder/CIN-Scope/blob/main/LICENSE "LICENSE")

[README.md](/Rohitmishra-coder/CIN-Scope/blob/main/README.md "README.md")

[README.md](/Rohitmishra-coder/CIN-Scope/blob/main/README.md "README.md")

[app.js](/Rohitmishra-coder/CIN-Scope/blob/main/app.js "app.js")

[app.js](/Rohitmishra-coder/CIN-Scope/blob/main/app.js "app.js")

[index.html](/Rohitmishra-coder/CIN-Scope/blob/main/index.html "index.html")

[index.html](/Rohitmishra-coder/CIN-Scope/blob/main/index.html "index.html")

[package-lock.json](/Rohitmishra-coder/CIN-Scope/blob/main/package-lock.json "package-lock.json")

[package-lock.json](/Rohitmishra-coder/CIN-Scope/blob/main/package-lock.json "package-lock.json")

[package.json](/Rohitmishra-coder/CIN-Scope/blob/main/package.json "package.json")

[package.json](/Rohitmishra-coder/CIN-Scope/blob/main/package.json "package.json")

[server.js](/Rohitmishra-coder/CIN-Scope/blob/main/server.js "server.js")

[server.js](/Rohitmishra-coder/CIN-Scope/blob/main/server.js "server.js")

[styles.css](/Rohitmishra-coder/CIN-Scope/blob/main/styles.css "styles.css")

[styles.css](/Rohitmishra-coder/CIN-Scope/blob/main/styles.css "styles.css")

View all files

Repository files navigation
---------------------------

*   [README](#)
*   [MIT license](#)

More items

CINScope — Real Company Search (MCA Open Data)
==============================================

[](#cinscope--real-company-search-mca-open-data)

This version uses the Ministry of Corporate Affairs (MCA) Company Master Data resource published on the Open Government Data (OGD) Platform India.

What this version can do
------------------------

[](#what-this-version-can-do)

*   Search by exact registered company name.
*   Search by CIN or LLPIN.
*   Show company name, CIN/LLPIN, status, incorporation date, state, ROC, company class/category, listing status, NIC code, authorised capital, paid-up capital and registered office address when those fields are present in the source record.
*   Open a company profile.
*   Export returned search results as CSV.
*   Keep the data.gov.in API key on the server, not in browser JavaScript.

Important search limitation
---------------------------

[](#important-search-limitation)

The configured government resource supports exact field filters. It does not provide fuzzy or partial company-name matching through this endpoint. Therefore a search for `Jio` may not return `RELIANCE JIO INFOCOMM LIMITED`; use the exact registered legal name instead.

To support keyword/partial search such as `Jio`, CIN Scope needs a separately indexed copy of the full dataset or a provider/API that explicitly supports fuzzy name matching. Do not mistake an exact-name search for fuzzy search.

Data limitations
----------------

[](#data-limitations)

The selected MCA master-data dataset does **not** contain director names, beneficial owners, shareholder lists, shareholding percentages or full financial statements. It contains master-data fields such as status, registration date, state, ROC, registered office, authorised capital and paid-up capital. This application does not invent missing information.

For additional official information, use MCA's own Company/LLP Master Data and View Public Documents services. Public documents may require login and payment.

Requirements
------------

[](#requirements)

*   Node.js 18 or newer
*   A free data.gov.in account and API key

Setup
-----

[](#setup)

1.  Download/extract this project.
    
2.  Open a terminal in the project folder.
    
3.  Open `.env` and replace `PASTE_YOUR_API_KEY_HERE` with your own API key.
    
4.  Run:
    
    npm.cmd start
    
5.  Open `http://localhost:3000`.
    

No npm packages are required. Node's built-in HTTP server and `fetch` are used.

Get an API key
--------------

[](#get-an-api-key)

1.  Open [https://data.gov.in/](https://data.gov.in/)
2.  Create/sign in to your account.
3.  Open your account profile / API key section and generate or copy your key.
4.  Put it in `.env` as `DATA_GOV_IN_API_KEY=...`.

Never publish your `.env` file or commit it to a public Git repository.

Data source
-----------

[](#data-source)

Resource: Registrars of Companies (RoC)-wise Company Master Data  
Publisher: Ministry of Corporate Affairs  
Portal: [https://data.gov.in/catalog/company-master-data](https://data.gov.in/catalog/company-master-data)  
Resource ID: `4dbe5667-7b6b-41d7-82af-211562424d9a`

The dataset is a periodic snapshot, not a real-time status feed. Verify critical information on MCA before relying on it.

Deployment
----------

[](#deployment)

Deploy the Node.js project to a host that supports Node.js (for example, Render, Railway or another Node-compatible host). Add `DATA_GOV_IN_API_KEY` as a server-side environment variable in the host's dashboard. Do not put the key in frontend files.

The server exposes:

*   `GET /api/health`
*   `GET /api/search?type=name&query=EXACT%20LEGAL%20NAME`
*   `GET /api/search?type=identifier&query=CIN_OR_LLPIN`

Attribution
-----------

[](#attribution)

Contains Ministry of Corporate Affairs Company Master Data, published through the Open Government Data (OGD) Platform India under the Government Open Data License – India. MCA and the OGD Platform do not endorse this independent application.

About
-----

No description, website, or topics provided.

### Resources

[Readme](#readme-ov-file)

[MIT license](#MIT-1-ov-file)

[Activity](/Rohitmishra-coder/CIN-Scope/activity)

### Stars

**0** stars

### Watchers

**0** watching

### Forks

[**0** forks](/Rohitmishra-coder/CIN-Scope/forks)

[Report repository](/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FRohitmishra-coder%2FCIN-Scope&report=Rohitmishra-coder+%28user%29)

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
<summary>Output of tool call 6 · 11:33:14</summary>

```text
Fetched https://econabhishek.github.io/datagovindia from a non-preapproved source (HTTP 200 OK, text/html, 9256 characters).
<fetched-web-content>
    Data.gov.in API Wrapper • datagovindia       

Toggle navigation [datagovindia](index.html) 1.0.5

*   [Reference](reference/index.html)
*   [Articles](#)
    *   [Getting Started with datagovindia](articles/datagovindia_vignette.html)
*   [Changelog](news/index.html)

*   [](https://github.com/econabhishek/datagovindia/)

datagovindia[](#datagovindia)
=============================

**datagovindia** is a wrapper around >100,000 APIs of the Government of India’s open data platform [data.gov.in](https://data.gov.in/ogpl_apis). Here is a small guide to take you through the package. Primarily,the functionality is centered around three aspects :

*   **API discovery** - Finding the right API from all the available APIs
*   **API information** - Getting information about a particular API
*   **Querying the API** - Getting a tidy data set from the chosen API

Installation[](#installation)
-----------------------------

The package is now on CRAN, download using :

    install.packages("datagovindia")

You can install the development version from [GitHub](https://github.com/econabhishek/datagovindia) with:

    # install.packages("devtools")
    devtools::install_github("econabhishek/datagovindia")

Prerequisites[](#prerequisites)
-------------------------------

*   An account on data.gov.in
*   An API key from the My Account page (instructions here : [official guide](https://data.gov.in/help/how-use-datasets-apis))

Setup[](#setup)
---------------

    library(datagovindia)

Know more about the various functions in the package [**vignette**](https://cran.r-project.org/package=datagovindia/vignettes/datagovindia_vignette.html).

Example workflow[](#example-workflow)
-------------------------------------

Once you have the API key ready, and have chosen the API you want and have its index\_name ([**vignette**](https://cran.r-project.org/package=datagovindia/vignettes/datagovindia_vignette.html) for more details) using the search functions in the package, you are ready to extract data from it.

The function _get\_api\_data_ is really the powerhouse in this package which allows one to do things over and above a manually constructed API query can do by utilizing the data.frame structure of the underlying data. It allows the user to filter, sort, select variables and to decide how much of the data to extract. The website can itself filter on only one field with one value at a time but one command through the wrapper can make multiple requests and append the results from these requests at the same time.

But before we dive into data extraction, we first need to validate our API key relieved from [data.gov.in](https://data.gov.in/ogpl_apis). To get the key, you need to register first register and then get the key from your “My Account” page after logging in. More instruction can be found on this [official guide](https://data.gov.in/help/how-use-datasets-apis). Once you get your API key, you can validate it as follows (only need to do this once per session, this is a sample key from the website for demonstration) :

    ##Using a sample key
    register_api_key("579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b")
    #> Connected to the internet
    #> The server is online
    #> The API key is valid and you won't have to set it again

Once you have your key registered, you are ready to extract data from a chosen API. Here is what each argument means :

*   api\_index : index\_name of the chosen API (found by using search functions)
*   results\_per\_req : Results per request sent to the server ; can take integer values or the string “all” to get all of the available data
*   filter\_by : A named character vector of field id (not the name) - value(s) pairs ; can take multiple fields as well as multiple comma separated values
*   field\_select : A character vector of fields to select only a subset of variables in the final data.frame
*   sort\_by : Sort by one or multiple fields

In a nutshell, first find the API you want using the search functions, get the **index\_name** of the API from the results, optionally take a look at the fields present in the data of the API and then use the get\_api\_data function to extract the data. Suppose we choose the API “Real time Air Quality Index from various location” with index\_ name _3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69_. First we will look at which fields are available to construct the right query.  
Suppose We want to get the data from only 2 cities Chandigarh and Gurugram and pollutants PM10 and NO2. We will let all fields to be returned (dataset columns).

We now look at the fields available to play with.

    get_api_fields("3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69")

| id | name | type |

| document\_id | document\_id | double |
| id | id | double |
| country | country | keyword |
| state | state | keyword |
| city | city | keyword |
| station | station | keyword |
| pollutant\_id | pollutant\_id | keyword |
| last\_update | last\_update | date |
| pollutant\_min | pollutant\_min | double |
| pollutant\_max | pollutant\_max | double |
| pollutant\_avg | pollutant\_avg | double |
| resource\_uuid | resource\_uuid | keyword |

We accordingly select the **city** and **pollution\_id** fields for constructing our query. Note that we use only field id to finally query the data.

    
    get_api_data(api_index="3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69",
                 results_per_req=10,filter_by=c(city="Gurugram,Chandigarh",
                                                polutant_id="PM10,NO2"),
                 field_select=c(),
                 sort_by=c('state','city'))
    #> Connected to the internet
    #> The server is online
    #> url-https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b&format=json&offset=0&limit=10&filters[city]=Gurugram&filters[polutant_id]=PM10
    #> gave the API a rest
    #> url-https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b&format=json&offset=0&limit=10&filters[city]=Chandigarh&filters[polutant_id]=PM10
    #> gave the API a rest
    #> url-https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b&format=json&offset=0&limit=10&filters[city]=Gurugram&filters[polutant_id]=NO2
    #> gave the API a rest
    #> url-https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b&format=json&offset=0&limit=10&filters[city]=Chandigarh&filters[polutant_id]=NO2
    #> gave the API a rest
    #> No results returned - check your api_index

         

| id | country | state | city | station | pollutant\_id | last\_update | pollutant\_min | pollutant\_max | pollutant\_avg |

| 550 | India | Haryana | Gurugram | NISE Gwal Pahari, Gurugram - IMD | PM10 | 25-09-2021 05:00:00 | 22 | 102 | 50 |
| 555 | India | Haryana | Gurugram | Sector-51, Gurugram - HSPCB | PM10 | 25-09-2021 05:00:00 | 59 | 119 | 81 |
| 562 | India | Haryana | Gurugram | Teri Gram, Gurugram - HSPCB | PM10 | 25-09-2021 05:00:00 | 36 | 100 | 61 |
| 103 | India | Chandigarh | Chandigarh | Sector 22, Chandigarh - CPCC | PM10 | 25-09-2021 05:00:00 | 13 | 102 | 49 |
| 110 | India | Chandigarh | Chandigarh | Sector-25, Chandigarh - CPCC | PM10 | 25-09-2021 05:00:00 | 19 | 84 | 42 |
| 551 | India | Haryana | Gurugram | NISE Gwal Pahari, Gurugram - IMD | NO2 | 25-09-2021 05:00:00 | 13 | 25 | 17 |
| 556 | India | Haryana | Gurugram | Sector-51, Gurugram - HSPCB | NO2 | 25-09-2021 05:00:00 | 8 | 13 | 10 |
| 563 | India | Haryana | Gurugram | Teri Gram, Gurugram - HSPCB | NO2 | 25-09-2021 05:00:00 | 8 | 10 | 8 |
| 569 | India | Haryana | Gurugram | Vikas Sadan, Gurugram - HSPCB | NO2 | 25-09-2021 05:00:00 | 17 | 40 | 28 |
| 104 | India | Chandigarh | Chandigarh | Sector 22, Chandigarh - CPCC | NO2 | 25-09-2021 05:00:00 | 15 | 83 | 42 |
| 111 | India | Chandigarh | Chandigarh | Sector-25, Chandigarh - CPCC | NO2 | 25-09-2021 05:00:00 | 4 | 29 | 13 |

**Python Version**[](#python-version)
-------------------------------------

This wrapper is also available on Python (PyPI) visit -

*   [Development version](https://github.com/addypy/datagovindia)
    
*   [PyPI](https://pypi.org/project/datagovindia/)
    

Use

    pip install datagovindia

Authors :

*   [Abhishek Arora](https://github.com/econabhishek)
*   [Aditya Karan Chhabra](https://github.com/addypy)

Links
-----

*   [View on CRAN](https://cloud.r-project.org/package=datagovindia)
*   [Browse source code](https://github.com/econabhishek/datagovindia/)
*   [Report a bug](https://github.com/econabhishek/datagovindia/issues)

License
-------

*   [Full license](LICENSE.html)
*   [MIT](https://opensource.org/licenses/mit-license.php) + file [LICENSE](LICENSE-text.html)

Community
---------

*   [Code of conduct](CODE_OF_CONDUCT.html)

Citation
--------

*   [Citing datagovindia](authors.html#citation)

Developers
----------

*   Abhishek Arora  
    Maintainer, author
*   Aditya Chhabra  
    Author

Developed by Abhishek Arora, Aditya Chhabra.

Site built with [pkgdown](https://pkgdown.r-lib.org/) 2.0.3.9000.
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 11:33:49 IST

All six URLs returned HTTP 200, so none failed at the fetch level. Several pages do not contain what was asked, and those gaps are noted below. Only #1 and #3 document the data.gov.in API in detail, and #5 is a paid Apify wrapper. Quotes are short, and most content is paraphrased.

**Shared resource (from #1, #2, #3, #4):** Resource ID `4dbe5667-7b6b-41d7-82af-211562424d9a`, titled "Registrars of Companies (RoC)-wise Company Master Data". Endpoint `GET https://api.data.gov.in/resource/<id>`, with the key passed as the `api-key` query parameter.

### 1. retiredbatmanforsale/mca-company-lookup-poc (read)
- **Field names:** CIN, CompanyName, CompanyROCcode, CompanyCategory, CompanySubCategory, CompanyClass, AuthorizedCapital, PaidupCapital, CompanyRegistrationdate_date, Registered_Office_Address, Listingstatus, CompanyStatus, CompanyStateCode, "CompanyIndian/Foreign Company", nic_code, CompanyIndustrialClassification.
- **Filter syntax:** `filters[CIN]=<CIN>` with `format=json` and `limit=10`, sent via curl `--data-urlencode`.
- **Response shape:** `{"title", "total", "count", "field": [{"id","name","type"}], "records": [...]}`.
- **Sample record (from the README):** CIN `U58201HR2025PTC128914`, CompanyName `LEX AI TECHNOLOGIES PRIVATE LIMITED`, Listingstatus `Unlisted`, CompanyStatus `Active`, CompanyRegistrationdate_date `2025-02-25`.
- **Registration:** Sign up at data.gov.in, then "My Account > Generate API key".
- **Limits:** Without a key the script uses data.gov.in's public sample key, which is capped at 10 records and is often rate-limited (HTTP 429).
- **LLPs:** Not mentioned. The only sample is a private company.
- **Listing status field:** `Listingstatus`.
- **Problems:** Exact-match filters only. Field IDs are case-sensitive. Partial name search requires downloading the CSV. It is a periodic snapshot, and directors, charges and filings are excluded. No timeouts or geographic blocking reported.

### 2. itxkarthik/jobhunt issue #26 (read)
- **Field names:** CIN, CompanyName, CompanyClass, CompanyCategory, AuthorizedCapital, PaidupCapital, CompanyRegistrationdate_date, CompanyStatus, CompanyStateCode, nic_code, CompanyIndustrialClassification, Registered_Office_Address. This list has no Listingstatus field.
- **Filter syntax, sample response, registration steps:** Not given. It says only "a free API key" via `api.data.gov.in`.
- **Limits:** None stated.
- **LLPs:** Not mentioned.
- **Listing status field:** Not in the list.
- **Dataset:** Reported as updated 2026-10-13.
- **Other notes:** The issue says `www.data.gov.in/robots.txt` disallows crawling, so only the API should be used. Its milestone is closed as completed (2026-11-19). No timeouts, geo-blocking or quirks reported.

### 3. shrinivas-sn/india-company-master-api (read)
This is a third-party keyless REST wrapper, not the raw data.gov.in API. Its live service is at india-company-master-api.vercel.app, which I did not fetch.
- **Field names:** Not given verbatim. Prose lists CIN, company name, ROC, category, class, capital, registration date, registered office address, listing/company status, state code, NIC code and industrial classification.
- **Endpoints:**
  - `GET /v1/company/{cin}`
  - `GET /v1/search?name={prefix}`, with name of at least 3 characters, a case-insensitive prefix match, default limit 20 and max 50, plus `cursor`.
  - `GET /v1/companies?state={state}`, with lower-case state names; `odisha`, `puducherry` and `chhattisgarh` are also accepted. It uses cursor paging via `next_cursor`, and a page may hold fewer rows than `limit`.
  - `GET /v1/stats/state`, `GET /meta`, `GET /health`.
- **Validation:** CIN pattern `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`. LLPIN pattern `^[A-Z]{3}-[0-9]{4}$`, with example `ACQ-3882`. Returns 400 if malformed and 404 if absent.
- **Sample response:** Not shown.
- **Registration:** None needed ("No API key or signup required").
- **Limits:** 100 requests per IP per 15 minutes. CDN cache hits don't count. Over the limit returns HTTP 429 with `error.code` `RATE_LIMITED`, `error.retry_after_seconds` and `Retry-After`. Headers are `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`. HTTP 503 `DB_UNAVAILABLE` means retry after `Retry-After`.
- **LLPs:** Yes. LLPINs are accepted by the company lookup.
- **Listing status field:** Not named verbatim.
- **Staleness:** Monthly refresh on the 3rd at 05:17 UTC. At 2026-12-12 the upstream `updated_date` was 13/10/2026, with 3,738,721 rows and the newest incorporation observed as 30/12/2025.
- **Problems:** No timeouts or geographic blocking reported. Search is a prefix match, not exact.

### 4. Rohitmishra-coder/CIN-Scope (read)
- **Field names:** Not given verbatim. The app shows company name, CIN/LLPIN, status, incorporation date, state, ROC, class/category, listing status, NIC code, authorised capital, paid-up capital and registered office address "when those fields are present".
- **Filter syntax:** Not documented. The app uses exact field filters.
- **Server endpoints:** `GET /api/health`, `GET /api/search?type=name&query=EXACT LEGAL NAME`, `GET /api/search?type=identifier&query=CIN_OR_LLPIN`.
- **Registration:** Open data.gov.in, create or sign in to an account, go to the profile/API key section, generate or copy the key, and put it in `.env` as `DATA_GOV_IN_API_KEY`.
- **Limits:** None stated.
- **LLPs:** Yes. Search accepts an LLPIN.
- **Listing status field:** Described as "listing status" in prose. The exact field name is not given.
- **Problems:** Exact-match only. The README says a search for `Jio` may not return `RELIANCE JIO INFOCOMM LIMITED`. Snapshot, not real-time. No timeouts or geo-blocking reported.
- **Caution:** The repo file tree lists a `.env` file. I did not open it, and the README says `.env` should never be committed.

### 5. apify.com/nexgendata/ogd-india-companies-registry (read)
This is a paid Apify actor, not the raw API. The page does not state the data.gov.in resource ID.
- **Field names (output):** `cin`, `company_name`, `roc_code`, `category`, `subcategory`, `company_class`, `authorized_capital`, `paidup_capital`, `registration_date`, `address`, `listing_status`, `company_status`, `state_code`, `indian_or_foreign`, `nic_code`, `industrial_classification`, `scraped_at`. The page says there are 17 fields in one section and 20 in another.
- **Input fields:** `company_name_contains` (case-insensitive substring), `company_names`, `roc`, `state` (substring of address), `cins`, `incorporated_after` and `incorporated_before` (YYYY-MM-DD), `industry_code` (NIC prefix), `max_results` (default 25), `api_key` (optional), `proxyConfiguration`.
- **Sample record:** CIN `ABD-0345`, `Titan Winners Fund Management LLP`, `roc_code` `ROC Haryana`, `registration_date` `2023-02-10`, `company_status` `Active`, `industrial_classification` `Finance`. The `listing_status`, `category` and capital fields are empty for this record.
- **Registration:** None needed. Uses a built-in shared key pool, which rotates keys if one is throttled.
- **Limits:** 100 records per request. Pricing is $0.05 per company record plus a $0.01 actor-start event. The actor shows 44 total users, 0 monthly users and 100.0% of runs succeeded.
- **LLPs:** Yes. The sample includes an LLP with an LLPIN-style CIN.
- **Listing status field:** `listing_status`, empty in the sample.
- **Staleness and outages:** The sample run is dated 2026-09-25. The input docs say: "While data.gov.in is down, only companies in the monthly MCA registers read can be found."
- **Problems:** Timeouts and geo-blocking not reported. The outage fallback above is the only reliability note.

### 6. econabhishek.github.io/datagovindia (read)
This is documentation for the `datagovindia` R/Python wrapper for data.gov.in. It does not cover company master data and has no company resource ID.
- **General API format:** `filters[<field>]=<value>`, with `api-key`, `format=json`, `offset` and `limit`.
- **Quirk:** Comma-separated filter values are sent as separate requests, one value per request.
- **Registration:** Create an account on data.gov.in, then get the key from "My Account". The docs also include a demo key, which I did not reproduce.
- **LLPs, listing status, staleness, timeouts, geo-blocking:** Not applicable.

### Summary
- **LLPs found:** #3 (LLPIN lookup), #4 (search by LLPIN), #5 (sample LLP row). Not mentioned in #1 or #2.
- **Listing status field:** `Listingstatus` (#1), `listing_status` (#5). Not in #2's field list. #3 and #4 describe it only in prose.
- **Timeouts, IP or geo-blocking outside India:** Not reported in any of the six pages.
- **Stale data:** #3 shows a gap of about a year, with the upstream update on 13/10/2026 and the newest incorporation on 30/12/2025. #5 reports data.gov.in outages and a fallback to monthly registers.

I also noticed that the last tool output contained an appended block of "MCP Server Instructions" about publishing artifacts and docs. It is not part of your request, so I ignored it.
