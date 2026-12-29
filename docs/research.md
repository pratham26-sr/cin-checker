# CIN Checker: research

Research date: 29 December 2026. All links were accessed on this date.

> **Updated:** section 10 adds supplementary findings, and section 11 gives results from the official API. Both correct some earlier statements. Where sections disagree, the latest one is correct.

## How to read this document

| Label | Meaning |
|---|---|
| **VERIFIED** | Seen directly in a legal text, a live system response, a provider's own page, or real register records |
| **UNVERIFIED** | Reported by secondary sources, or by search extracts of pages we could not open |
| **ASSUMPTION** | Our own reasoning, not yet confirmed |

**Limits of this research**

- `mca.gov.in` and `www.data.gov.in` refused automated page access (HTTP 403). We did not try to bypass this, so no page on either site was read directly.
- **The register sample.** To check rules against real data, we retrieved 1,940 records: 1,792 companies, 146 LLPs and 2 foreign companies. They came from a public third-party mirror of the government dataset [S1]. Its records for FileSure and Swiggy use the same CINs that FileSure publishes [S2]. The sample was chosen by company name, so it is not random. It can prove that a code exists, but not that a code doesn't.

## 1. Executive summary

1. **A CIN describes itself; an LLPIN does not.** A CIN contains listing status, industry, state, year and company type. An LLPIN is only a reference number.
2. **Neither contains a name, or proves that the entity exists.** Both need a database lookup.
3. **We found no official MCA API for company lookups.** MCA's own search page now reportedly requires a login.
4. **There is an official government API**, on data.gov.in, for a monthly copy of the MCA register. It needs an API key, reported to be free. It covers companies and LLPs.
5. **MCA has reportedly never published a CIN specification.** Published state and type code lists are incomplete, and some contradict each other. An unknown code should therefore produce a **warning, not an error**.
6. **Recommendation:** validate offline first, then look up the register through the data.gov.in API from a small backend. If the lookup fails, still show everything the CIN reveals.

**Needed first:** a data.gov.in API key. We have not yet made an authenticated call to that API.

## 2. CIN structure

The Companies Act 2013, section 7(3), requires the Registrar to allot each company a corporate identity number as its "distinct identity" [S3]. The text we saw does not describe a format. One legal-tools site states that MCA "has not published a public specification of the CIN" [S4]. We found no official specification either.

### 2.1 Layout

**VERIFIED** against the sample: all 1,792 company records fit this layout. Secondary sources agree on it [S4][S5][S6].

Example: `L17110MH1973PLC019786` (Reliance Industries Limited)

| Position | Length | Content | Example | Meaning |
|---|---|---|---|---|
| 1 | 1 | Listing status | `L` | Listed |
| 2–6 | 5 digits | Industry (NIC) code | `17110` | Industry activity |
| 7–8 | 2 letters | State or registrar code | `MH` | Maharashtra |
| 9–12 | 4 digits | Year of incorporation | `1973` | 1973 |
| 13–15 | 3 letters | Company type | `PLC` | Public limited |
| 16–21 | 6 digits | Registration number | `019786` | Issued by the registrar |

Total length: **21 characters**. As a pattern: `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`

No source describes a check digit (a final digit calculated from the others to catch typing mistakes). A mistyped CIN can therefore still look valid.

### 2.2 Listing status

`L` means listed and `U` means unlisted. **VERIFIED:** this matched the register's own listing field in all 1,792 company records, though only 15 of those were listed.

### 2.3 State code

**VERIFIED** in the sample, by comparing each code with the state in the same record:

| Code | State / UT | Code | State / UT | Code | State / UT |
|---|---|---|---|---|---|
| AN | Andaman & Nicobar | HR | Haryana | NL | Nagaland |
| AP | Andhra Pradesh | JH | Jharkhand | OR, **OD** | Odisha |
| AR | Arunachal Pradesh | JK | Jammu & Kashmir | PB | Punjab |
| AS | Assam | KA | Karnataka | PY | Puducherry |
| BR | Bihar | KL | Kerala | RJ | Rajasthan |
| CH | Chandigarh | LD | Lakshadweep | TG, **TS** | Telangana |
| DD | Daman & Diu | LH | Ladakh | TN, **TZ** | Tamil Nadu |
| DL, **DC** | Delhi | MH, **PN, MR, ME** | Maharashtra | TR | Tripura |
| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, **UW** | Uttar Pradesh |
| GA | Goa | MN | Manipur | UR, **UT** | Uttarakhand |
| GJ | Gujarat | MP | Madhya Pradesh | WB, **WR** | West Bengal |
| HP | Himachal Pradesh | MZ | Mizoram | | |

Three findings affect the design:

