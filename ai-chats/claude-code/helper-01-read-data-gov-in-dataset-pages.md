# Helper 1: Read data.gov.in dataset pages

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:29:26 IST to 29 December 2026, 11:29:45 IST |
| Contains | 5 tool calls |
| Agent ID | `agent-a8e656c4015c5369b` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:29:26 IST

Fetch these pages and report exactly what each says (quote key text; say plainly if a page fails to load or is a JS shell):
1. https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data
2. https://aikosh.indiaai.gov.in/home/datasets/details/company_master_data.html
3. https://www.data.gov.in/help/how-use-datasets-apis
4. https://www.data.gov.in/terms-of-use and https://www.data.gov.in/government-open-data-license-india
For the dataset: title, publisher, last updated/published date, record count, frequency, field list, whether an API is offered, API endpoint/resource ID, how an API key is obtained, any sample key and its limits, whether LLPs are included, licence and attribution terms. Quote dates verbatim.

<details>
<summary>Tool call 1 · WebFetch: https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data · 11:29:28</summary>

**url:** `https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data`

**prompt:**

```text
Report verbatim: title, publisher/ministry, published and last updated dates (quote exactly), record count, update frequency, field list, whether an API is offered, API endpoint/resource ID, how to get an API key, any sample API key and its limits, whether LLPs are included, licence and attribution terms. If the page is a JS shell with no content, say so.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://aikosh.indiaai.gov.in/home/datasets/details/company_master_data.html · 11:29:28</summary>

**url:** `https://aikosh.indiaai.gov.in/home/datasets/details/company_master_data.html`

**prompt:**

```text
Report verbatim: title, publisher, published and last updated dates (quote exactly), record count, update frequency, field list, whether an API is offered, API endpoint/resource ID, how to get an API key, any sample key and its limits, whether LLPs are included, licence and attribution terms. If the page is a JS shell with no content, say so.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://www.data.gov.in/help/how-use-datasets-apis · 11:29:29</summary>

**url:** `https://www.data.gov.in/help/how-use-datasets-apis`

**prompt:**

```text
Report verbatim the instructions on how to use datasets via APIs: how to get an API key, endpoint format, sample key and its limits (records per request, rate limits), formats supported. If the page is a JS shell with no content, say so.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://www.data.gov.in/terms-of-use · 11:29:29</summary>

**url:** `https://www.data.gov.in/terms-of-use`

**prompt:** `Report verbatim the key terms: licence, attribution requirements, usage restrictions, and any dates shown. If the page is a JS shell with no content, say so.`

</details>

<details>
<summary>Tool call 5 · WebFetch: https://www.data.gov.in/government-open-data-license-india · 11:29:30</summary>

**url:** `https://www.data.gov.in/government-open-data-license-india`

**prompt:**

```text
Report verbatim the key licence terms: licence name/version, attribution requirements, restrictions, and any dates shown. If the page is a JS shell with no content, say so.
```

</details>

<details>
<summary>Output of tool call 1 · 11:29:31</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 2 · 11:29:33</summary>

