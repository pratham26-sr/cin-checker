# Project Setup Guidance (1)

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 29 December 2026, 14:41:06 IST |
| Last updated | 29 December 2026, 15:36:10 IST |
| Messages | 14 from the user, 15 from ChatGPT |
| Conversation ID | `6b337929-0644-83e8-954f-b464b2272e52` |

This conversation was branched in ChatGPT from "Project Setup Guidance", so it opens with a message that is also in that one.

---

## 1. ChatGPT · 29 December 2026, 14:27:12 IST

I've reviewed the complete research document. My verdict: **the research is good enough to move towards implementation planning, but I want to correct a few validation decisions and resolve one major data-source risk first.**

You have done something valuable here: you've distinguished between an identifier being correctly formatted and an actual company being found in a register. That distinction should be central to CIN Checker.

## 1. Review of the proposed validation rules

Here is what I approve and what I would change.

| Rule | Decision | Reason |
|---|---|---|
| Empty input | Approve | Basic input handling |
| CIN length = 21 | Approve | Supported by the observed format |
| CIN position checks | Approve | Checks the identifier's structure |
| Year cannot be future | Change to warning | Not established by an official specification |
| Unknown state code | Warning | New registrar codes may appear |
| Unknown type code | Warning | Published lists are incomplete |
| LLPIN format | Approve provisionally | Matches all 146 sampled records |

### Three important changes

**A. Don't reject a CIN because its state or type code is unknown.**

For example, if a new registrar code appears tomorrow, our application shouldn't incorrectly reject a legitimate identifier.

Instead:

- Format errors → Invalid.
- Unknown state code → Warning.
- Unknown type code → Warning.
- Unknown year → Warning, if outside our supported range.

**B. Don't silently correct identifiers.**

We can:
- Trim spaces around an identifier.
- Convert lowercase letters to uppercase.
- Preserve the original input for display.

But don't automatically replace `O` with `0` or accept arbitrary internal spaces. Those could change the identifier.

**C. Define duplicate handling.**

If someone enters the same CIN three times, we should avoid making three API requests.

My recommendation:
- Preserve the original input order.
- Perform one lookup per unique normalized identifier.
- Display the result for each original entry.

## 2. The biggest problem: data.gov.in freshness

<badge color="danger">Important limitation</badge>

The official catalog confirms that the Company Master Data resource says its records are only up to 3 November 2023, despite the catalog metadata showing an October 2026 update. <Cite refs={["turn994829search0","turn994829search1"]}/>

This means we cannot advertise the dataset as current company information.

Also, the research's claim that LLP records are stored in the same dataset's `CIN` field needs separate verification against the actual API schema.

I would not spend too much time trying to make this historical dataset our primary source.

**My preference:** Test data.gov.in with your own key, but keep FileSure's API as a possible alternative if it offers a usable candidate/demo allowance.

## 3. Architecture decision

I approve this architecture:

<box border radius="lg" padding={3} gap={3}>
  <box align="center" gap={1}>
    <badge color="info">Frontend</badge>
    **Single-page CIN Checker**
    <text color="secondary" size="xs">Multiple identifiers, input feedback, result cards</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(59,130,246,0.08)" radius="md" padding={3} align="center">
    **Validation module**
    <text color="secondary" size="xs">CIN / LLPIN format and structural checks</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box border radius="md" padding={3} align="center">
    **Backend API**
    <text color="secondary" size="xs">Input limits, deduplication, lookup orchestration</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(22,163,74,0.08)" radius="md" padding={3} align="center">
    **External data provider**
    <text color="secondary" size="xs">data.gov.in initially, alternative provider if needed</text>
  </box>
</box>

No database, authentication, Redis, or unnecessary infrastructure for this deadline.

## 4. What I want you to do next

Before implementation, we need one practical experiment.

Ask Claude to create a small API feasibility test, not the application itself.

<WritingBlock id="62419" variant="chat_message">I have reviewed docs/research.md.

My decisions:

1. Approve the offline-first architecture.
2. Approve CIN and LLPIN format validation.
3. Unknown state and company type codes must generate warnings, not errors.
4. Future incorporation years should generate warnings until officially verified.
5. Normalize surrounding whitespace and letter case, but never automatically replace characters.
6. Deduplicate normalized identifiers for external lookups while preserving input order.

Before application implementation, I want a focused API feasibility experiment.

Investigate:

A. data.gov.in
- Test the Company Master Data resource using my own API key.
- Inspect the actual response fields.
- Test an exact CIN lookup.
- Determine whether a separate LLP dataset exists.
- Test an LLPIN lookup if an appropriate resource exists.
- Confirm actual response dates and limitations.

B. FileSure API
- Inspect its official documentation and free testing options.
- Determine whether the assignment permits using it.
- Do not spend money or consume paid credits without approval.

SECURITY:
- My API key will be stored in a local .env file.
- Never print it in terminal output, source code, logs or AI conversation logs.
- Never commit .env.
- Check that .env is covered by .gitignore.

DELIVERABLE:
Create docs/api-feasibility.md with:
- Tested endpoints (without secrets)
- HTTP status codes
- Sanitized response examples
- Actual field names
- CIN lookup result
- LLPIN lookup result, if possible
- Data freshness
- Rate limits, if known
- Recommendation

Do not create application code.
Do not install dependencies.
Do not commit anything.
Stop after reporting results.</WritingBlock>

## 5. One thing I need you to do

Have you registered on data.gov.in and obtained your API key yet?

If yes, put it in the local `.env` file yourself. Don't paste it here.