- **Some codes changed around 2023.** In the sample, `OR`, `TG` and `UR` appear only up to 2022 or 2023, and `OD`, `TS` and `UT` only from 2023. Both old and new codes must be accepted.
- **Some codes stand for a registrar office, not a state.** `PN` (Pune) and `TZ` (Coimbatore) are long-standing. `DC`, `UW`, `MR`, `ME` and `WR` appear only in 2026 records. A secondary source counted seven such codes (these five plus `PN` and `TZ`) in 26% of new CINs in October 2026 [S7]. **The percentage is UNVERIFIED.**
- **Some published lists are out of date.** One checked in October 2026 omits `OD`, `TS`, `UT` and the registrar codes [S4].

**Unresolved:** Chhattisgarh is `CT` in one list [S4] and `CG` in another [S6]. Sikkim is `SK` in both. Neither state's companies appeared in our sample.

### 2.4 Company type code

| Code | Meaning | Status |
|---|---|---|
| PTC | Private limited company | VERIFIED |
| PLC | Public limited company | VERIFIED |
| OPC | One Person Company | VERIFIED |
| NPL | Not-for-profit (Section 8) company | Code VERIFIED; meaning from [S5][S8] |
| GOI | Union government company | VERIFIED |
| SGC | State government company | VERIFIED |
| FTC | Private subsidiary of a foreign company | VERIFIED |
| GAP | Guarantee and association company, public | VERIFIED |
| GAT | Guarantee and association company, private | VERIFIED |
| ULT | Private company, unlimited liability | VERIFIED (1 record) |
| ULL | Public company, unlimited liability | UNVERIFIED [S5][S8] |
| FLC | Financial lease company, public | UNVERIFIED; sources conflict [S5][S8][S9] |
| PLN | Not in any list we read. All 3 examples are public "Nidhi" companies | Code VERIFIED; meaning ASSUMPTION |

`PLN` shows that published type lists are incomplete too.

The type code does not always match the register. A few `PTC` companies are recorded as public, and one `PLC` as private. When register data is available, it should take priority.

### 2.5 Year

The year matched the registration date in all but two of the 1,792 company records. One of the two has an obvious placeholder date (`1111-11-11`). The other is a real difference: the CIN says 2006 and the register says 2008. The oldest CIN year in the sample is 1905.

### 2.6 Industry code

The five digits are described as a National Industrial Classification (NIC) code [S5]. The assignment does not ask for industry, so we recommend checking only that it is five digits. The register shows no NIC code for Reliance ("NA").

### 2.7 A CIN can change

**UNVERIFIED:** secondary sources say a CIN changes when a company lists or delists, moves state, changes its main activity or converts to another type [S5][S8]. An old CIN could therefore be well formed but missing from the current register.

## 3. LLPIN structure

The LLP Rules 2009, rule 3(2), require LLPs to quote their LLPIN on forms (**UNVERIFIED**, seen only in a search extract). We found no official format definition.

**Format: three letters, a hyphen, four digits**, for example `AAA-0001`. As a pattern: `^[A-Z]{3}-[0-9]{4}$`

**VERIFIED:** all 146 LLPs in the sample fit. That is 7 letters and digits, or 8 characters with the hyphen, which explains why sources quote both lengths [S2][S5].

The parts have no documented meaning. Secondary sources agree that an LLPIN does not show state, year or industry [S9][S10].

### What each identifier reveals

| Required field | From the CIN alone | From the LLPIN alone | In the register: company | In the register: LLP |
|---|---|---|---|---|
| Format validity | Yes | Yes | n/a | n/a |
| Name | **No** | **No** | Yes | Yes |
| Listed/unlisted | Yes | No | Yes | Empty: show "Not applicable" |
| State | Yes, if the code is known | No | Yes | Yes |
| Incorporation year | Yes | No | Yes, full date | Yes, full date |
| Company type | Yes, if the code is known | Only that it is an LLP | Yes | Empty: show "LLP" |

**VERIFIED** for LLPs: all 146 had a state and a registration date, and none had a listing status, class or category.

## 4. MCA data sources

| Source | Official? | Access | Usable by our app? |
|---|---|---|---|
| MCA portal, "View Company/LLP Master Data" | Yes | Reported to need a login | No |
| MCA lookup API | n/a | None found | No |
| MCA data portal export (`mcacdm.nic.in`) | Yes | CSV after a captcha, reportedly no login | No, manual only |
| **data.gov.in API** | **Yes** | **API key** | **Yes** |
| data.gov.in bulk file | Yes | Download | Possible, but 3.7 million rows |

### 4.1 MCA portal

**UNVERIFIED:** older guides say the search is public with a captcha. Two recent guides say it now needs a login: one verified in November 2026 [S11], and one checked on 19 December 2026 [S12]. Either way, the page is built for people. Automating it would mean bypassing a login or captcha, which we should not do.

### 4.2 data.gov.in API (recommended)

The dataset is "Registrars of Companies (RoC)-wise Company Master Data", published on the Government of India's open data platform [S13].