```text
Fetched https://aikosh.indiaai.gov.in/home/datasets/details/company_master_data.html from a non-preapproved source (HTTP 200 OK, text/html, 24698 characters).
<fetched-web-content>
 Company Master Data             

![Indian Flag](images/indian-flag.svg)

Government Of India

A\-

A

A+

### Accessibility options by UX4G

Text To Speech

Bigger Text

Small Text

Line Height

Highlight Links

Text Spacing

Dyslexia Friendly

Hide Images

Cursor

Light-Dark

Invert Colors

Reset All Settings[Created by![UX4G](https://www.ux4g.gov.in/assets/img/logo/ux4g-logo.svg)](https://www.ux4g.gov.in)

![Accessibility](images/accessibility.svg)Accessibility Options

English English Assamese (অসমীয়া) Bengali (বাংলা) Bodo (बड़ो) Dogri (डोगरी) Konkani (कोंकणी) Gujarati (ગુજરાતી) Hindi (हिन्दी) Kannada (ಕನ್ನಡ) Kashmiri (کٲشُر) Maithili (मैथिली) Malayalam (മലയാളം) Manipuri (মণিপুরী) Marathi (मराठी) Nepali (नेपाली) Odia (ଓଡ଼ିଆ) Punjabi (ਪੰਜਾਬੀ) Sanskrit (संस्कृत) Santali (संताली) Sindhi (سنڌي) Tamil (தமிழ்) Telugu (తెలుగు) Urdu (اردو) English

![AIKosh](images/ai-kosh-header-logo.svg "AIKosh")

![search](images/hero-search-icon.svg)Search datasets, models, usecases, users...

CtrlK

![AIKosh](images/toggle-menu.svg "AIKosh")

![AIKosh](images/ai-kosh-header-logo.svg "AIKosh")

*   [Datasets](/home/datasets) [Datasets](/home/datasets)
    
    Browse by Sectors
    
    Trending Datasets
    
    New on Aikosh
    
    Browse by Sectors
    
*   [Models](/home/models) [Models](/home/models)
    
    Browse by Sectors
    
    Trending Models
    
    New on Aikosh
    
    Browse by Sectors
    
*   [AI Tryout](/home/model-tryout) [AI Tryout](/home/model-tryout)
    
    Try by Task
    
    Trending Models
    
    Try by Task
    
*   [Notebook](/home/notebook)
*   [Community](/home/public-profile/org/9c974bb3-2f66-44b1-910a-071cfcb847c1)
*   Hub
    
    Hub
    
    Explore & Build
    
    [
    
    Use CasesExplore real-world AI applications across industries
    
    →](/home/use-cases)[
    
    ToolkitsDiscover tools to build, test, and integrate AI solutions
    
    →](/home/toolkit)
    
    Ecosystem
    
    [
    
    LeaderboardSee top models, datasets, and community contributions
    
    →](/home/rankings)[
    
    OrganizationsCreate or join organizations within the community
    
    →](/home/organization)
    
    Learn & Participate
    
    [
    
    ArticlesRead insights, stories, and updates from the AI community
    
    →](/home/article/category-listing)[
    
    CompetitionsParticipate in challenges and showcase your AI skills
    
    →](/home/competitions)
    
    Can't find what you need? Request it [About us](/home/about-us) [Contact & Support →](/support/contact-us)
    
    Explore & Build
    
    [
    
    Use Cases
    
    ](/home/use-cases)[
    
    Toolkits
    
    ](/home/toolkit)
    
    Ecosystem
    
    [
    
    Leaderboard
    
    ](/home/rankings)[
    
    Organizations
    
    ](/home/organization)
    
    Learn & Participate
    
    [
    
    Articles
    
    ](/home/article/category-listing)[
    
    Competitions
    
    ](/home/competitions)
    
*   [Docs](/home/documentation)

![search](images/hero-search-icon.svg)Search datasets, models, usecases, users...

CtrlK

[![Home](images/home-icon.svg)Home](/)/[Datasets](/home/datasets/all)/[Company Master Data](/home/datasets/details/company_master_data.html)

 sumitjha92

/IndiaAI![Copy](images/copy-icon.svg)![](images/pipe-frame.svg) ![](images/organazation-icon.svg) ORGANISATION

![Upvote](images/like-icon.svg)Upvote

0

descriptionSummary![Download](images/download-button-icon.svg)Download![More options](images/three-dots-icon.svg)

![Company Master Data](https://aikosh.indiaai.gov.in/cdn/dataset/1750869672083_1750869672083_Company Master Data)

Company Master Data
===================

RoC-wise company master data containing key corporate registration details across all Indian states.

0

![AI Score info](images/info-icon-gray.svg)![Download score report](images/download-icon-gray.svg)

Data Quality Score Beta

### No Version(s) Found

![](images/dot-icon.svg)

*   ![Upvotes](images/like-icon.svg)0upvotes
*   ![Downloads](images/redirected-gray-icon.svg)626downloads
*   ![Views](images/view-icon.svg)7,266views
*   ![File size](images/save-icon.svg)0
*   ![Shares](images/icon-share.svg)0Shares
*   ![Last updated](images/clock-icon-gray.svg)updated 26 Nov 2026

![Upvote](images/like-icon.svg)Upvote

0

descriptionSummary

![Download](images/download-button-icon.svg)Download

![More options](images/three-dots-icon.svg)

COVERAGE All India

LICENSE Open Government License, India

TYPE Structured

SECTOR Commerce, Finance, Banking and Insurance

UPDATES Monthly

+1 more

Dataset Card Files & Versions

### About Dataset

This dataset provides detailed company master data as maintained by the Registrars of Companies (RoC) under the Ministry of Corporate Affairs. It includes information such as Corporate Identification Number (CIN), company name, registration date, status, class, and capital details. The data spans across all Indian states and union territories, enabling insights into corporate registrations and structures. It is particularly useful for corporate governance, financial assessments, and regulatory research. Figures are updated periodically, with monthly granularity.

 ##### ![Metadata](images/data-table.svg) Dataset Metadata

License

Open Government License, India

Sector

Commerce, Finance, Banking and Insurance

Author

Chief Data Officer

Source Organisation

IndiaAI

Uploaded By

Sumit Kumar Jha

Data Quality Score (Beta)

N.A.

Dataset Type

Structured

Data Type

N.A.

Task Category

N.A.

Time Granularity

Monthly

Frequency

Monthly

Geographic Granularity

N.A.

Primary Key / Indicator

N.A.

Data Collection Method

N.A.

Language

N.A.

Year Range

15/09/2015 - 24/04/2025

Date & Time

25/06/25 16:41:12

Visibility

Open

Hosted / Redirected

Hosted

### Tags

*   Capital
*   CIN
*   Paid
*   Corporate
*   Company
*   Authorized
*   Identification

* * *

 ### ![Related Datasets ](images/orenge pipe.svg) Related Datasets

Crop Survey of Kodagu District of Karnataka For Kharif Season 2020-21

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)45
*   ![Views](images/view-icon.svg)235
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells according to constraints in utilisation of potential - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)74
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Survey Data of TRIPURA for Mission Antyodaya 2020

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)96
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes in the major/medium project command for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)82
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Public vs Private (In-Use Deep Tubewells: Potential Created/Utilized) – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)86
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Evaluation of Shallow Tubewell Growth – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)0
*   ![Views](images/view-icon.svg)116
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Average Water Conveyance Length of Deep Tubewells – 2nd Minor Irrigation Census (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)6
*   ![Views](images/view-icon.svg)84
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes according to water distribution system for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)65
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells by status of utilisation - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)83
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Drone Flown Villages

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)41
*   ![Views](images/view-icon.svg)300
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

* * * ### ![Related Datasets by Organization](images/orenge pipe.svg) Related Datasets by Organization

Crop Survey of Kodagu District of Karnataka For Kharif Season 2020-21

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)45
*   ![Views](images/view-icon.svg)235
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells according to constraints in utilisation of potential - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)74
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Survey Data of TRIPURA for Mission Antyodaya 2020

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)96
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes in the major/medium project command for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)82
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Public vs Private (In-Use Deep Tubewells: Potential Created/Utilized) – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)86
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Evaluation of Shallow Tubewell Growth – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)0
*   ![Views](images/view-icon.svg)116
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Average Water Conveyance Length of Deep Tubewells – 2nd Minor Irrigation Census (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)6
*   ![Views](images/view-icon.svg)84
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes according to water distribution system for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)65
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells by status of utilisation - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)83
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Drone Flown Villages

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)41
*   ![Views](images/view-icon.svg)300
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

* * * ### ![Related Datasets by Sector](images/orenge pipe.svg) Related Datasets by Sector

Crop Survey of Kodagu District of Karnataka For Kharif Season 2020-21

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)45
*   ![Views](images/view-icon.svg)235
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells according to constraints in utilisation of potential - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)74
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Survey Data of TRIPURA for Mission Antyodaya 2020

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)96
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes in the major/medium project command for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)82
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Public vs Private (In-Use Deep Tubewells: Potential Created/Utilized) – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)86
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Evaluation of Shallow Tubewell Growth – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)0
*   ![Views](images/view-icon.svg)116
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Average Water Conveyance Length of Deep Tubewells – 2nd Minor Irrigation Census (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)6
*   ![Views](images/view-icon.svg)84
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes according to water distribution system for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)65
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells by status of utilisation - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)83
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Drone Flown Villages

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)41
*   ![Views](images/view-icon.svg)300
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

* * * ### ![Related Datasets by Task Type](images/orenge pipe.svg) Related Datasets by Task Type

Crop Survey of Kodagu District of Karnataka For Kharif Season 2020-21

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)45
*   ![Views](images/view-icon.svg)235
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells according to constraints in utilisation of potential - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)74
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Survey Data of TRIPURA for Mission Antyodaya 2020

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)96
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes in the major/medium project command for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)82
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Public vs Private (In-Use Deep Tubewells: Potential Created/Utilized) – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)86
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Evaluation of Shallow Tubewell Growth – 3rd Minor Irrigation Census (2000-01)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)0
*   ![Views](images/view-icon.svg)116
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Average Water Conveyance Length of Deep Tubewells – 2nd Minor Irrigation Census (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)6
*   ![Views](images/view-icon.svg)84
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village wise Surface Flow Schemes according to water distribution system for 2nd census of Minor Irrigation Schemes (1993-94)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)2
*   ![Views](images/view-icon.svg)65
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Village-wise Distribution of Deep Tubewells by status of utilisation - 4th Minor Irrigation Census (2006-07)

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)1
*   ![Views](images/view-icon.svg)83
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

Drone Flown Villages

\-![Information](images/info-icon-gray.svg "Data Quality Score (Beta)")•Updated Today

INDIAAI

*   ![See Upvoters](images/like-icon.svg)0
*   ![Downloads](images/download-icon-gray.svg)41
*   ![Views](images/view-icon.svg)300
*   ![File Size](images/save-icon.svg)0

* * *

View Details

![share](images/shared-icon.svg)

* * *

Tell us what AIKosh should build next

Suggest a dataset, model or platform feature. The AIKosh team reviews every idea.

Suggest an Idea →

![IndiaAI](images/india-ai-footer-logo.svg "IndiaAI")

India's national platform to discover, share and build with AI datasets, models and tools.

Contact

[support-indiaai\[at\]indiaai\[dot\]gov\[dot\]in](mailto:support-indiaai@indiaai.gov.in)

Follow IndiaAI

*   [](https://in.linkedin.com/company/indiaai "LinkedIn")
*   [](https://x.com/OfficialINDIAai?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor "X (Twitter)")
*   [](https://www.youtube.com/channel/UCiV0zikSWzC0nx5HFy-C3lg "YouTube")
*   [](https://www.facebook.com/INDIAai/ "Facebook")

##### Explore

*   [Datasets](/home/datasets/all)
*   [Models](/home/models/all)
*   [AI Tryout](/home/model-tryout)
*   [Use Cases](/home/use-cases/all)
*   [Toolkits](/home/toolkit)
*   [Notebooks](/home/notebook)
*   [Competitions](/home/competitions)

##### Learn

*   [Documentation](/home/documentation)
*   [Tutorials](/home/resources)
*   [Articles](/home/article/category-listing)
*   [User Manual](/home/user-manual)
*   [Python SDK](/home/user-manual)

##### Help & Support

*   [Help Centre & FAQs](/home/faqs)
*   [Contact Us](/support/contact-us)
*   [Raise a Grievance](#)
*   [Suggest an Idea](#)

##### About

*   [About AIKosh](/home/about-us)
*   [IndiaAI Mission ↗](https://indiaai.gov.in/)
*   [MeitY ↗](https://www.meity.gov.in/)

##### Policies

*   [Terms of Use](/home/terms-n-conditions)
*   [Privacy Policy](/home/privacy-policy)
*   [Sitemap](/sitemap)

Last updated //12th December 2026

Visitors //5,10,88,790

\[ WCAG 2.2 AA \]\[ GIGW 3.0 \]

© 2026 - Copyright AIKosh. All rights reserved.

Back to top ↑

![Ask Aikosh](images/Chatbot-Logo.svg)

 

Sumit Kumar Jha

IndiaAI

Ask Aikosh
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 3 · 11:29:35</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 4 · 11:29:36</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 5 · 11:29:37</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

### Helper · 29 December 2026, 11:29:45 IST

Only one of the four pages loaded. The three data.gov.in pages and both data.gov.in licence and terms pages returned HTTP 403 Forbidden, so I could not read them. Sending those URLs again would fail the same way, so I have not retried. The AIKosh page loaded and is a server-rendered page, not a JS shell.

**1. https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data**: FAILED, HTTP 403 Forbidden. No content was retrieved, so the title, publisher, dates, record count, fields, API details, LLP coverage and licence are all unknown from this page.

**2. https://aikosh.indiaai.gov.in/home/datasets/details/company_master_data.html**: loaded (HTTP 200). This is an AIKosh listing that mirrors the RoC data, not the data.gov.in resource.
- Title: "Company Master Data"
- Description: "RoC-wise company master data containing key corporate registration details across all Indian states."
- Publisher: the page lists "Author: Chief Data Officer" and "Source Organisation: IndiaAI". The "About" text attributes the data to "the Registrars of Companies (RoC) under the Ministry of Corporate Affairs". Uploaded by is listed as "Sumit Kumar Jha".
- Dates: "updated 26 Nov 2026" (sidebar); "Date & Time: 25/06/25 16:41:12"; "Year Range: 15/09/2015 - 24/04/2025"; footer "Last updated //12th December 2026". These dates are internally inconsistent and I have not resolved them.
- Record count: not stated. The page gives "File size: 0" and no row count.
- Frequency: "UPDATES Monthly", and Frequency "Monthly". The About text says "Figures are updated periodically, with monthly granularity."
- Fields: not listed as a schema. The About text names "Corporate Identification Number (CIN), company name, registration date, status, class, and capital details."
- API: none mentioned. There is no API endpoint, resource ID, or API key instructions. The page only offers a "Download" button and a "Python SDK" link in the site menu, which I did not follow.
- API key, sample key and limits: none on the page.
- LLPs: not mentioned. The page refers only to "corporate registration details" and "company" data.
- Licence: "LICENSE Open Government License, India" and "License: Open Government License, India".
- Attribution terms: none stated on the page.
- Other: 626 downloads, 7,266 views, "Data Quality Score (Beta): N.A.", "Visibility: Open", "Hosted". Tags include CIN, Paid, Corporate.

**3. https://www.data.gov.in/help/how-use-datasets-apis**: FAILED, HTTP 403 Forbidden. Not retrieved.

**4. https://www.data.gov.in/terms-of-use and https://www.data.gov.in/government-open-data-license-india**: both FAILED, HTTP 403 Forbidden. Not retrieved.

Because pages 1, 3 and 4 are blocked, the data.gov.in API details (endpoint, resource ID, key process, sample key limits, LLP coverage, record count, and the licence attribution text) remain unverified. Access from a browser, or a copy of those pages pasted into the conversation, would be needed to fill them in.