If not, start with the [data.gov.in portal](https://www.data.gov.in/).

---

## 6. Our deadline strategy

Today is December 29. We have until December 31, 11:59 PM IST.

| Work | Priority |
|---|---|
| API feasibility | Critical |
| Finalize requirements | Critical |
| Build validation and lookup | Critical |
| Test edge cases | Critical |
| UI polish | Medium |
| Documentation and README | High |
| AI conversation logs | High |
| Demo video | High |
| GitHub publication | High |

**One teaching rule for our project:** Claude can write the implementation, but you must understand the validation logic, API requests, asynchronous JavaScript, error handling and data transformation. We'll review those as we build.

I don't want you submitting an application that works but that you cannot explain in your evaluation.

<details>
<summary>Web pages listed with this answer (27)</summary>

- Registrars of Companies (RoC)-wise Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data?utm_source=chatgpt.com>
- Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/datasets_webservices/datasets/603037492?utm_source=chatgpt.com>
- Search | Open Government Data (OGD) Platform India <https://data.gov.in/search?title=621+in+1+game%F0%9F%8C%B9k1g.me%F0%9F%8C%B9&utm_source=chatgpt.com>
- data.gov.in API: Pull Any India Government Dataset <https://themineworks.com/blog/india-government-data-api/?utm_source=chatgpt.com>
- data.gov.in API Scraper: India Trade, Mandi Prices, Census · Apify <https://apify.com/themineworks/india-data-gov-scraper?utm_source=chatgpt.com>
- java - How to apply filter to get specified data from data.gov.in api? - Stack Overflow <https://stackoverflow.com/questions/56815485/how-to-apply-filter-to-get-specified-data-from-data-gov-in-api?utm_source=chatgpt.com>
- How to Get Started with the data.gov.in API | DataKhoj <https://datakhoj.in/blog/how-to-get-started-with-the-data-gov-in-api?utm_source=chatgpt.com>
- GitHub - Liladhar-s/Api_Gov: Python API-wrapper for Government of India’s Open Government Data (OGD) platform - data.gov.in · GitHub <https://github.com/Liladhar-s/Api_Gov?utm_source=chatgpt.com>
- data-gov-in-mcp/docs/API.md at main · Yash-Kavaiya/data-gov-in-mcp · GitHub <https://github.com/Yash-Kavaiya/data-gov-in-mcp/blob/main/docs/API.md?utm_source=chatgpt.com>
- OpenAPI-Specification/versions/3.0.3.md at main · OAI/OpenAPI-Specification · GitHub <https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md?utm_source=chatgpt.com>
- Data Gov In · @pipeworx/mcp-data-gov-in | VerifyMCP <https://verifymcp.io/servers/pipeworx-io-data-gov-in/pipeworx-mcp-data-gov-in?utm_source=chatgpt.com>
- data.gov.in API key — register, query datasets & examples · PureDevKit <https://puredevkit.com/api-guides/data-gov-in/?utm_source=chatgpt.com>
- data.gov.in MCP for Indian Government Data Resources | Liner Actions <https://actions.liner.com/actions/data-gov-in?utm_source=chatgpt.com>
- Best Free Open Data and Government APIs for Developers (Build Public Impact Apps for $0) | Dropout Developer <https://dropoutdeveloper.in/best-free-open-data-apis/?utm_source=chatgpt.com>
- Data Gov In MCP Server by pipeworx-io: Remote, 7 Tools <https://serverdex.io/server/io-github-pipeworx-io-data-gov-in?utm_source=chatgpt.com>
- How to apply filter to get specified data from data.gov.in api? <https://exchangetuts.com/how-to-apply-filter-to-get-specified-data-from-datagovin-api-1764178502178821?utm_source=chatgpt.com>
- Electronic Consent Framework - Technology Specifications (Ver 1.1) <https://dla.gov.in/sites/default/files/pdf/MeitY-Consent-Tech-Framework%20v1.1.pdf?utm_source=chatgpt.com#page=6>
- available in string (text) or vice-versa. The data analyst should review all the variables and their data types. If any variable is not as per the expected data type, it should be transformed while finalising the data. Similarly, certain fields can also have a limit to the length of the strings which might not permit characters beyond that thereby leading to incomplete data entry. <https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/National_Guidelines_for_DATA_QUALITY_in_Surveys.pdf?utm_source=chatgpt.com#page=88>
- Data standards | resources.data.gov <https://resources.data.gov/standards/concepts/?utm_source=chatgpt.com>
- Eleven quick tips to build a usable REST API for life sciences <https://journals.plos.org/ploscompbiol/article/file?id=10.1371%2Fjournal.pcbi.1006542&type=printable&utm_source=chatgpt.com#page=3>
- RESTful API <https://www.who.int/api/default/indicators/sfhelp?utm_source=chatgpt.com>
- RESTful API <https://www.who.int/api/default/factfiles/sfhelp?utm_source=chatgpt.com>
- Data.europa.eu - Data Quality Guidelines <https://op.europa.eu/webpub/op/data-quality-guidelines/en/?utm_source=chatgpt.com>
- Data “Of the People, By the People, For the People” | 87 <https://www.indiabudget.gov.in/budget2019-20/economicsurvey/doc/vol1chapter/echap04_vol1.pdf?utm_source=chatgpt.com#page=10>
- Eleven quick tips to build a usable REST API for life sciences <https://pmc.ncbi.nlm.nih.gov/articles/PMC6292566/pdf/?utm_source=chatgpt.com#page=2>
- Examining open government data (OGD) usage in India through UTAUT framework <https://scispace.com/pdf/examining-open-government-data-ogd-usage-in-india-through-1b4d5im7jh.pdf?utm_source=chatgpt.com#page=7>
- CS API Reference <https://tools.cdc.gov/api/docs/info.aspx?utm_source=chatgpt.com>

</details>

## 2. User · 29 December 2026, 14:41:06 IST

i was making account on data.gov.in. It took me to meripehchaan site

<details>
<summary>ChatGPT's reasoning notes · 14:41:20</summary>

**Searched 9 websites**

</details>

*Worked for 8s*

## 3. ChatGPT · 29 December 2026, 14:41:12 IST

That's expected. **MeriPehchaan is the Government of India's National Single Sign-On (NSSO) platform.** Government portals can redirect users there to register or sign in with one identity, rather than maintaining a separate account for every service.

So, being redirected from data.gov.in to MeriPehchaan does not by itself indicate anything suspicious.

I checked the official portal. MeriPehchaan is operated under MeitY, with C-DAC, Digital India Corporation and NIC as implementing agencies. <Cite refs={["turn184501search0","turn184501search5"]}/>

**What to do next:**

1. Continue with registration if the address is `meripehchaan.gov.in`.
2. You can register using the basic details requested, or use an existing DigiLocker, e-Pramaan or JanParichay account.
3. Complete the OTP verification.
4. Return to data.gov.in after authentication and continue the API-key registration process.

Official links:
- <Link ref="turn184501search0" title="MeriPehchaan official website"/>
- <Link ref="turn184501search1" title="Login and registration instructions"/>

**One important thing for FileSure:** Creating a MeriPehchaan account does not automatically mean you have a data.gov.in API key. We still need to complete the separate API registration and obtain the key.

Tell me what page you see now—registration form, login, or an identity verification step? Don't share your OTP, password, or Aadhaar number here.

<details>
<summary>Web pages listed with this answer (18)</summary>

- MeriPehchaan | Govt. of India <https://meripehchaan.gov.in/>
- MeriPehchaan | Govt. of India <https://meripehchaan.gov.in/Login>
- MeriPehchaan | Govt. of India <https://meripehchaan.gov.in/Faq>
- MeriPehchaan | Govt. of India <https://meripehchaan.gov.in/?trk=public_post_main-feed-card_reshare-text>
- MeriPehchaan | Govt. of India <https://meripehchaan.gov.in/contactus>
- MeriPehchaan | Govt. of India <https://meripehchaan.gov.in/Terms>
- Citizen’s Charter for Ministry of Electronics and Information Technology (MeitY) - 2025-26 <https://www.meity.gov.in/static/uploads/2025/07/f1d5952d00b34ba94296986a7899740b.pdf#page=7>
- Microsoft Word - Relook Revisit CCC 2024-25 <https://www.meity.gov.in/static/uploads/2024/10/4ceddce45904c71a36ef6ed7c7143665.pdf#page=5>
- Website of MeriPehchaan - National Single Sign-On (NSSO) | Information Technology | Science, IT & Communication | Category | National Portal of India <https://www.india.gov.in/category/science-it-communication/subcategory/information-technology/details/website-of-meripehchaan-national-single-sign-on-nsso>
- Meri Pehchaan (NSSO) – NeGD – National e-Governance Division <https://negd.gov.in/our_projects/meri-pehchaan-nsso/>
- JanParichay | End-User Manual <https://janparichaystag.meripehchaan.gov.in/v1/pehchaan/User%20Manual.pdf#page=4>
- JanParichay | End-User Manual <https://janparichaystag.meripehchaan.gov.in/v1/pehchaan/User%20Manual.pdf#page=9>
- Pehchaan <https://dlpartners.meripehchaan.gov.in/>
- Pehchaan <https://dlpartners.meripehchaan.gov.in/welcome/terms>
- Pehchaan <https://dlpartners.meripehchaan.gov.in/welcome/>
- Gem - OpenForge <https://openforge.gov.in/openforge/meri-pehchaan.php>
- You can register for <https://www.nic.in/wp-content/uploads/2023/04/SSO-Launch.pdf#page=2>
- eGov Products & Services <https://informatics.nic.in/uploads/pdfs/db3db42e_info_jan_2023.pdf#page=34>

</details>

## 4. User · 29 December 2026, 14:41:50 IST

now it is asking for e-kyc

## 5. ChatGPT · 29 December 2026, 14:41:51 IST

Okay. Before proceeding, let's make sure what it's asking for.

**e-KYC is an electronic identity verification step.** MeriPehchaan may require it to verify your identity before completing registration or enabling access to a government service.

A few precautions:
- Check that the address bar still shows the official `meripehchaan.gov.in` domain.
- Read which verification method it is requesting (Aadhaar OTP, DigiLocker, etc.).
- Never share your Aadhaar number, OTP, or identity documents here.

**What exactly does the page say?** Is it asking you to verify through Aadhaar OTP, or does it show another e-KYC method?

You don't need to complete e-KYC just for our project until we understand whether it's actually required for the data.gov.in API registration.

## 6. User · 29 December 2026, 14:42:10 IST

aaadhar

## 7. ChatGPT · 29 December 2026, 14:42:10 IST

It's asking for **Aadhaar-based e-KYC**, likely to verify your identity through an OTP sent to the mobile number linked to your Aadhaar.

Before proceeding:

1. Confirm the website address is exactly `meripehchaan.gov.in` (or that you reached it through the official data.gov.in portal).
2. Check whether it offers an alternative verification method, such as DigiLocker.
3. If you're comfortable with Aadhaar verification, proceed only through the official page.
4. Never share your Aadhaar number or OTP with me or anyone else.

**One question:** Does it give you an option to skip Aadhaar e-KYC or use DigiLocker instead?

For FileSure, let's avoid sharing more personal information than the portal actually requires.

## 8. User · 29 December 2026, 14:47:48 IST

ok registered. skipped e-kyc due to some issue

## 9. ChatGPT · 29 December 2026, 14:47:48 IST

Great. Skipping e-KYC is fine for now. Let's see whether the basic registration is sufficient to access data.gov.in.

**Next steps:**

1. Return to [data.gov.in](https://www.data.gov.in/).
2. Sign in using your MeriPehchaan account.
3. Open your account/profile section.
4. Look for **My Account**, **API Key**, or **Generate API Key**.
5. If it allows you to generate a key, do that.

Don't paste the API key here. Keep it locally in your project's `.env` file.

**Tell me what happens when you sign in to data.gov.in:** does it open your dashboard, or does it ask you for additional verification?

## 10. User · 29 December 2026, 14:48:20 IST

there is apis section in which we have to search for api

<details>
<summary>ChatGPT's reasoning notes · 14:48:23</summary>

**Searched 1 website**

</details>

*Worked for a couple of seconds*

## 11. ChatGPT · 29 December 2026, 14:48:21 IST

Yes, you're in the right place. The **APIs section is where we need to find the Company Master Data API**—we don't want to generate a random API or choose an unrelated dataset.

For FileSure, we're looking for the government dataset named:

**Registrars of Companies (RoC)-wise Company Master Data**

This is the resource we identified in our research. One important limitation: its catalogue says the data is available only up to **3 November 2023**, even though the catalogue itself was updated later. So we must test its actual usefulness before relying on it.

Follow these steps:

1. Search for **Registrars of Companies (RoC)-wise Company Master Data**.
2. Open the result published by the **Ministry of Corporate Affairs**.
3. Look for the **Data API** option.
4. Open it and inspect whether it shows API details, parameters, or an option to generate an API key.

You can also open the [official dataset directly](https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data).

**For now, don't generate or use anything yet.** Send me a screenshot of the API details page once you open it. I'll help you identify:
- The API endpoint
- Required parameters
- Whether CIN filtering is supported
- Whether LLP records are available

We'll test the API before asking Claude to integrate it into our application.

<details>
<summary>Web pages listed with this answer (3)</summary>

- Registrars of Companies (RoC)-wise Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data>
- Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/datasets_webservices/datasets/603037492>
- Search | Open Government Data (OGD) Platform India <https://data.gov.in/search?title=621+in+1+game%F0%9F%8C%B9k1g.me%F0%9F%8C%B9>

</details>

## 12. User · 29 December 2026, 14:49:23 IST

**Company State Code\***&#x53;elect andaman and nicobar islandsandhra pradesharunachal pradeshassambiharchandigarhchattisgarhdadra & nagar havelidaman and diudelhigoagujaratharyanahimachal pradeshjammu & kashmirjharkhandkarnatakakeralaladakhlakshadweepmadhya pradeshmaharashtramanipurmeghalayamizoramnagalandorissapondicherrypunjabrajasthansikkimtamil nadutelanganatripurauttar pradeshuttarakhandwest bengal
The fields marked with **\*** are mandatory
puzzle Granularity:**Monthly**

folder symlink Reference URL of Resource:**NA**

file text Sourced Webservices/APIs:[Company Master Data](https://www.data.gov.in/datasets_webservices/datasets/603037492 "Company Master Data")

file earmark Note:

**Figures Authorized Capital and Paid up Capital are in INR; NA: Not Available The data upto 3rd November 2023.**

file earmark Fields:**CIN, CompanyName, CompanyROCcode, CompanyCategory, CompanySubCategory plus square**

file earmark Keywords:**NA**

*Worked for a couple of seconds*

## 13. ChatGPT · 29 December 2026, 14:49:27 IST

This is the dataset's **API filter form**, and we've learned a few important things.

### What these fields mean

| Field | Meaning |
|---|---|
| Company State Code* | Select the state whose company records you want |
| Granularity | Monthly data |
| Reference URL | Not provided |
| Sourced Webservices/APIs | Company Master Data |
| Fields | CIN, CompanyName, CompanyROCcode, CompanyCategory, CompanySubCategory, etc. |

<badge color="warning">Important limitation</badge> The dataset explicitly says its data is available only up to **3 November 2023**. It may not be suitable as the live company lookup source for our project.

### What should you do now?

For a first experiment:

1. Select **Haryana** in Company State Code.
2. Keep granularity as Monthly.
3. Look for the option to view or generate the API.
4. Don't assume this selection will give us a direct CIN lookup. We need to inspect the actual API parameters and response.

**Why Haryana?** Just as a test selection. Our final application must support identifiers from all relevant states, not just Haryana.

Send me the next screen after selecting Haryana. We'll establish whether the API supports filtering by CIN or whether it only provides state-wise records.

## 14. User · 29 December 2026, 14:52:23 IST

| CIN      | Company Name                       | Company ROCcode | Company Category | Company Sub Category | Company Class | Authorized Capital | Paidup Capital | Company Registrationdate Date | Registered Office Address                                                                                              | Listingstatus | Company Status | Company State Code | Company Indian/Foreign Company | Nic Code | Company Industrial Classification     |
| -------- | ---------------------------------- | --------------- | ---------------- | -------------------- | ------------- | ------------------ | -------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------- | -------------- | ------------------ | ------------------------------ | -------- | ------------------------------------- |
| AAA-0043 | UDGAM INTERNATIONAL LLP            | ROC Haryana     |                  |                      |               |                    |                | 2009-06-22                    | HOUSE NO.-897 SECTOR-45,GURGAON,Gurgaon,Haryana,India-122003                                                           |               | Strike Off     | haryana            |                                |          | Trading                               |
| AAA-0395 | ROCKONN INDUSTRIES LLP             | ROC Haryana     |                  |                      |               |                    |                | 2009-11-19                    | E-145, GROUND FLOOR, SUSHANT SHOPPING ARCADE, SUSHANT LOK-1 ,,GURGAON,Gurgaon,Haryana,India-122001                     |               | Strike Off     | haryana            |                                |          | Trading                               |
| AAA-0402 | TECHASTEN CONSULTANCY SERVICES LLP | ROC Haryana     |                  |                      |               |                    |                | 2009-11-20                    | 1463, SECTOR 15, PART II,GURGAON,Gurgaon,Haryana,India-122001                                                          |               | Strike Off     | haryana            |                                |          | Business Services                     |
| AAA-0557 | JUSTCALL INDIA PUBLIC SERVICES LLP | ROC Haryana     |                  |                      |               |                    |                | 2009-12-31                    | SHOP NO. 80, 1ST FLOOR SECTOR 17 A, HUDA MAIN MARKET,GURGAON,Gurgaon,Haryana,India-122001                              |               | Strike Off     | haryana            |                                |          | Business Services                     |
| AAA-0563 | TECH ADROIT SOFTWARE & STUDIOS LLP | ROC Haryana     |                  |                      |               |                    |                | 2010-01-04                    | HOUSE NO. 829, POCKET-E SECTOR-21,GURGAON,Gurgaon,Haryana,India-122016                                                 |               | Strike Off     | haryana            |                                |          | Business Services                     |
| AAA-0565 | TERRA NOVA SUPPLY SERVICES LLP     | ROC Haryana     |                  |                      |               |                    |                | 2010-01-04                    | SCO-15, IIND FLOOR, DISTRICT SHOPPING CENTRE, SECTOR 23A,GURGAON,Gurgaon,Haryana,India-122017                          |               | Active         | haryana            |                                |          | Trading                               |
| AAA-0573 | KAMAL CED SOLUTIONS LLP            | ROC Haryana     |                  |                      |               |                    |                | 2010-01-06                    | PLOT NO. 254, SECTOR - 6, I.M.T. MANESAR,MANESAR,Gurgaon,Haryana,India-122005                                          |               | Active         | haryana            |                                |          | Business Services                     |
| AAA-1113 | RUDRA SOFTTECH LLP                 | ROC Haryana     |                  |                      |               |                    |                | 2010-04-13                    | U-12/22, G. F. DLF PHASE - III,GURGAON,Haryana,India-122001                                                            |               | Active         | haryana            |                                |          | Business Services                     |
| AAA-1178 | RAHI INTERNATIONAL TOURS LLP       | ROC Haryana     |                  |                      |               |                    |                | 2010-04-22                    | E-31, SF, RIGHT SIDE, DAYAL BAGH COLONY NR SHEMROCK SCHOOL, CHARMWOOD VILLAGE,FARIDABAD,Faridabad,Haryana,India-121003 |               | Strike Off     | haryana            |                                |          | Transport, storage and Communications |
| AAA-1216 | STR ENTERPRISES LLP                | ROC Haryana     |                  |                      |               |                    |                |                               |                                                                                                                        |               |                |                    |                                |          |                                       |

*Worked for a couple of seconds*

## 15. ChatGPT · 29 December 2026, 14:52:25 IST

Excellent. This is actually a useful discovery for FileSure. The records reveal something important that we hadn't conclusively established from the research.

## What we've learned

**1. LLP records are present in this dataset.**

Look at the first column:

- `AAA-0043`
- `AAA-0395`
- `AAA-0402`
- `AAA-0565`

These are LLPINs, not conventional 21-character CINs.

So the dataset appears to store LLPINs in the field named `CIN`. This gives us evidence that the same dataset can contain both company and LLP records.

**2. We can retrieve useful information for LLPINs.**

For example, using `AAA-0565`, the dataset provides:

- Company name: TERRA NOVA SUPPLY SERVICES LLP
- ROC: ROC Haryana
- Registration date: 2010-01-04
- Registered office address
- Status: Active
- State: Haryana

This is valuable for our seven-field result design.

**3. There are missing fields.**

Some records have blank registration dates, addresses, or statuses. Our application must handle missing values instead of displaying misleading information.

**4. The freshness limitation remains.**

The dataset explicitly says its data is available only up to 3 November 2023. We cannot present its results as current company status without qualification.

## What I want you to investigate next

Before we integrate anything, we need to establish whether this API can search individual identifiers or only return state-wise records.

Try the following:

1. Find the API parameters or API URL generated for this dataset.
2. Check whether it supports filtering by `CIN`.
3. If possible, test `AAA-0565` as the CIN filter.
4. Check whether it returns just that record or a large state-wise dataset.

**Don't download all state records or start coding yet.**

## One update to our research

We should now add this finding to `docs/research.md`:

- <badge color="success">Verified from observed API output</badge> The Haryana Company Master Data output contains LLPIN-formatted identifiers in the `CIN` column.
- LLPIN records include company name, ROC, registration date, registered address and status, although some fields are missing.
- This supports investigating the dataset as a possible source for both CIN and LLPIN lookups.

Once we see the actual API filtering behavior, we'll decide whether this source is practical for our application.

## 16. User · 29 December 2026, 14:59:32 IST

before all this listen carefully. before making an account and all this i gave the prompt to claude which was :

I have reviewed your research. Before approving the architecture, I need a supplementary investigation.\
\
I independently found the official data.gov.in Company Master Data catalog and noticed an important discrepancy.\
\
The catalog metadata says updated 13 October 2026, but the underlying resource notes that its data is only up to 3 November 2023.\
\
Investigate the following:\
\
1\. Does the data.gov.in API return records newer than November 2023, or is this the same historical snapshot?\
2\. Is there a separate official LLP Master Data dataset and API?\
3\. What exact fields are returned by both resources?\
4\. Can we retrieve an individual record using the API key?\
5\. What happens when a CIN/LLPIN is absent from the dataset?\
6\. Are there documented API rate limits?\
7\. Compare data.gov.in with the current MCA Corporate Data Management portal.\
\
Use official sources wherever possible.\
\
Do not invent API endpoints or claim successful API access without testing it.\
\
Update docs/research.md with a clearly separated supplementary findings section.\
\
Do not implement application code or change the technology stack.\
\
Stop after reporting your findings.







it gave response which is :

I've added the supplementary findings to docs/research.md as section 10, with a note at the top pointing to it. **I still can't fully confirm whether the API has records after November 2023, because that needs an API key and none is set up yet.** Nothing is committed, and no application code was written.

## Answers to your questions

| # | Question                       | Finding                                                                                                                                                                                         |
| - | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 | Records after November 2023?   | **Very likely yes.** In my sample from a third-party copy of this API's data, 252 of 1,940 records are newer, the latest from 3 August 2026. Two other sources also report data to August 2026. |
| 2 | Separate LLP dataset?          | **MCA's Corporate Data Management (CDM) portal has one**, but only as an export behind a captcha. I found none on data.gov.in, where LLPs appear in the company dataset.                        |
| 3 | Fields returned?               | Developer documentation lists 16. LLPs have only 8 filled in, with no listing status, class or category. The official response is still unchecked.                                              |
| 4 | Single-record lookup?          | Documented by a developer example, but not tested by us.                                                                                                                                        |
| 5 | Absent record?                 | Probably an empty list rather than an error. This is an assumption.                                                                                                                             |
| 6 | Rate limits?                   | I found no official documentation.                                                                                                                                                              |
| 7 | data.gov.in or the CDM portal? | Only data.gov.in has an API. The CDM portal is useful for manual checks and official definitions.                                                                                               |

The November 2023 note may be out of date, or belong to a different resource in the catalog. I couldn't read it myself, because data.gov.in asks automated tools to stay off its web pages.

## Two important discoveries

- **I need to correct my first report.** I said I had found no official CIN specification, but MCA's CDM portal publishes one. It matches our 21-character layout exactly. It doesn't list the valid state or type codes, so unknown codes should still give a warning.
- **There is a new deployment risk.** One developer reports that the API blocks servers in the US. Our backend should run in an Indian region, and we should test that early.

## One disclosure

While researching field names, I read the public description of a GitHub project called CIN-Scope. It may be another candidate's submission. I didn't use it as a source in the document.

## What I need from you

1. **Get the API key** from data.gov.in.
2. **Create a file named `.env`** in the project folder containing `DATA_GOV_IN_API_KEY=your_key`. Git already ignores this file. Don't paste the key into this chat.
3. **Compare the resource ID** on the page showing the November 2023 note with `4dbe5667-7b6b-41d7-82af-211562424d9a`.

With the key in place, I can run the first five tests in section 10.10 in a few minutes, and they should settle questions 1 and 3–5. The sixth has to wait until we choose a host. I recommend **not approving the architecture until the first five pass**.



I've stopped here and will wait for your review.

*Worked for a second*

## 17. ChatGPT · 29 December 2026, 14:59:33 IST

I'm following. Let's separate the sequence carefully, because it matters for our next decision.

### What happened, in order

**1. Before creating your data.gov.in account**

You gave Claude a supplementary research task. Its job was to investigate the seven questions, update `docs/research.md`, and stop without implementing anything.

**2. Claude's findings**

Claude updated section 10 of the research document, but explicitly admitted that it had not tested the official API because no API key was available.

Its conclusions were therefore a mixture of:
- Findings from secondary sources and third-party datasets.
- Assumptions about API filtering and missing records.
- Questions still requiring actual API testing.

**3. Claude's recommendation**

It asked you to:
- Obtain a data.gov.in API key.
- Put it in `.env`.
- Compare the resource ID against `4dbe5667-7b6b-41d7-82af-211562424d9a`.

**4. What you did afterward**

You registered through MeriPehchaan, skipped e-KYC because of an issue, reached the APIs section, and found the Company Master Data resource. You then shared its Haryana records with me.

### One distinction I want to preserve

The Haryana records you shared are useful evidence that LLPIN-formatted identifiers appear in the dataset. But we haven't yet established whether those records came from a live API response, a dataset preview, or a downloaded resource.

I won't treat that as a successful API test until we establish it.

I'm listening. Continue.

## 18. User · 29 December 2026, 15:00:40 IST

now keeping all this in mind, tell me the next step

*Worked for a couple of seconds*

## 19. ChatGPT · 29 December 2026, 15:00:42 IST

Our next step should be **verifying that you've opened the exact resource Claude investigated**, before generating an API key or running tests.

Let's do this in order.

### Step 1 — Verify the resource ID

On the Company Master Data page:

1. Find the **Data API / API** section.
2. Open its API details.
3. Find the **Resource ID**.
4. Compare it with the ID Claude mentioned:

`4dbe5667-7b6b-41d7-82af-211562424d9a`

<badge color="success">If they match</badge> We're investigating the same resource.

<badge color="warning">If they don't match</badge> Stop and show me the ID. We need to understand the discrepancy.

### Step 2 — Then we'll get the API key

Once the resource is confirmed, we'll obtain your API key and store it in `.env`, never in the source code or chat.

### Step 3 — Give Claude the API testing task

We'll ask Claude to run the five tests it proposed:

- Check whether records newer than November 2023 exist.
- Inspect actual response fields.
- Test individual CIN lookup.
- Test LLPIN lookup.
- Test what happens when an identifier isn't found.

No application code yet.

**For now, just send me the Resource ID shown on the API details page.**

## 20. User · 29 December 2026, 15:03:03 IST

same resource.

## 21. ChatGPT · 29 December 2026, 15:03:04 IST

Perfect. That confirms we're looking at the same resource Claude investigated.

### Next step: obtain your data.gov.in API key

1. Sign in to data.gov.in.
2. Open your account/profile menu.
3. Look for **My Account** or **API Key**.
4. Generate or retrieve your API key.

Once you have it:

1. Open your `cin_checker` project folder.
2. Create a file named `.env` in the root directory.
3. Add:

```env
DATA_GOV_IN_API_KEY=your_actual_key
```

Don't paste the key here or commit `.env`.

### Then we'll return to Claude

We'll ask it to perform the API feasibility tests from section 10.10 of `docs/research.md`, using your key locally.

**One thing:** Don't ask Claude to implement the application yet. First we need evidence that this API is actually useful for CIN and LLPIN lookups.

Tell me once you've generated the key.

## 22. User · 29 December 2026, 15:05:49 IST

generated the key and uploaded it in .env file in the cin checker folder

<details>
<summary>ChatGPT's reasoning notes · 15:05:53</summary>

**Preparing a safe test**

I’m recommending a temporary, read-only test: verify `.env` stays ignored, have Claude inspect the documented endpoint, use the key without printing it, and report only status and response fields.

**Prepared a safe test**

</details>

*Worked for 4s*

## 23. ChatGPT · 29 December 2026, 15:05:54 IST

Excellent. Now we can move to the most important technical step: **testing the actual data.gov.in API before choosing our backend architecture.**

Don't start writing application code yet.

### Step 1 — Give Claude this prompt

Open Claude Code in your `cin_checker` folder and paste this:

<WritingBlock id="63821" variant="standard">The data.gov.in API key has now been generated and saved in the project's root `.env` file as `DATA_GOV_IN_API_KEY`.

We have confirmed that the Company Master Data resource ID matches:

`4dbe5667-7b6b-41d7-82af-211562424d9a`

I want you to perform the API feasibility investigation proposed in section 10.10 of `docs/research.md`.

**IMPORTANT SECURITY RULES**
- Read the API key from `.env` locally.
- Never print, display, log, or expose the API key.
- Never put the key in source code, documentation, Git commits, or AI chat logs.
- Do not modify `.env` or `.gitignore`.
- Do not commit anything.
- Sanitize API URLs and error messages before displaying results.
- Do not install dependencies unless absolutely necessary. Prefer Node.js built-in capabilities.

**TESTS TO PERFORM**

1. **API connectivity:** Can we successfully call the official Company Master Data API using our key?

2. **Data freshness:** Inspect returned records and determine whether any have registration dates after 3 November 2023. Report the newest date actually observed. Do not confuse catalogue update dates with record dates.

3. **Response fields:** Record the exact field names returned by the actual API response. Compare them with the fields documented in our research.

4. **Individual CIN lookup:** Test a known CIN from our existing research using the documented filter mechanism. Confirm whether exactly the expected record is returned.

5. **Individual LLPIN lookup:** Test `AAA-0565`, which appeared in the Haryana dataset output. Determine whether it can be retrieved through the API using the CIN field.

6. **Absent identifier:** Test a syntactically valid but carefully chosen identifier that is not present in the dataset. Record the actual response behavior. Do not assume an empty list.

7. **Separate LLP resource:** Check whether an official data.gov.in LLP Master Data resource exists. Do not invent endpoints or resource IDs.

8. **Rate limits:** Look for official documentation. Clearly distinguish documented limits from observed behavior.

**IMPLEMENTATION RESTRICTIONS**
- No application code.
- No frontend or backend implementation.
- No technology-stack changes.
- No permanent dependencies.
- Temporary test scripts must be removed after testing.

**DOCUMENTATION**

Update `docs/research.md` with a clearly separated section titled "API Feasibility Test Results — 29 December 2026".

For every test, report:
- Test performed
- Actual result
- Evidence from the API response
- VERIFIED / UNVERIFIED / ASSUMPTION classification
- Limitations or errors

If a test fails, report the failure honestly. Do not fabricate successful results.

At the end, provide:
1. A concise test-results table.
2. Whether data.gov.in is suitable for our CIN Checker MVP.
3. Remaining risks.
4. A recommendation for the next development step.

Stop after reporting your findings. Do not implement the application.</WritingBlock>

### Step 2 — Review Claude's execution

Keep manual file-edit approval enabled. Pay particular attention to:
- Whether it actually makes successful API requests.
- Whether the returned records are newer than November 2023.
- Whether individual CIN and LLPIN lookups work.
- Whether it accidentally exposes your API key.

### Step 3 — Bring the results here

Share Claude's complete response and the updated research findings. We will review the evidence together and decide whether to use data.gov.in or another provider.

**Our goal right now is to eliminate uncertainty, not rush into coding.**

## 24. User · 29 December 2026, 15:25:32 IST

The official API works with your key and is suitable for the MVP, with conditions. The full results are in docs/research.md, section 11.

## 1. Test results

| # | Test                       | Result                                                                             | Status                   |
| - | -------------------------- | ---------------------------------------------------------------------------------- | ------------------------ |
| 1 | Connectivity               | Works; 3,738,721 records                                                           | VERIFIED                 |
| 2 | Data after 3 November 2023 | **Yes. The newest genuine record is from 5 August 2026**                           | VERIFIED                 |
| 3 | Field names                | All 16 match our research                                                          | VERIFIED                 |
| 4 | CIN lookup                 | Returned only the expected record (Reliance)                                       | VERIFIED                 |
| 5 | LLPIN `AAA-0565`           | Found: Terra Nova Supply Services LLP, Haryana                                     | VERIFIED                 |
| 6 | Absent identifier          | A normal "success" response with an empty list                                     | VERIFIED                 |
| 7 | Separate LLP resource      | None found by title; LLPs are in the company dataset                               | VERIFIED for titles only |
| 8 | Rate limits                | None documented, but **I was blocked after about 90 lookups** over several minutes | Threshold unknown        |

The November 2023 note doesn't describe what the API returns. The catalog's 13 October 2026 date is when the dataset was published, not the date of its newest record.

## 2. Is it suitable for the MVP?

**Yes, if the app is built for an unreliable service.** It has every field you need, but the app should:

- Run offline validation without waiting for the API.
- Use a short time limit and one retry, because about 1 in 7 lookups in my timing runs never got an answer.
- Look up only 2–3 identifiers at once, with about 25 per submission.
- Show "register unavailable" separately from "not found".

## 3. Remaining risks

- **Hosting is untested.** The API may block or slow our hosting provider's servers. This is now the biggest risk.
- **Chhattisgarh companies appear to be missing.** Even a listed company, Godawari Power, isn't in the data.
- **Companies registered after 5 August 2026 are missing.**
- **All users share one key,** so several reviewers at once could trigger the block.

I also need to change one rule I proposed. The official register contains CINs with impossible years such as `9999`, so a future year should give a **warning**, not an error.

## 4. Recommended next step

1. Write `docs/requirements.md`, covering the rules, error messages and result states.
2. Choose the architecture and a host with servers in India.
3. Deploy one minimal lookup there first, to settle the hosting risk before building the rest.

## Security and cleanup

- Your key appears only in `.env`. I scanned the project and this project's Claude Code logs, and found it nowhere else.
- I deleted all temporary test scripts and installed nothing.
- `.env`, `.gitignore` and `CLAUDE.md` are unchanged, and nothing is committed.

I've stopped here and will wait for your review.

<details>
<summary>ChatGPT's reasoning notes · 15:25:41</summary>

**Evaluated API feasibility test results**

</details>

*Worked for 8s*

## 25. ChatGPT · 29 December 2026, 15:25:34 IST

This is a major milestone. We now have something we didn't have before: **actual successful API tests, including individual CIN and LLPIN lookups.**

My initial assessment: data.gov.in is a viable candidate for the FileSure MVP. However, I would not call the integration production-ready yet.

There are three particularly important findings:

1. **Both identifier types work.** The API successfully returned a company record using CIN and an LLP record using `AAA-0565`.
2. **Absence is distinguishable from failure.** An empty result means the identifier wasn't found in this dataset; a timeout or blocked request must instead mean the register is unavailable.
3. **The API has an operational limitation.** Blocking after approximately 90 lookups means we need strict concurrency and request controls. We must not treat that observed threshold as a documented rate limit.

## My review: what I would keep and what I would change

| Claude's recommendation | My decision |
|---|---|
| Offline validation first | Approve |
| 25 identifiers per submission | Approve as an initial limit |
| 2–3 concurrent lookups | Approve as a conservative starting point |
| Short timeout and one retry | Approve with conditions |
| India-based hosting | Test before committing to a provider |
| Future CIN year = warning | Approve |
| No separate LLP resource | Accept for MVP, based on the investigation |

One adjustment to the retry policy: retry only transient network errors, timeouts and suitable server errors. Don't retry an empty result or repeatedly retry a rate-limit response. Use a short delay before retrying.

Also, the application must never claim that a company doesn't exist just because it isn't in this particular register snapshot.

## What we should do next

I agree with Claude's first recommendation: create `docs/requirements.md`.

But let's make this a controlled step. We should not ask Claude to start building the application yet.

### Step 1 — Give Claude this prompt

<WritingBlock id="73519" variant="standard">We have reviewed the API feasibility investigation in section 11 of `docs/research.md`.

The official data.gov.in Company Master Data API has passed our initial tests:
- CIN lookup works.
- LLPIN lookup works using the CIN field.
- Individual missing identifiers return an empty result.
- Newer records were observed, with the newest genuine registration date being 5 August 2026.
- The service exhibited blocking after approximately 90 lookups. This is an observed threshold, not a documented rate limit.
- Hosting connectivity is still untested.

I approve moving to requirements definition.

## Your task

Create `docs/requirements.md` for the CIN Checker MVP.

Before writing, inspect:
- `CLAUDE.md`
- `docs/research.md`, especially sections 10 and 11
- The original assignment requirements, if available in the project.

Do not invent missing assignment requirements. Clearly identify anything that needs clarification.

## Cover these sections

1. Project objective and MVP scope.
2. Supported identifiers: CIN and LLPIN.
3. Input handling:
   - Multiple identifiers.
   - Empty input.
   - Whitespace and lowercase normalization.
   - Duplicate identifiers.
   - Invalid formats.
   - Maximum 25 identifiers per submission.
4. CIN validation:
   - 21-character structure.
   - Position-specific character checks.
   - Unknown state and company type codes as warnings.
   - Future incorporation year as a warning, not an error.
5. LLPIN validation.
6. API lookup behavior:
   - Individual identifier lookup.
   - Maximum 2–3 concurrent lookups initially.
   - Short timeout.
   - At most one retry for eligible transient failures, with a delay.
   - No retries for empty results or rate-limit responses.
7. Result states:
   - Invalid format.
   - Valid format, record found.
   - Valid format, record not found in the available register.
   - Register unavailable.
   - Partial result or missing fields.
8. The seven required output fields from the original assignment. Preserve the assignment's exact requirements.
9. Data provenance and freshness:
   - Clearly distinguish decoded CIN information from register-returned information.
   - Show that absence from this dataset does not prove non-existence.
   - Do not describe the data as real-time.
10. Error messages and user-facing behavior.
11. Security:
   - API key stays in backend environment variables.
   - Never expose the key to frontend code.
   - Never log secrets.
12. Performance and reliability requirements.
13. Out-of-scope features for the MVP.
14. Acceptance criteria and test scenarios.

## Important decisions

- Offline validation must work even when the API is unavailable.
- Do not reject unknown state or company-type codes solely because they are absent from our known lists.
- Preserve original input while using normalized identifiers for validation and deduplication.
- An empty API result is not an API failure.
- Missing fields must be displayed honestly.
- Never claim that a company or LLP does not legally exist based only on an absent API record.

## Restrictions

- Do not write application code.
- Do not install dependencies.
- Do not choose or change the technology stack.
- Do not edit `docs/research.md`.
- Do not commit anything.

At the end, report:
1. What you created.
2. Any unresolved requirements.
3. Any contradictions between the assignment and research.
4. Your proposed acceptance-test checklist.

Stop and wait for review.</WritingBlock>

### Step 2 — Bring the requirements document here

We'll review it together, especially the seven output fields and the result states.

### Step 3 — Then architecture and hosting

After requirements are approved, we'll decide the simplest frontend/backend architecture and test one deployed API lookup before building the complete UI.

**One important principle:** We have roughly two days until the deadline. We should now prioritize a working, demonstrable MVP over adding unnecessary features.

Send me Claude's response when it finishes. We'll review the requirements before approving implementation.

## 26. User · 29 December 2026, 15:32:45 IST

## 1. What I created

I created docs/requirements.md, covering all 14 sections you listed. I also added two sections, on open questions and on conflicts between the assignment and the research. Each requirement is marked as coming from the assignment, from you, from the research, or as **my proposal that needs your approval**.



Four proposals matter most:

- **A 30-second limit for all lookups in a submission.** Without it, 25 identifiers could take about 2½ minutes if the API hangs.
- **Stop all lookups after a rate-limit response,** so we don't make a block worse.
- **Judge "future year" by Indian time.** Many servers use UTC, so new CINs would get a false warning in the first hours of 2027.
- **Never log full API addresses,** because the key is part of the address.

## 2. Unresolved requirements

**The original assignment isn't in the project.** I only had the summary in `CLAUDE.md`. Please check the original for these:

1. Does "valid" mean the correct format, or a real company? I assumed format.
2. Does "long inputs" mean one long line, or a long list?
3. Is a limit of 25 identifiers acceptable?
4. Is anything missing from our summary?

**Your decisions:**

5. Should a space inside an identifier be an error? I recommend yes, because removing it could join two identifiers.
6. Should more than 25 identifiers be rejected? I recommend yes, with a clear message and the text kept.
7. Should recent answers be reused for a short time? I recommend leaving this until the rest works.
8. Should we show the company's status, such as "Strike Off"? I recommend yes. The assignment doesn't ask for it, but otherwise a closed company looks normal.

Whether the API works from our host is also still unknown.

## 3. Conflicts between the assignment and the research

| Assignment expects                   | Research found                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------------- |
| All details for every identifier     | Names and LLP details need a register record, and some real companies are missing |
| Listed/unlisted status for each      | The register has none for LLPs, so we show "Not applicable"                       |
| Valid or invalid                     | A correct format doesn't prove a company exists                                   |
| Multiple identifiers and long inputs | The API needs one request each, and blocked us once                               |

## 4. Proposed acceptance-test checklist

The document has 44 tests with exact inputs and expected results:

- [ ]  **Input (T1–T9):** empty, duplicate, lowercase, 25 and 26 identifiers, very long lines
- [ ]  **Offline validation (T10–T22):** every error listed, and unknown codes only warned about
- [ ]  **Real lookups (T23–T29):** including Reliance, an LLP, an absent CIN and a mismatched year
- [ ]  **Simulated API failures (T30–T38):** timeouts, rate limits, a missing key, wrong or incomplete records
- [ ]  **Security and deployment (T39–T44):** no exposed key, and real lookups working on the public website

I haven't written any code, installed anything, chosen any technology or committed anything, and `docs/research.md` is unchanged. `CLAUDE.md` still says research hasn't started, so I suggest updating its status when you approve this.



I've stopped here and will wait for your review.

<details>
<summary>ChatGPT's reasoning notes · 15:32:50</summary>

**Reviewed CIN checker documentation requirements**

</details>

*Worked for 4s*

## 27. ChatGPT · 29 December 2026, 15:32:50 IST

Claude's requirements work sounds good. I particularly like that it has separated assignment requirements, our decisions, research findings and its own proposals. That's exactly how we should manage a project when some technical decisions are still uncertain.

However, I want to make a few decisions before approving the document.

## 1. My decisions on Claude's four proposals

| Proposal | Decision | Reason |
|---|---|---|
| 30-second total lookup limit | <badge color="success">Approve</badge> | Prevents users waiting indefinitely |
| Stop lookups after rate-limit response | <badge color="success">Approve</badge> | Protects our shared API key |
| Future year judged using Indian time | <badge color="success">Approve</badge> | Correct for Indian CIN registration dates |
| Never log full API addresses | <badge color="success">Approve</badge> | The API key may be embedded in the URL |

One additional requirement: if a rate limit occurs, mark the affected and remaining lookups appropriately. Don't display them as "not found".

## 2. My decisions on the eight open questions

| Question | Decision |
|---|---|
| 1. Meaning of valid | Correct format and structure, separately from register existence |
| 2. Long inputs | Handle both long lines and large lists |
| 3. Maximum 25 identifiers | Approve for MVP |
| 4. Missing assignment requirements | Must check original assignment |
| 5. Internal spaces | Reject |
| 6. More than 25 identifiers | Reject submission, preserve entered text |
| 7. Reuse recent answers | Defer caching |
| 8. Show company status | Yes, include it |

### One important distinction

Our result should never simply say:

- Valid company
- Invalid company

Instead, distinguish:

- Format valid
- Record found in register
- Record not found in available register
- Register unavailable

This is important because a valid CIN can belong to a company missing from our dataset.

## 3. One thing I want to verify before approving requirements

Claude says the original assignment isn't in the project.

This is important because the assignment's exact seven output fields are more authoritative than our assumptions.

I don't want us to finish a technically good application and discover that we missed a required field.

**Can you upload or paste the original FileSure CIN Checker assignment here?**

Once we have it, I'll compare it against `docs/requirements.md` and check whether all seven fields and every assignment requirement are covered.

## 4. What happens after requirements approval?

Our development sequence will be:

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Requirements approval**

    Finalize `docs/requirements.md` and update project status in `CLAUDE.md`.
  </list-item>
  <list-item>
    **Architecture decision**

    Choose a simple JavaScript frontend and Node.js backend architecture.
  </list-item>
  <list-item>
    **Deployment experiment**

    Deploy one minimal API lookup and verify that the hosting server can reach data.gov.in.
  </list-item>
  <list-item>
    **MVP implementation**

    Build input handling, validation, API integration and results.
  </list-item>
  <list-item>
    **Testing and submission**

    Run acceptance tests, prepare the demo and organize AI conversation logs.
  </list-item>
</list>

**My recommendation:** Don't let Claude start implementation yet. We're very close, but checking the original assignment is the last important requirements step.

And remember, I want you to understand the code we're building, not merely have Claude produce something that works.

## 28. User · 29 December 2026, 15:35:05 IST

# CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.



FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.



**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.



There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.



**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

<details>
<summary>ChatGPT's reasoning notes · 15:35:08</summary>

**Clarifying requirements**

I’m interpreting the assignment as six required outputs, or seven if validity and the specific error are counted separately. I’ll treat “valid” as format validation, then decode CINs and retrieve LLP details only when needed.

**Clarified requirements**

</details>

*Worked for a few seconds*

## 29. ChatGPT · 29 December 2026, 15:35:09 IST

Now we have the actual assignment, and this changes one important part of our requirements review: **we can finally distinguish what FileSure explicitly requires from what we decided to add ourselves.**

I've read it carefully. The assignment is quite focused. It is not asking us to build a full company-information platform or a production-grade MCA integration.

It asks for a polished, responsive CIN/LLPIN checker, good AI-assisted engineering, and evidence that you understand and verified what the AI built.

## 1. Exact assignment requirements

The assignment lists six bullet points, or seven individual output details if we count the error explanation separately:

| Required output | CIN | LLPIN |
|---|---|---|
| Valid or not | Format/structure validation | Format validation |
| Exact reason if invalid | Explain the specific error | Explain the specific error |
| Company or LLP | Company | LLP |
| Listed or unlisted | Decode CIN | Not applicable |
| State | Decode CIN | Retrieve from register |
| Year of incorporation | Decode CIN | Retrieve from register |
| Company type | Decode CIN type code | LLP |

A crucial distinction: **format validity is not the same as existence in the government register.** We should communicate these separately.

For example, a correctly structured CIN that isn't found in our dataset should not be called an invalid CIN.

## 2. What I would change in `requirements.md`

There are some decisions I want to make before implementation.

| Requirement | Decision |
|---|---|
| Maximum 25 identifiers | Keep as an initial safety limit, but make the limit configurable |
| Very long input | Must handle gracefully, show a clear message and never freeze |
| Internal spaces | Reject with an exact explanation |
| More than 25 identifiers | Reject lookup, preserve input and explain the limit |
| Company status | Include as an additional useful field, not a substitute for required fields |
| LLP listed/unlisted | Show Not applicable |
| Missing LLP state/year | Show unavailable rather than inventing information |
| Caching | Defer |
| API failure | Show register unavailable, not invalid |
| Unknown CIN codes | Warn rather than automatically reject |

**One concern about the 25-identifier limit:** the assignment specifically says they will judge long inputs. A clear limit is acceptable as a design decision, but the interface must demonstrate thoughtful handling of oversized input. We shouldn't silently truncate anything.

## 3. What matters most for the assessment

The scoring tells us where to invest our time.

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">Assessment breakdown</title>
  {#each [{name:"AI steering",score:35},{name:"System architecture",score:20},{name:"Functionality",score:20},{name:"Presentation",score:15},{name:"Design",score:10}] as item}
    <box gap={1}>
      <row align="center" justify="between">
        **{item.name}**
        <text tabularNums weight="semibold">{item.score}/100</text>
      </row>
      <box background="surface-tertiary" height="9px" radius="full" clip>
        <box background="#3985D6" height="9px" radius="full" width={`${item.score}%`}/>
      </box>
    </box>
  {/each}
</box>

This tells me three things:

- Don't just accept Claude's first implementation. Review, test and redirect it.
- Keep the architecture understandable and explainable.
- Design quality matters. A plain form with a table of results won't necessarily be enough.

Also, the video explicitly asks you to show a real example of something AI got wrong and how you corrected it. We should preserve those genuine examples throughout development.

## 4. Our next step

I want Claude to reconcile the requirements document against the actual assignment you just provided.

Give Claude this prompt:

<WritingBlock id="82641" variant="standard">I have now provided the complete original FileSure CIN Checker assignment.

Please review the assignment against the existing `docs/requirements.md`.

Do not implement anything.

### Required changes

1. Verify that every explicit assignment requirement is represented.
2. Make the distinction between format validity and register existence explicit.
3. Ensure all seven individual output details are covered:
   - Validity
   - Exact error reason
   - Company or LLP
   - Listed/unlisted
   - State
   - Year of incorporation
   - Company type
4. For LLPs, correctly handle fields that cannot be decoded from LLPIN and require register lookup.
5. Include responsive design and mobile usability requirements.
6. Include empty input, malformed input, very long input, multiple identifiers and oversized submissions.
7. Include the requirement that the live website must be accessible without signing in.
8. Include the public GitHub repository requirement.
9. Include the unedited AI conversation export requirement and the `ai-chats/` directory.
10. Include the 5–10 minute demonstration video requirement, without creating a scripted presentation.
11. Preserve the 25-identifier initial limit as a proposal, not an original assignment requirement. Explain its rationale and ensure oversized input is handled gracefully without silently truncating it.
12. Preserve our API reliability, security and provenance requirements.

### Classification

Clearly distinguish:
- Explicit assignment requirements
- Research-backed technical decisions
- User-approved decisions
- Remaining proposals

### Project status

If the requirements are consistent, update `CLAUDE.md` to reflect that research is complete and requirements are under review or approved, as appropriate.

Do not modify `docs/research.md`.
Do not write application code.
Do not install dependencies.
Do not commit anything.

Report the changes and remaining open decisions, then stop for review.</WritingBlock>

## 5. Our development timeline

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **29 December — Requirements and architecture**

    Finish requirements, choose stack and hosting, test deployment connectivity.
  </list-item>
  <list-item>
    **30 December — Build the MVP**

    Input, validation, backend lookup, results and responsive interface.
  </list-item>
  <list-item>
    **31 December — Finalization**

    Test edge cases, deploy, publish GitHub repository, export AI chats and record the demo.
  </list-item>
</list>

One thing I want you to remember: the assignment says it takes about three hours, but we've spent extra time researching because we wanted to establish the data source properly. That's okay. However, **we must now transition from research to building.**

After Claude returns the updated requirements, we'll approve the architecture and start implementation. I'll help you understand each part of the JavaScript and backend rather than letting you blindly accept generated code.