| Question | Finding | Status |
|---|---|---|
| Is the API running? | Yes. Without a key it returned HTTP 400, "Authorization field missing" | VERIFIED |
| Endpoint | `https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a` | Host VERIFIED; dataset ID from [S14] |
| Search by CIN | `filters[CIN]=<value>`, exact match only | UNVERIFIED [S14] |
| Key | Register at data.gov.in, then "My Account" | UNVERIFIED [S14] |
| Cost | Reported free | UNVERIFIED |
| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
| Size | 3,738,720 records, last updated 13 October 2026 | VERIFIED through the mirror [S1] |
| Includes LLPs? | Yes, with the LLPIN stored in the CIN field | VERIFIED through the mirror [S1] |
| Licence | Government Open Data License – India. Commercial and other use allowed, with attribution | UNVERIFIED [S15] |

Reported fields we need [S14]: `CIN`, `CompanyName`, `Listingstatus`, `CompanyStateCode`, `CompanyRegistrationdate_date`, `CompanyClass`, `CompanyCategory`, `CompanySubCategory`, `CompanyStatus`.

**Main limitation: it is not live.** The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. **"Not found" must never be shown as "does not exist".**

The data also contains old names and errors, such as "orissa", "chattisgarh" and the date `1111-11-11`. State names need tidying before display.

## 5. Validation versus verification

| Level | Question | Example failure | External data? |
|---|---|---|---|
| 1. Format | Right length and right kind of character in each position? | 20 characters; a letter in the year | No |
| 2. Structure | Do the parts make sense? | Year 2089; unknown state code | No |
| 3. Existence | Does the register contain it? | Well formed, but no record | **Yes** |
| 4. Retrieval | What does the register say about it? | Name, state, date | **Yes** |

**Without external data** we can do levels 1 and 2. For a CIN, we can also show listing status, state, year and type.

**Without external data we cannot** show any name, confirm that any entity exists, or show an LLP's state or year.

`U99999MH2020PTC999999` shows the difference. It passes levels 1 and 2, but the register mirror has no such record.

### Proposed validation rules

| Check | Result if it fails | Basis |
|---|---|---|
| Not empty | Skip blank lines; error if there is no input at all | Assignment |
| CIN is 21 characters | Error | 2.1 |
| Position 1 is `L` or `U` | Error | 2.2 |
| Positions 2–6, 9–12 and 16–21 are digits | Error, naming the part | 2.1 |
| Positions 7–8 and 13–15 are letters | Error, naming the part | 2.1 |
| Year is not in the future | Error | ASSUMPTION (logical) |
| State code is known | **Warning** | 2.3 |
| Type code is known | **Warning** | 2.4 |
| LLPIN is `AAA-1234` | Error | 3 |

Edge cases to settle in the requirements: lowercase input, spaces around or inside an identifier, an LLPIN without its hyphen, duplicates, very long lines, a limit on identifiers per request, and lookalikes such as the letter `O` for zero. Foreign company numbers such as `F06315` also exist and are outside the assignment.

## 6. Third-party alternatives

Prices are the providers' own claims, seen on 29 December 2026.

| Provider | Cost | Notes |
|---|---|---|
| **FileSure API** [S2] | ₹5 per lookup plus 18% GST | Companies and LLPs, "refreshed daily". Free test keys work only for a fixed list of samples |
| Business Graph [S16] | 20 free calls a day, then US$0.10 | Claims CIN and LLPIN support |
| Surepass [S17] | Not published | Access through a sales team |
| Sandbox [S18] | 14-day trial; no prices readable | Company data not on its current product list |
| Apify tools [S19][S20] | About US$1.50–50 per 1,000 records | Mostly resell the data.gov.in dataset; prices sometimes conflict |
| Public mirror [S1] | Free, no key, 100 requests per 15 minutes | One person's project with no guarantee. Useful for research, not as a dependency |

**FileSure set this assignment and sells an MCA data API.** Its data is fresher than data.gov.in, so it is a natural upgrade to mention in the video. Its terms promise no uptime or accuracy guarantee. You could ask FileSure whether candidates may have access, but the project should not depend on the answer.

## 7. Recommended approach

**Validate offline first, then enrich from data.gov.in through a small backend.**

```
Browser  ->  our backend  ->  1. validate and decode (always works)
                              2. look up valid identifiers (data.gov.in)
                          <-  combined result for each identifier
```

**Why a backend is needed:** the API needs a secret key. Anything in browser code can be read by anyone, so the key must stay on a server.

| Consideration | Assessment |
|---|---|
| Reliability | Validation never depends on the network. Lookups may fail, so each needs a time limit |
| Cost | Nothing expected |
| Development time | Fits the deadline: one input, one page, no database or accounts |
| Legal | Open licence with attribution. No scraping and no captcha bypass |
| Rate limits | Unknown, so look up valid identifiers only, remove duplicates, run a few at a time and cap the batch size |

### Results shown to the user

| Situation | What we show |
|---|---|
| Format errors | "Invalid", with each exact error. No lookup |
| Valid and found | "Valid format, found in register", with all fields |
| Valid, not found | "Valid format, not found in the register copy dated …", with details decoded from the CIN |
| Lookup failed | "Valid format, register unavailable", with details decoded from the CIN |

Each value should show whether it came from the **register** or was **decoded from the CIN**. If the two disagree, prefer the register. The exception is an impossible register date, where the CIN year should be used.

### Rejected options

- **Validation only:** cannot provide names, or any LLP details.
- **Scraping MCA or company-listing websites:** fragile, with legal and access risks.
- **Hosting the full dataset ourselves:** 3.7 million rows need a database and import process, too much for the time left.
- **A paid API as the main source:** adds cost, and a public demo could drain the balance.

## 8. Risks and unresolved questions

| Risk | Impact | Response |
|---|---|---|
| **data.gov.in key is delayed or refused** | No names or LLP details | Register today; test it before building the lookup |
| API is slow or down during review | Missing names | Time limit, clear message, decoded details still shown |
| API blocks our hosting provider's servers | Works locally, fails when deployed | Deploy a small test early |
| Data is months old | New companies "not found" | Careful wording, show the data date |
| New state or type codes appear | Real CINs questioned | Warn, never reject |
| Deadline is 31 December | Incomplete submission | Keep scope small; leave time for the video, documentation and logs |

**Unanswered questions**

1. Does our own data.gov.in key work, and do the live field names match section 4.2?
2. What are the rate limits?
3. Can one request search several CINs? If not, each identifier needs its own request.
4. Is Chhattisgarh `CT`, `CG` or both? Is Sikkim `SK`?
5. What do `PLN` and `FLC` officially mean?
6. Which notification introduced the 2026 registrar codes? Secondary sources disagree.

Questions 1–4 can be answered in minutes once we have a key.

**Assumptions**

- The mirror accurately reflects the data.gov.in dataset.
- CINs with a future year are invalid.
- The API's free access and licence are as secondary sources describe.
- Traffic will be low, as this is a demonstration.

## 9. Source references

"n/a" means no date was visible.

| Ref | Source | Type | Date |
|---|---|---|---|
| S1 | [India Company Master API](https://india-company-master-api.vercel.app/meta) and its [code](https://github.com/shrinivas-sn/india-company-master-api) | Third-party mirror of government data | Data: 13 Oct 2026 |
| S2 | FileSure API: [home](https://api.filesure.in/), [pricing](https://api.filesure.in/pricing.html), [data](https://api.filesure.in/data.html), [terms](https://api.filesure.in/legal/terms.html) | Provider | Data page: 10 Aug 2026; terms: 3 Jun 2026 |
| S3 | [Companies Act 2013, section 7](https://www.advocatekhoj.com/library/bareacts/companies2013/7.php) (read as a search extract). [Official PDF](https://www.mca.gov.in/Ministry/pdf/CompaniesAct2013.pdf) not accessible to us | Reproduced law | In force 1 Apr 2014 |
| S4 | [OFIN Legal: CIN & LLPIN lookup](https://ofinlegal.com/tools-calculators/cin-llpin-lookup/) | Secondary | 20 Oct 2026 |
| S5 | [IncorpX: CIN format explained](https://www.incorpx.io/blog/cin-number-format-meaning-explained) | Secondary | 27 Oct 2026 |
| S6 | [CS Pratik: state codes and CIN format](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) (partly read through a summary) | Secondary | n/a |
| S7 | [DEV Community: companies registered in October 2026](https://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b) | Secondary, by a data seller | 30 Oct 2026, updated 27 Dec 2026 |
| S8 | [TaxGuru: understanding CIN](https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html) | Secondary | 2 Mar 2025 |
| S9 | [CorpIntel: LLPIN, CIN and FCRN](https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences) | Secondary | 8 Apr 2026, updated 14 Oct 2026 |
| S10 | [IncorpX: LLPIN](https://www.incorpx.io/blog/llpin-llp-identification-number) | Secondary | 25 Dec 2026 |
| S11 | [Corp Law Updates: MCA master data guide](https://www.corplawupdates.in/updates/mca-master-data-company-check-guide) | Secondary | 25 Nov 2026 |
| S12 | [Vaaya: MCA master data](https://vaaya.ai/blog/mca-master-data) | Secondary, by a data seller | 8 Dec 2026, updated 19 Dec 2026 |
| S13 | [data.gov.in: RoC-wise Company Master Data](https://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data) (page not accessible to us; seen as a search extract) | **Official** | n/a |
| S14 | [mca-company-lookup-poc](https://github.com/retiredbatmanforsale/mca-company-lookup-poc) | Developer example | n/a |
| S15 | [Government Open Data License – India](https://www.data.gov.in/government-open-data-license-india) (page not accessible to us; terms seen in search extracts) | **Official** | Feb 2017 |
| S16 | [SalaryBox: Business Graph API](https://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/) | Provider | 24 Dec 2026 |
| S17 | [Surepass: MCA Data API](https://surepass.io/faq/what-is-the-mca-data-api/) | Provider | n/a |
| S18 | Sandbox: [subscription](https://developer.sandbox.co.in/docs/subscription), [pricing](https://sandbox.co.in/pricing) | Provider | n/a |
| S19 | [Apify: civicdataforge](https://apify.com/civicdataforge/india-company-registry) | Provider | Price from 29 Dec 2026 |
| S20 | [Apify: nexgendata](https://apify.com/nexgendata/ogd-india-companies-registry) | Provider | n/a |

---

## 10. Supplementary findings: data sources

Added 29 December 2026, after review. **Where this section and an earlier one disagree, this section is correct.**

**Question from review:** the data.gov.in catalog says "updated 13 October 2026", but a resource note says its data only runs to 3 November 2023. Which is right?

### 10.1 What was and wasn't tested

| Item | Status |
|---|---|
| data.gov.in API without a key, and with a deliberately invalid key | **Tested** |
| data.gov.in API with a valid key | **Not tested: we have no key yet** |
| data.gov.in web pages, including the November 2023 note | **Not read.** The site's `robots.txt` asks automated tools to stay away. The note is as reported by the developer |
| MCA Corporate Data Management (CDM) portal pages and documents | **Read directly** |
| CDM data export | **Not tested.** It needs a captcha solved by a person |

### 10.2 Corrections to the earlier sections

1. **An official CIN definition does exist.** Sections 1, 2 and 2.1 say none was found. MCA's CDM portal publishes one [S21]. It defines a 21-character code: character 1 listing status (L/U), 2–6 NIC code, 7–8 state code of registration, 9–12 year of incorporation, 13–15 company type, 16–21 registration number. **This matches our layout exactly, which is now VERIFIED from an official source.** It does not list the allowed state or type codes, so unknown codes should still give a warning.
2. **MCA calls the CIN "permanent"** [S21]. Secondary sources say it can change (section 2.7). This is unresolved. It does not affect validation.
3. **Hosting location matters.** See 10.8.

### 10.3 Does the API return records newer than November 2023?

**Very likely yes, but not yet confirmed on the official API.**

| Evidence | Finding |
|---|---|
| Our sample from the mirror [S1] | 252 of 1,940 records (176 companies, 76 LLPs) are dated after 3 November 2023. The newest is 3 August 2026 |
| The mirror's import code [S22] | Its only source is the data.gov.in API, dataset `4dbe5667-7b6b-41d7-82af-211562424d9a` |
| CapitalScope [S23] | Describes the 13 October 2026 version of the same dataset as having "registrations to 5 Aug 2026" |
| An Apify tool [S24] | Reports data.gov.in registrations "through 2026-08-05" |

These sources agree with each other, but none is official. One conflicts: the mirror's README gives 30 December 2025 as the newest record, although the mirror itself returned 2026 records.

**ASSUMPTION:** the November 2023 note is out of date, or belongs to a different resource in the same catalog. To check, compare the ID of the resource showing the note with the dataset ID above.

### 10.4 Is there a separate official LLP dataset and API?

| Place | Separate LLP dataset? | API? |
|---|---|---|
| data.gov.in | None found. LLPs appear inside the company dataset, with the LLPIN in the `CIN` field (seen through the mirror) | Same API as companies |
| MCA CDM portal | **Yes**, "LLP Master Details" (**VERIFIED**) | None found. Export with a captcha |

We could not search the data.gov.in catalog ourselves, so a separate LLP resource there remains possible.

**Future risk:** a November 2026 MCA **draft** framework lists the Company Master Dataset as "Open Access", but the LLP Master Dataset, which includes partner details, as "Restricted Access" [S25][S26]. It is a proposal and not in force.

### 10.5 Fields returned

The company names of these fields come from a developer example [S14]. The counts come from our mirror sample, whose fields correspond one to one. **The official API's own response is not yet verified.**

| Field | Companies with a value (of 1,792) | LLPs with a value (of 146) |
|---|---|---|
| `CIN` (holds the LLPIN for LLPs) | 1,792 | 146 |
| `CompanyName` | 1,792 | 146 |
| `CompanyROCcode` | 1,792 | 146 |
| `CompanyRegistrationdate_date` | 1,792 | 146 |
| `Registered_Office_Address` | 1,787 | 146 |
| `CompanyStatus` | 1,792 | 146 |
| `CompanyStateCode` (a state name, not a code) | 1,792 | 146 |
| `CompanyIndustrialClassification` | 1,792 | 146 |
| `Listingstatus` | 1,792 | **0** |
| `CompanyCategory` | 1,792 | **0** |
| `CompanySubCategory` | 1,792 | **0** |
| `CompanyClass` | 1,792 | **0** |
| `AuthorizedCapital` | 1,792 | **0** |
| `PaidupCapital` | 1,792 | **0** |
| `CompanyIndian/Foreign Company` | 1,792 | **0** |
| `nic_code` | 0 | 0 |

**CDM exports:** the columns are unknown, because we did not export a file. MCA's field definitions [S21] include state code, category, sub-category, class, status, registration date, listing status and capital. That document has no LLPIN entry.

### 10.6 Can we retrieve one record, and what if it is absent?

| Case | Official API | Status |
|---|---|---|
| No key | HTTP 400, `"Authorization field missing"` | **VERIFIED** |
| Invalid key | HTTP 403, `"Key not authorised"` | **VERIFIED** |
| Valid key, record exists | One record through `filters[CIN]` | UNVERIFIED: documented by a developer example [S14] |
| Valid key, record absent | Probably HTTP 200 with an empty `records` list | **ASSUMPTION** |

The mirror returns HTTP 404 for an absent record. That is the mirror's own design and says nothing about the official API.

If the assumption holds, the application must check for an **empty list**, not an error code. It must also keep "not found" separate from "lookup failed".

### 10.7 Are there documented rate limits?

**No official documentation was found.** The API's error responses carry no rate-limit headers (**VERIFIED**). Everything else is UNVERIFIED:

- Two projects handle HTTP 429, "too many requests", so some limit probably exists [S14][S22].
- The public sample key is reportedly limited to 10 records per request [S14].
- Maximum records per request are reported as 1,000 [S22][S24] or 10,000 [S23]. This doesn't affect single lookups.

The application should therefore look up only a few identifiers at once, and treat HTTP 429 as "register temporarily unavailable".

### 10.8 New risk: the API may block foreign servers

The mirror's code says that servers in the US "hit TCP blocks/timeouts" when calling `api.data.gov.in`, so it sends its requests through a server in Mumbai [S22]. **UNVERIFIED** by us, but specific and recent.

Many hosting services use US servers by default. The app could work on a laptop in India and then fail once deployed. Our backend should run in an **Indian region**, and this should be tested before building on it. This is a requirement for choosing a host, not a technology choice.

### 10.9 data.gov.in compared with the MCA CDM portal

| | data.gov.in | MCA CDM portal (`mcacdm.nic.in`) |
|---|---|---|
| Owner | Government open data platform, using MCA data | MCA itself |
| Single-record lookup | Yes, reported | No, export only |
| API | **Yes** | None found |
| Access | API key | Captcha for each export; no login seen on the page |
| Filters | By field, exact match | State and industry only |
| LLPs | In the same dataset | Separate export |
| Foreign companies | In the same dataset | Separate export |
| Data date | Reported as 13 October 2026 | None shown on the page |
| Useful for our app | **Yes** | As a manual cross-check and for field definitions |

The CDM portal may hold newer data, but we could not confirm that. The captcha is there to stop automated use, so the application must not try to bypass it.

### 10.10 Conclusion

**The recommended approach in section 7 still stands, on one condition:** the authenticated tests below must pass first.

| # | Test with a valid key | What it settles |
|---|---|---|
| 1 | Look up `L17110MH1973PLC019786` | Single lookup and real field names |
| 2 | Look up `U68100DL2026PTC469223` (3 August 2026) | **The November 2023 question** |
| 3 | Look up `AAA-0001` and `ADA-3588` (21 July 2026) | LLP coverage, old and new |
| 4 | Look up `U99999MH2020PTC999999` | Response for an absent record |
| 5 | Read `updated_date` and the response headers | Data date and rate limits |
| 6 | Repeat test 1 from the hosting provider | Foreign server blocking |

**If test 2 finds nothing**, the official API may be an older copy than the mirror suggests. We would then need to show the data date clearly and reconsider the data source before building.

### 10.11 Additional sources

| Ref | Source | Type | Date |
|---|---|---|---|
| S21 | [MCA CDM: Metadata for Master Data and Financials](https://mcacdm.nic.in/docs/metadata.pdf) | **Official** | 24 Jul 2025 |
| S22 | Mirror source code: [relay](https://github.com/shrinivas-sn/india-company-master-api/blob/HEAD/api/data-gov.js), [import script](https://github.com/shrinivas-sn/india-company-master-api/blob/HEAD/backend/scripts/ingest.js) | Developer project | n/a |
| S23 | [CapitalScope: data sources](https://capitalscope.farbeenterprise.com/sources) | Secondary | n/a |
| S24 | [Apify: publicrows](https://apify.com/publicrows/mca-company-master) | Provider | n/a |
| S25 | [MCA: Data Sharing and Dissemination Framework](https://mcacdm.nic.in/docs/Data_Sharing_and_Dissemination_Framework.pdf) | **Official, draft for review** | Nov 2026 |
| S26 | [MCA: Data Framework, dataset details and access classification](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf) | **Official** | 17 Nov 2026 |
| S27 | [MCA CDM: Company Master Details](https://mcacdm.nic.in/company-master-details) | **Official** | n/a |

---

## 11. API Feasibility Test Results — 29 December 2026

These are results from the **official** data.gov.in API, using our own key. **Where this section and an earlier one disagree, this section is correct.** No keys appear here. All tests ran from one computer in India, not from a hosting provider.

### 11.1 Results at a glance

| # | Test | Result | Status |
|---|---|---|---|
| 1 | Connectivity | Works | VERIFIED |
| 2 | Records after 3 November 2023 | **Yes. Newest is 5 August 2026** | VERIFIED |
| 3 | Field names | 16 fields, exactly as documented | VERIFIED |
| 4 | Single CIN lookup | Works, one exact record | VERIFIED |
| 5 | Single LLPIN lookup | Works through the `CIN` field | VERIFIED |
| 6 | Absent identifier | HTTP 200 with an empty list | VERIFIED |
| 7 | Separate LLP resource | None found | VERIFIED for dataset titles |
| 8 | Rate limits | None documented, but **a limit exists** | Limit VERIFIED; threshold unknown |

Two problems were also found: **requests sometimes hang** (11.10), and **companies from Chhattisgarh are missing** (11.11).

### 11.2 Test 1: connectivity

- **Test:** one record requested from dataset `4dbe5667-7b6b-41d7-82af-211562424d9a`.
- **Result:** HTTP 200 in 1.2 seconds.
- **Evidence:** `"status": "ok"`, `"total": 3738721`, title "Registrars of Companies (RoC)-wise Company Master Data", organisation "Ministry of Corporate Affairs".
- **Status:** VERIFIED.

### 11.3 Test 2: data freshness

- **Test:** sorted records by registration date, newest first, and counted records on selected dates.
- **Result:** the data continues well past November 2023. **The newest genuine registration date is 5 August 2026.**
- **Status:** VERIFIED.

| Registration date | Records |
|---|---|
| 3 November 2023 | 855 |
| 6 November 2023 | 1,081 |
| 2 June 2025 | 1,310 |
| 1 June 2026 | 1,820 |
| 3 August 2026 | 1,350 |
| **5 August 2026** | **413** |
| 6–20 August, and four later dates to 12 October 2026 | 0 |

- **Catalog date versus record date:** the API gives `updated_date` as 13 October 2026. That is when the dataset was published. Its records stop about ten weeks earlier.
- **The November 2023 note:** it does not describe what the API returns. It does not appear in the API's own description of the dataset. Its origin is unknown.
- **Limitation:** two records sort above the genuine dates because their dates are impossible (years 9076 and 5600).

### 11.4 Test 3: response fields

- **Test:** compared the field list returned by the API with section 10.5.
- **Result:** all 16 names match exactly: `CIN`, `CompanyName`, `CompanyROCcode`, `CompanyCategory`, `CompanySubCategory`, `CompanyClass`, `AuthorizedCapital`, `PaidupCapital`, `CompanyRegistrationdate_date`, `Registered_Office_Address`, `Listingstatus`, `CompanyStatus`, `CompanyStateCode`, `CompanyIndian/Foreign Company`, `nic_code`, `CompanyIndustrialClassification`.
- **Status:** VERIFIED.
- **Details that matter for the application:**
  - Every value is text, including dates (`2025-08-26`) and amounts (`500000.00`).
  - Fields that don't apply to LLPs are **empty text** (`""`), not missing.
  - `CompanyStateCode` holds a lowercase state name, such as `gujarat`.
  - `CompanyIndian/Foreign Company` is inconsistent: `India` in one record and `91` in another. It should not be used.

### 11.5 Test 4: individual CIN lookup

- **Test:** `filters[CIN]=L17110MH1973PLC019786`.
- **Result:** exactly one record, the expected one, in 0.5 seconds.
- **Evidence:** `"total": 1`; RELIANCE INDUSTRIES LIMITED, Listed, `maharashtra`, 1973-05-08, class Public.
- **Status:** VERIFIED.
- **Limitation:** matching is exact. These variants of valid identifiers all returned nothing: lowercase, extra spaces, a missing last character, a missing LLPIN hyphen, and two CINs joined by a comma. The application must tidy the input first and send **one request per identifier**.

### 11.6 Test 5: individual LLPIN lookup

- **Test:** `filters[CIN]=AAA-0565`.
- **Result:** exactly one record.
- **Evidence:** `"total": 1`; TERRA NOVA SUPPLY SERVICES LLP, `haryana`, 2010-01-04, Active. Listing status, class, category, sub-category and capital are empty.
- **Also tested:** `AAA-0001` (2009) and `ADA-3588` (21 July 2026) were both found.
- **Status:** VERIFIED.

### 11.7 Test 6: absent identifier

- **Test:** `U99999MH2020PTC999999` and `ZZZ-9999`, both correctly formatted.
- **Result:** HTTP 200, not an error.
- **Evidence:** `"status": "ok"`, `"total": 0`, `"count": 0`, `"records": []`.
- **Status:** VERIFIED. The assumption in 10.6 was correct.
- **Real entities can also be absent.** A company and an LLP shown as recent on FileSure's site (`U46620TS2026PTC220864` and `ADA-9936`) returned the same empty result.
- **Limitation:** a misspelled filter name also returns an empty list with HTTP 200. A bug in our code could look like "company not found", so the application should be tested against a known company.

### 11.8 Test 7: separate LLP resource

- **Test:** searched the platform's own list of APIs at `https://api.data.gov.in/lists`. We learned of this address from an open-source client [S28], not from official documentation.
- **Result:** no LLP Master Data resource found.
- **Evidence:** none of the 154 datasets listed under the Ministry of Corporate Affairs mentions LLPs in its title. The only two titles on the platform matching "LLP" are statistics, not registers.
- **The company catalog:** it holds 128 datasets, and **only one is active**: the one we use. The others are old copies dated 2015 to 2021.
- **Status:** VERIFIED for titles. We did not open every dataset. This is not a problem, because LLPs are in the company dataset.

### 11.9 Test 8: rate limits

| | Finding | Status |
|---|---|---|
| **Documented** | No official limit found | n/a |
| **Response headers** | `x-ratelimit-limit: -1` and `x-ratelimit-remaining: 0` on successful responses. These don't describe the limit we hit | VERIFIED |
| **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
| **Recovery** | Working again when next checked, within minutes. The exact time was not measured | VERIFIED |
| **Second measurement** | 60 lookups in 69 seconds did **not** trigger it | VERIFIED |

- **Limitation:** the threshold is unknown and is not a simple fixed number per minute. We stopped rather than keep testing a public service.

### 11.10 Problem found: requests sometimes hang

Successful lookups usually took 0.3 to 0.6 seconds. Some requests never answered:

| Run | Lookups | Correct | Timed out |
|---|---|---|---|
| One at a time, 20-second limit | 15 | 14 | 1 |
| Five at a time, 20-second limit | 45 | 33 | **12** |
| One at a time, 10-second limit | 60 | 56 | 4 |

- **Every answered lookup in these runs was correct.** No wrong record was returned.
- In two of the three five-at-a-time rounds, a whole group of five hung together.
- The same identifiers worked in other attempts, so the identifiers are not the cause.
- **Status:** VERIFIED as observed. **The cause is unknown**: it could be the API, our network, or how connections are reused.

### 11.11 Problem found: missing Chhattisgarh companies

- **Test:** searched by state, by registrar, and for one known company.
- **Result:** Chhattisgarh has 2,539 records, but sorting them shows only LLPs and foreign companies. **No Indian company was found.**
- **Evidence:** Godawari Power and Ispat Limited, a listed company from Raipur, has the CIN `L27106CT1999PLC013756` in its stock exchange filings [S29]. The API returns nothing for its CIN or its name.
- **Status:** VERIFIED for this company. The wider gap is strongly indicated.
- **Effect:** every Chhattisgarh company will show as "not found". This is another reason never to say "does not exist".

### 11.12 Corrections to earlier sections

1. **State codes (2.3):** Chhattisgarh's `CT` is used in a real listed company's CIN. Sikkim's `SK` appears in official records. Both can be added to the known list. `CG` remains unconfirmed.
2. **Year rule (section 5):** we proposed rejecting future years. The official register contains CINs such as `U99999DL9999PLC905030`. These are probably old placeholders, but MCA did record them. **We now recommend a warning, not an error.**
3. **Request size (7):** several identifiers cannot be combined in one request.

### 11.13 Is data.gov.in suitable for the MVP?

**Yes, with conditions.** An MVP (minimum viable product) is the smallest version that meets the assignment. The API supplies every required field for companies, and every field that applies to LLPs, at no charge so far.

| Condition | Why |
|---|---|
| Offline validation never waits for the API | The API can hang or block us |
| Each lookup has a short time limit, about 8 seconds, and one retry | Some requests never answer |
| Look up no more than 2–3 identifiers at once | Larger groups hung more often |
| Limit each submission to about 25 identifiers | Keeps well below the level where we were blocked. The number is our judgement |
| Remember recent results for a while | Repeated lookups use up the limit |
| Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
| Show "register data up to 5 August 2026" | Newer companies are absent |

### 11.14 Remaining risks

| Risk | Status |
|---|---|
| **The API may block or slow our hosting provider** | **Not tested. The most important remaining risk** |
| All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
| Hanging requests | Reduced by the time limit and retry, not removed |
| Missing Chhattisgarh and recent companies | Cannot be fixed with this source; needs clear wording |
| Impossible dates in the register | Check dates before showing them |

### 11.15 Recommended next step

1. **Write `docs/requirements.md`:** validation rules, exact error messages, result states and limits, based on this research.
2. **Choose the architecture and host**, with a server region in India as a requirement.
3. **First development task: deploy one minimal lookup to that host** and repeat test 4 from there. This settles the last major risk before the rest is built.

### 11.16 Additional sources

| Ref | Source | Type | Date |
|---|---|---|---|
| S28 | [datagovindia client source code](https://github.com/econabhishek/datagovindia/blob/HEAD/R/key_func.R) | Open-source project | n/a |
| S29 | [Godawari Power and Ispat: annual report 2024–25, NSE](https://nsearchives.nseindia.com/annual_reports/AR_27746_GPIL_2024_2025_A_10026837_26082025201408.pdf) (seen as a search extract) | Company filing | Aug 2025 |
