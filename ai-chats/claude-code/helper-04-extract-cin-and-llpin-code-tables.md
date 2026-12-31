# Helper 4: Extract CIN and LLPIN code tables

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:30:20 IST to 29 December 2026, 11:31:45 IST |
| Contains | 7 tool calls |
| Agent ID | `agent-a7f9b17553b9da38a` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:30:20 IST

Fetch these pages and extract, quoting verbatim: CIN position-by-position meaning; complete list of 3-letter company type codes with meanings; complete list of 2-letter state codes; when a CIN changes (listing, state move, conversion); LLPIN format and what it does/doesn't encode, incl. any newer formats (e.g. ACA-1234 or 8 characters); any official source cited; publication date.
1. https://www.incorpx.io/blog/cin-number-format-meaning-explained
2. https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html
3. https://www.paisabazaar.com/business-loan/what-is-cin-number/
4. https://enterslice.com/learning/corporate-identification-number-cin/
5. https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences
6. https://www.incorpx.io/blog/llpin-llp-identification-number
7. https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance
State clearly which pages failed and present a per-source comparison of codes where they disagree.

<details>
<summary>Tool call 1 · WebFetch: https://www.incorpx.io/blog/cin-number-format-meaning-explained · 11:30:22</summary>

**url:** `https://www.incorpx.io/blog/cin-number-format-meaning-explained`

**prompt:**

```text
Extract verbatim: CIN position-by-position meaning; complete list of 3-letter company type codes with meanings; complete list of 2-letter state codes; when a CIN changes (listing, state move, conversion); any LLPIN mention and newer formats; official sources cited; publication date.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html · 11:30:22</summary>

**url:** `https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html`

**prompt:**

```text
Extract verbatim: CIN position-by-position meaning; complete list of 3-letter company type codes with meanings; complete list of 2-letter state codes; when a CIN changes (listing, state move, conversion); any LLPIN mention and newer formats; official sources cited; publication date.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://www.paisabazaar.com/business-loan/what-is-cin-number/ · 11:30:23</summary>

**url:** `https://www.paisabazaar.com/business-loan/what-is-cin-number/`

**prompt:**

```text
Extract verbatim: CIN position-by-position meaning; complete list of 3-letter company type codes with meanings; complete list of 2-letter state codes; when a CIN changes (listing, state move, conversion); any LLPIN mention and newer formats; official sources cited; publication date.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://enterslice.com/learning/corporate-identification-number-cin/ · 11:30:23</summary>

**url:** `https://enterslice.com/learning/corporate-identification-number-cin/`

**prompt:**

```text
Extract verbatim: CIN position-by-position meaning; complete list of 3-letter company type codes with meanings; complete list of 2-letter state codes; when a CIN changes (listing, state move, conversion); any LLPIN mention and newer formats; official sources cited; publication date.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences · 11:30:24</summary>

**url:** `https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences`

**prompt:**

```text
Extract verbatim: LLPIN format and what it does/doesn't encode, including any newer formats (e.g. ACA-1234 or 8 characters); CIN and FCRN differences; official sources cited; publication date.
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://www.incorpx.io/blog/llpin-llp-identification-number · 11:30:24</summary>

**url:** `https://www.incorpx.io/blog/llpin-llp-identification-number`

**prompt:**

```text
Extract verbatim: LLPIN format and what it does/doesn't encode, including any newer formats (e.g. ACA-1234 or 8 characters); official sources cited; publication date.
```

</details>

<details>
<summary>Tool call 7 · WebFetch: https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance · 11:30:25</summary>

**url:** `https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance`

**prompt:**

```text
Extract verbatim: LLPIN format and what it does/doesn't encode, including any newer formats (e.g. ACA-1234 or 8 characters); official sources cited; publication date.
```

</details>

<details>
<summary>Output of tool call 1 · 11:30:25</summary>

```text
Fetched https://www.incorpx.io/blog/cin-number-format-meaning-explained from a non-preapproved source (HTTP 200 OK, text/markdown, 22194 characters).
<fetched-web-content>
---
title: "CIN Number Explained: What Each of the 21 Characters Means"
url: "https://www.incorpx.io/blog/cin-number-format-meaning-explained"
description: "A CIN like U62011KA2026PTC123456 shows listing status, activity, State, year, company type and registration number. Decode all 21 characters and find any CIN."
type: "blog"
breadcrumb: "Home > Blog > CIN Number Explained: What Each of the 21 Characters Means"
author: "Dhanush Prabha"
published: "2026-10-27"
modified: "2026-10-27"
reading_time: "9 min"
word_count: 1893
keywords: "cin number meaning, cin number format, corporate identification number, cin 21 digit meaning, cin structure, ptc meaning in cin, plc in cin, npl in cin, ftc in cin, opc in cin, how to find cin number of a company, check company status by cin number, cin vs llpin, cin state code, cin nic code, when does cin change"
source: "IncorpX"
---

[Company Registration](https://www.incorpx.io/blog/category/company-registration)

# CIN Number Explained: What Each of the 21 Characters Means

A CIN like U62011KA2026PTC123456 shows listing status, activity, State, year, company type and registration number. Decode all 21 characters and find any CIN.

[Dhanush Prabha](https://www.incorpx.io/author/dhanush-prabha)  27 Oct 2026 9 min read 121.2K views

- [ROC Filings](https://www.incorpx.io/blog/category/roc-filings)

The **CIN number meaning** is easier to read than it looks. A Corporate Identification Number is a 21-character code that the Registrar allots to every company on incorporation, and each block tells you something specific. Take U62011KA2026PTC123456: U says the company is unlisted, 62011 is the NIC code of its main activity (custom software development), KA is Karnataka, the State of its registered office, 2026 is the year of incorporation, PTC says it is a private limited company, and 123456 is the registration number. Once you know the six blocks, you can tell a company's type, State, age and line of business from its letterhead in a few seconds. This post decodes every block, lists the company-type codes, shows how to find and verify any CIN, and explains when a CIN changes.

In short: a CIN strings together six facts about a company in a fixed order, namely its listing status, main activity code, State, year of incorporation, company type and registration number.

- A CIN has **21 characters in 6 blocks**: L/U, NIC code, State, year, company type, registration number.
- The NIC block is the **main activity chosen in SPICe+**, as MCA's 2026 advisory confirms.
- PTC, PLC, OPC, NPL and FTC are the company-type codes most people meet.
- The CIN changes with listing, main activity, State or company type; a **name change does not** change it.
- LLPs get an **LLPIN**, not a CIN; foreign companies get an FCRN.

## What Is a CIN?

A **Corporate Identification Number (CIN)** is the unique identifier allotted by the Registrar of Companies to a company incorporated in India, printed on its certificate of incorporation under section 7(2) and (3) of the Companies Act, 2013. MCA uses it to track the company across every filing, and section 12(3)(c) requires the company to print it on letterheads, invoices and notices. It applies to private, public, one person, Section 8, Nidhi, producer and government companies alike; LLPs and foreign companies use different identifiers.

Sections 7, 12 and 13 of the Companies Act, 2013; rules 8 to 26 of the Companies (Incorporation) Rules, 2014; MCA's advisory of 12 March 2026 (paragraph 21) on the main NIC forming part of the CIN. Company details are searchable on the [MCA master data service](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html).

## What Do the 21 Characters Mean?

| Position | Example | Block | What it tells you |
| --- | --- | --- | --- |
| 1 | U | Listing status | L = listed on an Indian stock exchange; U = unlisted |
| 2 to 6 | 62011 | Industry (NIC) code | Main business activity chosen at incorporation |
| 7 to 8 | KA | State code | State of the registered office |
| 9 to 12 | 2026 | Year | Year of incorporation |
| 13 to 15 | PTC | Company type | Ownership or class of company |
| 16 to 21 | 123456 | Registration number | Number allotted by the Registrar |

### Position 1: listed or unlisted

"L" means the company's securities are listed on a recognised stock exchange in India; "U" means they are not. Since private companies cannot list, nearly every private company's CIN begins with U. A public company that lists its shares moves from U to L, and one that delists moves back.

### Positions 2 to 6: the activity code

These five digits are the National Industrial Classification code of the company's main activity. As per paragraph 21 of MCA's advisory of 12 March 2026, the first NIC selected in SPICe+ is treated as the main object and forms part of the CIN. New companies use NIC 2008 five-digit sub-classes, such as 62011 for client software development or 70200 for management consultancy. Older companies can carry codes from earlier NIC versions, so a 1990s CIN may not match today's NIC tables. Our post on [NIC code mistakes in SPICe+](https://www.incorpx.io/blog/nic-code-mistakes-spice-plus-rejection) explains why picking this code carefully matters.

### Positions 7 and 8: the State

Two letters for the State or Union Territory of the registered office, much like a vehicle registration plate. Common codes include MH (Maharashtra), DL (Delhi), KA (Karnataka), TN (Tamil Nadu), GJ (Gujarat), WB (West Bengal), UP (Uttar Pradesh), HR (Haryana), TG (Telangana), AP (Andhra Pradesh), KL (Kerala) and RJ (Rajasthan). MCA's reorganisation of ROC offices from 16 February 2026, which created ROC Haryana and split the Delhi, Mumbai, Kanpur and Kolkata offices, changed jurisdiction, not these codes.

### Positions 9 to 12: the year

The year of incorporation, such as 2026. It never changes, even if the company converts, moves State or lists, which makes it a quick way to judge a company's age.

### Positions 13 to 15: the company type

| Code | Meaning |
| --- | --- |
| PTC | Private limited company |
| PLC | Public limited company |
| OPC | One Person Company |
| NPL | Not-for-profit licensed company (Section 8) |
| FTC | Subsidiary of a foreign company (private) |
| GOI | Company owned by the Government of India |
| SGC | Company owned by a State Government |
| GAP | Guarantee and association company, public |
| GAT | Guarantee and association company, private |
| ULL | Public company with unlimited liability |
| ULT | Private company with unlimited liability |
| FLC | Financial lease company (public) |

Nidhi and producer companies do not get their own codes; they carry PLC or PTC depending on their class.

### Positions 16 to 21: the registration number

The last six digits are the registration number allotted by the Registrar. It is what makes the CIN unique: two Karnataka software companies incorporated in 2026 as private companies share the first 15 characters and differ only here.

### Changing Your Company's Type or State?

IncorpX provides assistance with conversions, changes of objects and inter-State shifts of the registered office, prepared and filed with the Registrar. Government fees are charged separately at actuals.

 [See Conversion Assistance](https://www.incorpx.io/convert-private-limited-company-to-public-limited-company)

## How Do You Find and Verify a CIN?

1. **Check the company's documents**: the CIN must appear on letterheads, invoices, notices and the website homepage under section 12(3)(c) and rule 26.
2. **Search MCA**: use the Find CIN or master data service on the MCA portal with the company name.
3. **Open the master data**: enter the CIN to see status, incorporation date, registered office, capital, directors and last filing dates.
4. **Cross-check the certificate**: the certificate of incorporation shows the same CIN; a mismatch between the two is a reason to stop and ask questions.

Why bother? Because the CIN tells you whether a supplier or customer is a real, active company. A CIN that does not appear on MCA, a status of "Strike Off" or annual filings stuck years in the past are red flags before you sign a contract or extend credit. Our post on [checking company status on the MCA portal](https://www.incorpx.io/blog/check-company-registration-status-mca-portal) explains what each status means.

Company names can be similar, and fraudsters sometimes borrow a real company's name. The CIN is unique. When a document shows a company name with a CIN, check that the CIN, name and registered office on MCA's master data all match before you rely on it.

## When Does a CIN Change?

| Event | Block that changes | Example |
| --- | --- | --- |
| Listing or delisting | Position 1 | U to L on listing |
| Change of main business activity | Positions 2 to 6 | 62011 to 47912 |
| Registered office moved to another State | Positions 7 to 8 | KA to TN |
| Conversion of company type | Positions 13 to 15 | OPC to PTC, PTC to PLC |
| Change of name | None | Same CIN, new certificate |
| Change of registered office within the State | None | Same CIN |

The year and the registration number never change. After any change, the company must update the CIN on letterheads, invoices, bank records, GST and contracts. For conversion routes, see [OPC to private company conversion](https://www.incorpx.io/convert-opc-to-private-limited-company).

In our experience assisting with ROC filings, the CIN change that causes the most follow-up work is the one founders do not expect: an alteration of the main object. A company that pivots from software services to e-commerce and alters its objects may see a revised activity code, and then every bank mandate, GST record and vendor master carries the old CIN until someone updates it. Keep a list of where the CIN is used.

## How Is a CIN Different From an LLPIN or FCRN?

| Identifier | Issued to | Format |
| --- | --- | --- |
| CIN | Companies incorporated in India | 21 characters |
| LLPIN | Limited liability partnerships | 7 characters, e.g. AAA-1234 |
| FCRN | Foreign companies with a place of business in India | Letter F followed by digits |
| FLLPIN | Foreign LLPs in India | Separate foreign LLP format |

The CIN also differs from the company's PAN, TAN and GSTIN, which are issued by the tax authorities, though SPICe+ applies for all of them together at incorporation.

## Where Will You Be Asked for a CIN?

Once a company exists, its CIN follows it everywhere. Knowing where it is required helps you keep it consistent and spot an outdated one quickly.

- **Every MCA filing**: AOC-4, MGT-7 or MGT-7A, DIR-12, PAS-3, INC-22 and the rest all start with the CIN, and the portal pre-fills company details from it.
- **Company login on MCA V3**: the company or LLP user logs in with the CIN or LLPIN as its user ID, not an email address.
- **Letterheads, invoices and notices**: section 12(3)(c) requires the CIN alongside the name, registered office, phone number and email.
- **Website**: rule 26 of the Incorporation Rules requires the name, registered office, CIN, phone number and email on the homepage.
- **Banking**: banks record the CIN at account opening and for credit facilities, and charges over company assets registered in CHG-1 are linked to it.
- **Contracts and tenders**: government tenders, vendor registrations and large customers ask for the CIN to verify the company on MCA before onboarding.
- **Regulators**: SEBI, RBI, the GST and income-tax departments and sector regulators use the CIN to match the company across systems.

A practical habit: keep a single master document with the company's CIN, PAN, TAN, GSTINs and registered office, and update it the day any of them changes. When a conversion, a pivot in the main activity or an inter-State move changes the CIN, that document tells you every place that now needs updating, from the website footer to the payroll software.

## Three CINs, Decoded

Practice makes this quick. Here are three illustrative CINs and what each one tells a reader who has never heard of the company:

- **L24110MH1995PLC012345**: a listed public company, incorporated in Maharashtra in 1995, whose main activity code 24110 falls in basic iron and steel manufacturing. Expect stock exchange disclosures, independent directors and a large balance sheet.
- **U88900DL2021NPL098765**: an unlisted not-for-profit (Section 8) company from Delhi, incorporated in 2021, with 88900 (other social work activities without accommodation) as its main activity. It cannot pay dividends to members and must apply income to its charitable objects.
- **U62020KA2024FTC345678**: an unlisted private company in Karnataka from 2024, a subsidiary of a foreign company, doing computer consultancy (62020). Expect FEMA reporting, transfer pricing and a foreign parent behind it, with 2 or more shareholders.

Each one took about 10 seconds to read, which is the point: the CIN is designed to be read by people as well as by MCA's systems.

## Common Mistakes With CINs

- Quoting the 6-digit registration number alone in forms or contracts that need the full 21-character CIN.
- Leaving an old CIN on letterheads and invoices after a conversion or change of State.
- Confusing the LLPIN of an LLP with a CIN, or giving the PAN where the CIN is asked for.
- Treating the NIC block as the full list of permitted activities; it shows only the main activity.
- Not checking a counterparty's CIN status before signing, and finding out later that it was struck off.

## Summary

The CIN number meaning comes down to six blocks across 21 characters: listing status, the main activity's NIC code, the State of the registered office, the year of incorporation, the company type and the Registrar's registration number. It is unique to each company, must be printed on letterheads, invoices and the website under section 12, and changes only when listing, main activity, State or company type changes, never with a change of name. LLPs and foreign companies use LLPIN and FCRN instead. Use the CIN, not the name, to verify any company on MCA's master data.

### Need Help With a CIN-Linked Filing?

IncorpX provides assistance with incorporation, conversion and registered office filings with MCA. Listed amounts are IncorpX professional charges; government and statutory fees are charged separately at actuals.

 [Talk to an Expert](https://www.incorpx.io/company-registration)

## Frequently Asked Questions

### What is a CIN number?

A Corporate Identification Number (CIN) is a 21-character alphanumeric code allotted to every company incorporated in India on incorporation and shown on its certificate of incorporation under section 7 of the Companies Act, 2013. It encodes the listing status, main activity, State, year of incorporation, company type and registration number.

### What does each part of a CIN mean?

In U62011KA2026PTC123456: U means unlisted, 62011 is the NIC code of the main activity, KA is the State of the registered office (Karnataka), 2026 is the year of incorporation, PTC means private limited company, and 123456 is the registration number allotted by the Registrar.

### What does L or U at the start of a CIN mean?

The first character shows listing status: L for a company whose securities are listed on a recognised stock exchange in India, and U for an unlisted company. Almost every private company starts with U, and the letter changes from U to L when a public company lists.

### What are the five digits after L or U in a CIN?

They are the National Industrial Classification code of the company's main business activity, recorded at incorporation. MCA's advisory of 12 March 2026 notes that the first NIC selected in SPICe+ is treated as the main object and forms part of the CIN. Older companies can carry codes from earlier NIC versions.

### What do PTC, PLC and OPC mean in a CIN?

These three letters show the company type: PTC is a private limited company, PLC a public limited company and OPC a One Person Company. Other codes include NPL for a not-for-profit licensed (Section 8) company, FTC for a subsidiary of a foreign company, GOI and SGC for central and State government companies.

### What does NPL mean in a CIN?

NPL stands for not-for-profit licence company, the code used for companies licensed under section 8 of the Companies Act, 2013 (section 25 of the 1956 Act). These companies promote charitable objects and apply income to their objects, and their CIN shows NPL in place of PTC or PLC.

### What does FTC mean in a CIN?

FTC denotes a subsidiary of a foreign company incorporated as a private company in India. A wholly owned Indian subsidiary of a foreign parent typically carries FTC in its CIN, which helps banks and regulators identify foreign-owned companies at a glance.

### What does GAP or GAT mean in a CIN?

GAP and GAT refer to companies limited by guarantee formed as associations: GAP for a public guarantee-and-association company and GAT for a private one. These are often clubs, chambers of commerce, trade associations or similar membership bodies, usually without share capital.

### How can I find a company's CIN?

Search the company name on the MCA portal's master data or Find CIN service, check the certificate of incorporation, or look at the company's letterhead, invoices or website. Section 12(3)(c) of the Companies Act, 2013 and rule 26 of the Incorporation Rules require the CIN on these documents.

### Can I check a company's status using its CIN?

Yes. Entering the CIN in MCA's View Company or LLP Master Data service shows the company's status (such as Active, Strike Off or Under Liquidation), date of incorporation, registered office, authorised and paid-up capital, directors and the dates of its last annual filings.

### When does a company's CIN change?

A CIN changes when an element it encodes changes: listing or delisting, a change in the main business activity, shifting the registered office to another State, or conversion into another type such as private to public or OPC to private. The year of incorporation and registration number stay the same.

### Does the CIN change when the company changes its name?

No. A change of name under section 13 does not affect any part of the CIN, because the name is not encoded in it. The Registrar issues a fresh certificate of incorporation in the new name, showing the same CIN.

### Is the CIN the same as the company registration number?

The registration number is the last 6 digits of the CIN, allotted by the Registrar. The CIN is the full 21-character identifier. People often use the terms interchangeably, but MCA forms and section 12 disclosures need the full CIN.

### Do LLPs have a CIN?

No. An LLP gets an LLPIN, a 7-character identifier such as AAA-1234, under the Limited Liability Partnership Act, 2008. A foreign company with a place of business in India gets an FCRN, and a foreign LLP an FLLPIN, instead of a CIN.

### Where must a company display its CIN?

Section 12(3)(c) of the Companies Act, 2013 requires the CIN on business letters, billheads, letter papers and all notices and official publications, together with the name, registered office address, phone number and email. Rule 26 of the Incorporation Rules adds the website homepage.

### What is the penalty for not printing the CIN on letterheads?

Section 12(8) of the Companies Act, 2013 makes the company and every officer in default liable to a penalty of ₹1,000 for each day of default, up to ₹1 lakh, for failing to comply with section 12, which includes the CIN disclosure requirements.

### Does the state code in a CIN change after the 2026 ROC split?

No. MCA's new ROC offices from 16 February 2026, such as ROC Haryana, ROC Delhi I and II, and the split of Mumbai, Kanpur and Kolkata ROCs, changed jurisdiction mapping, not the State code in existing CINs, which reflects the State of the registered office.

### Is a CIN the same as the company's PAN or GSTIN?

No. The PAN is issued by the Income Tax Department, the GSTIN under GST law, and the CIN by MCA. All three are allotted together through SPICe+ and AGILE-PRO-S at incorporation, but they are separate identifiers used in separate systems.

### Can two companies have the same CIN?

No. A CIN is unique to each company. The 6-digit registration number at the end distinguishes companies that share the same listing status, activity code, State, year and type, so no two CINs are identical, even for companies incorporated on the same day.

### Can IncorpX help with CIN-related changes?

IncorpX provides assistance with filings that change elements of the CIN, such as conversion of company type, alteration of the main objects and shifting the registered office between States, prepared and filed with the Registrar. Government fees are charged separately at actuals.

## Key topics and references

**Related topics:** CIN Number Meaning, Corporate Identification Number, CIN Format India, CIN Industry Code, Company Master Data

---

## About IncorpX

IncorpX (Synerdyn Private Limited) is a business registration, compliance, and professional services platform serving businesses in every State and Union Territory of India, online.

IncorpX assists with government registrations and filings: every registration, licence and certificate is issued by the authority concerned, and IncorpX is not affiliated with any government body. Prices are IncorpX professional fees; government fees are separate, at actuals.

**Company**

- Legal entity: Synerdyn Private Limited (CIN U69100TN2025PTC177365, GSTIN 33ABPCS3807G1Z9)
- Registered office: Tiruvallur, Tamil Nadu, India
- Service area: all of India, online
- Recognition: DPIIT-recognised startup (certificate DIPP222086)

**Get in touch**

- Website: https://www.incorpx.io
- Phone: [+91 9677 936 757](tel:+919677936757)
- Email: [info@incorpx.co.in](mailto:info@incorpx.co.in)
- WhatsApp: https://wa.me/918838725330

**Follow us:** [Facebook](https://www.facebook.com/incorpx) | [Instagram](https://www.instagram.com/incorpx) | [X (Twitter)](https://x.com/incorpx) | [LinkedIn](https://www.linkedin.com/company/incorpx-ind) | [YouTube](https://www.youtube.com/@incorpxindia)

</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 11:30:30</summary>

```text
Fetched https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html from a non-preapproved source (HTTP 200 OK, text/html, 49330 characters, truncated to the first 39906, then a model-extracted summary of the rest).
<fetched-web-content>
            Understanding Corporate Identification Number (CIN)                                            

Advertisement

Advertisement

[Skip to content](#tg-content)

Follow Us on

[](https://www.facebook.com/taxguruin)[](https://x.com/taxguru_in)[](https://www.youtube.com/@TaxGuruSolutions)[](https://www.linkedin.com/groups/4035300/profile)[](https://www.instagram.com/taxguruin/)[](https://www.whatsapp.com/channel/0029VaAQM427j6fx2k50da3U)[](https://t.me/joinchat/BGj3g9RD_WZiZWI1)

Search for: 

[Subscription](https://shop.taxguru.in/tax-guru-ads-free-subscription-plans/) [Books](https://shop.taxguru.in/) [Submit Post](https://taxguru.in/wp-login.php?redirect_to=https%3A%2F%2Ftaxguru.in%2Fsubmit-post%2F)

[Sign In](#)

*   [Sign In](https://taxguru.in/wp-login.php)
*   [Register](https://taxguru.in/register/)

[![TaxGuru](https://taxguru.in/wp-content/uploads/2026/07/logo.png)](https://taxguru.in/)

Advertisement

*   [Home](https://taxguru.in/)
*   [Income Tax](https://taxguru.in/category/income-tax/)
    *   [Articles](https://taxguru.in/filters/?cats=income-tax&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=income-tax&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=income-tax&court=0&filters=Y)
    *   [ITR](https://taxguru.in/tag/itr/)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=income-tax&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=income-tax&type=circulars&filters=Y)
    *   [Instructions](https://taxguru.in/notifications-filters/?cats=income-tax&type=instructions&filters=Y)
    *   [Orders](https://taxguru.in/notifications-filters/?cats=income-tax&type=orders&filters=Y)
    *   [Press Release](https://taxguru.in/notifications-filters/?cats=income-tax&type=press-releases&filters=Y)
*   [Calculators](https://taxguru.in/tools/)
    *   [Income Tax](https://taxguru.in/tools/#income-tax)
        *   [Income Tax Calculator](https://taxguru.in/income-tax-calculator/)
        *   [Advance Tax Calculator](https://taxguru.in/tools/advance-tax-calculator/)
        *   [Capital Gains Tax Calculator](https://taxguru.in/tools/capital-gains-tax-calculator/)
        *   [Interest u/s 234A, 234B & 234C Calculator](https://taxguru.in/tools/interest-234a-234b-234c-calculator/)
        *   [Presumptive Tax Calculator (44AD/44ADA/44AE)](https://taxguru.in/tools/presumptive-taxation-calculator/)
        *   [TDS Interest & Late Fee Calculator](https://taxguru.in/tools/tds-interest-late-fee-calculator/)
        *   [Cost Inflation Index Calculator](https://taxguru.in/tools/cost-inflation-index-calculator/)
        *   [Crypto (VDA) Tax Calculator](https://taxguru.in/tools/crypto-tax-calculator/)
        *   [Depreciation Calculator](https://taxguru.in/tools/depreciation-calculator/)
        *   [Tax Audit Applicability Checker](https://taxguru.in/tools/tax-audit-applicability/)
    *   [Salary & HRA](https://taxguru.in/tools/#salary)
        *   [Salary Calculator (CTC to In-Hand)](https://taxguru.in/tools/salary-calculator/)
        *   [HRA Exemption Calculator](https://taxguru.in/tools/hra-exemption-calculator/)
        *   [Rent Receipt Generator](https://taxguru.in/tools/rent-receipt-generator/)
        *   [Gratuity Calculator](https://taxguru.in/tools/gratuity-calculator/)
        *   [Leave Encashment Calculator](https://taxguru.in/tools/leave-encashment-calculator/)
        *   [Pension Tax Calculator](https://taxguru.in/tools/pension-tax-calculator/)
        *   [EPF Calculator](https://taxguru.in/tools/epf-calculator/)
    *   [Savings & Loans](https://taxguru.in/tools/#savings)
        *   [PPF Calculator](https://taxguru.in/tools/ppf-calculator/)
        *   [Sukanya Samriddhi Calculator](https://taxguru.in/tools/sukanya-samriddhi-calculator/)
        *   [NPS Calculator](https://taxguru.in/tools/nps-calculator/)
        *   [FD & RD Calculator](https://taxguru.in/tools/fd-rd-calculator/)
        *   [Home Loan EMI Calculator](https://taxguru.in/tools/home-loan-emi-calculator/)
        *   [SIP Calculator](https://taxguru.in/tools/sip-calculator/)
        *   [CAGR & XIRR Calculator](https://taxguru.in/tools/cagr-calculator/)
        *   [Post Office Schemes Calculator](https://taxguru.in/tools/post-office-schemes-calculator/)
    *   [GST](https://taxguru.in/tools/#gst)
        *   [GST Calculator](https://taxguru.in/tools/gst-calculator/)
        *   [GST Interest, Late Fee & Penalty Calculator](https://taxguru.in/tools/gst-interest-penalty-calculator/)
        *   [GSTIN & PAN Validator](https://taxguru.in/tools/gstin-validator/)
        *   [GST Invoice Generator](https://taxguru.in/tools/gst-invoice-generator/)
        *   [Amount in Words Converter](https://taxguru.in/tools/amount-in-words/)
    *   [All Tax Calculators](https://taxguru.in/tools/)
*   [Service Tax](https://taxguru.in/category/service-tax/)
    *   [Articles](https://taxguru.in/filters/?cats=service-tax&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=service-tax&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=service-tax&court=0&filters=Y)
    *   [Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=service-tax&type=0&pyear=0&pmonth=&filters=Y)
*   [Company Law](https://taxguru.in/category/company-law/)
    *   [Articles](https://taxguru.in/filters/?cats=company-law&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=company-law&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=company-law&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=company-law&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=company-law&type=circulars&filters=Y)
*   [Excise](https://taxguru.in/category/excise-duty/)
    *   [Articles](https://taxguru.in/filters/?cats=excise-duty&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=excise-duty&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=excise-duty&court=0&filters=Y)
    *   [Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=excise-duty&type=0&pyear=0&pmonth=&filters=Y)
*   [Customs](https://taxguru.in/category/custom-duty/)
    *   [Articles](https://taxguru.in/filters/?cats=custom-duty&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=custom-duty&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=custom-duty&court=0&filters=Y)
    *   [Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=custom-duty&type=0&pyear=0&pmonth=&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=custom-duty&type=circulars&pyear=0&pmonth=&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=custom-duty&type=notifications&pyear=0&pmonth=&filters=Y)
    *   [Notifications N.T.](https://taxguru.in/notifications-filters/?cats=custom-duty&type=notifications-n-t&pyear=0&pmonth=&filters=Y)
    *   [Notifications ADD](https://taxguru.in/notifications-filters/?cats=custom-duty&type=anti-dumping-duty-notifications&pyear=0&pmonth=&filters=Y)
*   [GST](https://taxguru.in/category/goods-and-service-tax/)
    *   [Articles](https://taxguru.in/filters/?cats=goods-and-service-tax&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=goods-and-service-tax&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=goods-and-service-tax&court=0&filters=Y)
    *   [All Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=notifications&filters=Y)
    *   [Notifications CGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=central-tax-notifications&pyear&pmonth=&filters=Y)
    *   [Notifications- CGST Rate](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=central-tax-rate-notifications&filters=Y)
    *   [Notifications IGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=integrated-tax-notifications&filters=Y)
    *   [Notifications IGST Rate](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=integrated-tax-rate-notifications&filters=Y)
    *   [Notifications- Compensation Cess](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=compensation-cess-notification&filters=Y)
    *   [Notifications- Compensation Cess Rate](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=compensation-cess-rate-notifications&pyear&pmonth=&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=circulars&filters=Y)
    *   [Circulars CGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=central-tax-circulars&filters=Y)
    *   [Circulars IGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=circular-igst&filters=Y)
    *   [Circulars- Compensation Cess](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=circular-compensation-cess&filters=Y)
    *   [UT Tax(Rate)Notifications](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=union-territory-tax-rate-notifications&pyear&pmonth=&filters=Y)
    *   [UT Tax Notifications](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=union-territory-tax-notifications&pyear&pmonth=&filters=Y)
    *   [MVAT](https://taxguru.in/tag/mvat/)
*   [CA CS CMA](https://taxguru.in/category/chartered-accountant/)
    *   [Articles](https://taxguru.in/filters/?cats=chartered-accountant&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=chartered-accountant&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=chartered-accountant&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=chartered-accountant&type=0&filters=Y)
    *   [Empanelment](https://taxguru.in/tag/empanelment/)
    *   [ICAI](https://taxguru.in/tag/icai/)
    *   [ICSI](https://taxguru.in/tag/icsi/)
    *   [CMA](https://taxguru.in/tag/icwai/)
*   [DGFT](https://taxguru.in/category/dgft/)
    *   [Articles](https://taxguru.in/filters/?cats=dgft&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=dgft&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=dgft&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=dgft&type=notifications&filters=Y)
    *   [Public Notices](https://taxguru.in/notifications-filters/?cats=dgft&type=public-notices&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=dgft&type=circulars&filters=Y)
    *   [Trade Notices](https://taxguru.in/notifications-filters/?cats=dgft&type=trade-notices&filters=Y)
*   [RBI](https://taxguru.in/category/rbi/)
    *   [Articles](https://taxguru.in/filters/?cats=rbi&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=rbi&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=rbi&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=rbi&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=rbi&type=circulars&filters=Y)
    *   [Master Directions](https://taxguru.in/notifications-filters/?cats=rbi&type=master-directions&filters=Y)
    *   [Master Circulars](https://taxguru.in/notifications-filters/?cats=rbi&type=master-circulars&filters=Y)
*   [SEBI](https://taxguru.in/category/sebi/)
    *   [Articles](https://taxguru.in/filters/?cats=sebi&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=sebi&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=sebi&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=sebi&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=sebi&type=circulars&filters=Y)
    *   [Regulations](https://taxguru.in/notifications-filters/?cats=sebi&type=regulations&filters=Y)
    *   [Press Releases](https://taxguru.in/notifications-filters/?cats=sebi&type=press-releases&filters=Y)
*   [Finance](https://taxguru.in/category/finance/)
    *   [Articles](https://taxguru.in/category/finance/?type=articles)
    *   [News](https://taxguru.in/category/finance/?type=news)
    *   [Judiciary](https://taxguru.in/category/finance/?type=judiciary-2)
    *   [Notifications](https://taxguru.in/category/finance/?type=notifications)
*   [Corp Law](https://taxguru.in/category/corporate-law/)
    *   [Articles](https://taxguru.in/filters/?cats=corporate-law&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=corporate-law&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=corporate-law&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=corporate-law&type=0&filters=Y)
    *   [CCI Notifications](https://taxguru.in/tag/cci-notifications/?type=notification)
    *   [PPF Notifications](https://taxguru.in/tag/ppf-notification/?type=notification)
    *   [Insolvency Law](https://taxguru.in/tag/bankruptcy-code/)
    *   [RERA](https://taxguru.in/tag/rera/)
    *   [IRDAI](https://taxguru.in/tag/irda/)
    *   [IFSCA](https://taxguru.in/tag/ifsca/)
    *   [PMLA](https://taxguru.in/tag/prevention-of-money-laundering-act/)
    *   [FSSAI](https://taxguru.in/tag/fssai/)

Search for: 

**Menu** ×

*   [Home](https://taxguru.in/)
*   [Income Tax](https://taxguru.in/category/income-tax/)
    *   [Articles](https://taxguru.in/filters/?cats=income-tax&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=income-tax&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=income-tax&court=0&filters=Y)
    *   [ITR](https://taxguru.in/tag/itr/)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=income-tax&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=income-tax&type=circulars&filters=Y)
    *   [Instructions](https://taxguru.in/notifications-filters/?cats=income-tax&type=instructions&filters=Y)
    *   [Orders](https://taxguru.in/notifications-filters/?cats=income-tax&type=orders&filters=Y)
    *   [Press Release](https://taxguru.in/notifications-filters/?cats=income-tax&type=press-releases&filters=Y)
*   [Calculators](https://taxguru.in/tools/)
    *   [Income Tax](https://taxguru.in/tools/#income-tax)
        *   [Income Tax Calculator](https://taxguru.in/income-tax-calculator/)
        *   [Advance Tax Calculator](https://taxguru.in/tools/advance-tax-calculator/)
        *   [Capital Gains Tax Calculator](https://taxguru.in/tools/capital-gains-tax-calculator/)
        *   [Interest u/s 234A, 234B & 234C Calculator](https://taxguru.in/tools/interest-234a-234b-234c-calculator/)
        *   [Presumptive Tax Calculator (44AD/44ADA/44AE)](https://taxguru.in/tools/presumptive-taxation-calculator/)
        *   [TDS Interest & Late Fee Calculator](https://taxguru.in/tools/tds-interest-late-fee-calculator/)
        *   [Cost Inflation Index Calculator](https://taxguru.in/tools/cost-inflation-index-calculator/)
        *   [Crypto (VDA) Tax Calculator](https://taxguru.in/tools/crypto-tax-calculator/)
        *   [Depreciation Calculator](https://taxguru.in/tools/depreciation-calculator/)
        *   [Tax Audit Applicability Checker](https://taxguru.in/tools/tax-audit-applicability/)
    *   [Salary & HRA](https://taxguru.in/tools/#salary)
        *   [Salary Calculator (CTC to In-Hand)](https://taxguru.in/tools/salary-calculator/)
        *   [HRA Exemption Calculator](https://taxguru.in/tools/hra-exemption-calculator/)
        *   [Rent Receipt Generator](https://taxguru.in/tools/rent-receipt-generator/)
        *   [Gratuity Calculator](https://taxguru.in/tools/gratuity-calculator/)
        *   [Leave Encashment Calculator](https://taxguru.in/tools/leave-encashment-calculator/)
        *   [Pension Tax Calculator](https://taxguru.in/tools/pension-tax-calculator/)
        *   [EPF Calculator](https://taxguru.in/tools/epf-calculator/)
    *   [Savings & Loans](https://taxguru.in/tools/#savings)
        *   [PPF Calculator](https://taxguru.in/tools/ppf-calculator/)
        *   [Sukanya Samriddhi Calculator](https://taxguru.in/tools/sukanya-samriddhi-calculator/)
        *   [NPS Calculator](https://taxguru.in/tools/nps-calculator/)
        *   [FD & RD Calculator](https://taxguru.in/tools/fd-rd-calculator/)
        *   [Home Loan EMI Calculator](https://taxguru.in/tools/home-loan-emi-calculator/)
        *   [SIP Calculator](https://taxguru.in/tools/sip-calculator/)
        *   [CAGR & XIRR Calculator](https://taxguru.in/tools/cagr-calculator/)
        *   [Post Office Schemes Calculator](https://taxguru.in/tools/post-office-schemes-calculator/)
    *   [GST](https://taxguru.in/tools/#gst)
        *   [GST Calculator](https://taxguru.in/tools/gst-calculator/)
        *   [GST Interest, Late Fee & Penalty Calculator](https://taxguru.in/tools/gst-interest-penalty-calculator/)
        *   [GSTIN & PAN Validator](https://taxguru.in/tools/gstin-validator/)
        *   [GST Invoice Generator](https://taxguru.in/tools/gst-invoice-generator/)
        *   [Amount in Words Converter](https://taxguru.in/tools/amount-in-words/)
    *   [All Tax Calculators](https://taxguru.in/tools/)
*   [Service Tax](https://taxguru.in/category/service-tax/)
    *   [Articles](https://taxguru.in/filters/?cats=service-tax&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=service-tax&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=service-tax&court=0&filters=Y)
    *   [Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=service-tax&type=0&pyear=0&pmonth=&filters=Y)
*   [Company Law](https://taxguru.in/category/company-law/)
    *   [Articles](https://taxguru.in/filters/?cats=company-law&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=company-law&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=company-law&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=company-law&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=company-law&type=circulars&filters=Y)
*   [Excise](https://taxguru.in/category/excise-duty/)
    *   [Articles](https://taxguru.in/filters/?cats=excise-duty&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=excise-duty&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=excise-duty&court=0&filters=Y)
    *   [Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=excise-duty&type=0&pyear=0&pmonth=&filters=Y)
*   [Customs](https://taxguru.in/category/custom-duty/)
    *   [Articles](https://taxguru.in/filters/?cats=custom-duty&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=custom-duty&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=custom-duty&court=0&filters=Y)
    *   [Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=custom-duty&type=0&pyear=0&pmonth=&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=custom-duty&type=circulars&pyear=0&pmonth=&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=custom-duty&type=notifications&pyear=0&pmonth=&filters=Y)
    *   [Notifications N.T.](https://taxguru.in/notifications-filters/?cats=custom-duty&type=notifications-n-t&pyear=0&pmonth=&filters=Y)
    *   [Notifications ADD](https://taxguru.in/notifications-filters/?cats=custom-duty&type=anti-dumping-duty-notifications&pyear=0&pmonth=&filters=Y)
*   [GST](https://taxguru.in/category/goods-and-service-tax/)
    *   [Articles](https://taxguru.in/filters/?cats=goods-and-service-tax&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=goods-and-service-tax&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=goods-and-service-tax&court=0&filters=Y)
    *   [All Notifications/Circulars](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=notifications&filters=Y)
    *   [Notifications CGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=central-tax-notifications&pyear&pmonth=&filters=Y)
    *   [Notifications- CGST Rate](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=central-tax-rate-notifications&filters=Y)
    *   [Notifications IGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=integrated-tax-notifications&filters=Y)
    *   [Notifications IGST Rate](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=integrated-tax-rate-notifications&filters=Y)
    *   [Notifications- Compensation Cess](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=compensation-cess-notification&filters=Y)
    *   [Notifications- Compensation Cess Rate](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=compensation-cess-rate-notifications&pyear&pmonth=&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=circulars&filters=Y)
    *   [Circulars CGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=central-tax-circulars&filters=Y)
    *   [Circulars IGST](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=circular-igst&filters=Y)
    *   [Circulars- Compensation Cess](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=circular-compensation-cess&filters=Y)
    *   [UT Tax(Rate)Notifications](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=union-territory-tax-rate-notifications&pyear&pmonth=&filters=Y)
    *   [UT Tax Notifications](https://taxguru.in/notifications-filters/?cats=goods-and-service-tax&type=union-territory-tax-notifications&pyear&pmonth=&filters=Y)
    *   [MVAT](https://taxguru.in/tag/mvat/)
*   [CA CS CMA](https://taxguru.in/category/chartered-accountant/)
    *   [Articles](https://taxguru.in/filters/?cats=chartered-accountant&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=chartered-accountant&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=chartered-accountant&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=chartered-accountant&type=0&filters=Y)
    *   [Empanelment](https://taxguru.in/tag/empanelment/)
    *   [ICAI](https://taxguru.in/tag/icai/)
    *   [ICSI](https://taxguru.in/tag/icsi/)
    *   [CMA](https://taxguru.in/tag/icwai/)
*   [DGFT](https://taxguru.in/category/dgft/)
    *   [Articles](https://taxguru.in/filters/?cats=dgft&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=dgft&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=dgft&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=dgft&type=notifications&filters=Y)
    *   [Public Notices](https://taxguru.in/notifications-filters/?cats=dgft&type=public-notices&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=dgft&type=circulars&filters=Y)
    *   [Trade Notices](https://taxguru.in/notifications-filters/?cats=dgft&type=trade-notices&filters=Y)
*   [RBI](https://taxguru.in/category/rbi/)
    *   [Articles](https://taxguru.in/filters/?cats=rbi&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=rbi&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=rbi&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=rbi&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=rbi&type=circulars&filters=Y)
    *   [Master Directions](https://taxguru.in/notifications-filters/?cats=rbi&type=master-directions&filters=Y)
    *   [Master Circulars](https://taxguru.in/notifications-filters/?cats=rbi&type=master-circulars&filters=Y)
*   [SEBI](https://taxguru.in/category/sebi/)
    *   [Articles](https://taxguru.in/filters/?cats=sebi&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=sebi&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=sebi&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=sebi&type=notifications&filters=Y)
    *   [Circulars](https://taxguru.in/notifications-filters/?cats=sebi&type=circulars&filters=Y)
    *   [Regulations](https://taxguru.in/notifications-filters/?cats=sebi&type=regulations&filters=Y)
    *   [Press Releases](https://taxguru.in/notifications-filters/?cats=sebi&type=press-releases&filters=Y)
*   [Finance](https://taxguru.in/category/finance/)
    *   [Articles](https://taxguru.in/category/finance/?type=articles)
    *   [News](https://taxguru.in/category/finance/?type=news)
    *   [Judiciary](https://taxguru.in/category/finance/?type=judiciary-2)
    *   [Notifications](https://taxguru.in/category/finance/?type=notifications)
*   [Corp Law](https://taxguru.in/category/corporate-law/)
    *   [Articles](https://taxguru.in/filters/?cats=corporate-law&type=articles&court=0&filters=Y)
    *   [News](https://taxguru.in/filters/?cats=corporate-law&type=news&court=0&filters=Y)
    *   [Judiciary](https://taxguru.in/filter-judiciary/?cats=corporate-law&court=0&filters=Y)
    *   [Notifications](https://taxguru.in/notifications-filters/?cats=corporate-law&type=0&filters=Y)
    *   [CCI Notifications](https://taxguru.in/tag/cci-notifications/?type=notification)
    *   [PPF Notifications](https://taxguru.in/tag/ppf-notification/?type=notification)
    *   [Insolvency Law](https://taxguru.in/tag/bankruptcy-code/)
    *   [RERA](https://taxguru.in/tag/rera/)
    *   [IRDAI](https://taxguru.in/tag/irda/)
    *   [IFSCA](https://taxguru.in/tag/ifsca/)
    *   [PMLA](https://taxguru.in/tag/prevention-of-money-laundering-act/)
    *   [FSSAI](https://taxguru.in/tag/fssai/)

TOP STORIES

[_Income Tax_ TOLA Cannot Revive Already Expired Fresh Assessment Limitation: Delhi HC](https://taxguru.in/income-tax/tola-cannot-revive-expired-fresh-assessment-limitation-delhi-hc.html) [_Income Tax_ Income Tax Penalty Can Be Imposed During Pendency of Quantum Appeal: P&H HC](https://taxguru.in/income-tax/income-tax-penalty-imposed-pendency-quantum-appeal-punjab-haryana-high-court.html) [_Income Tax_ Genuine Trading Transactions Cannot Be Treated as Accommodation Entries: ITAT Delhi](https://taxguru.in/income-tax/genuine-trading-transactions-cannot-treated-accommodation-entries-itat-delhi.html) [_Income Tax_ Gaushala Activities Are Charitable, Not Religious; Section 80G Approval Allowed: ITAT Delhi](https://taxguru.in/income-tax/gaushala-activities-charitable-not-religious-section-80g-approval-allowed-itat-delhi.html) [_Income Tax_ Form 26AS Mismatch Alone Cannot Justify Income Addition: ITAT Ranchi](https://taxguru.in/income-tax/form-26as-mismatch-cannot-justify-income-addition-itat-ranchi.html) [_Income Tax_ Bogus Purchase Disallowance Reduced from 25% to 5% Based on Market Practices: ITAT Delhi](https://taxguru.in/income-tax/bogus-purchase-disallowance-reduced-25-percent-5-percent-based-market-practices-itat-delhi.html) [_Income Tax_ Reassessment Completed in Deceased Assessee’s Name Void Ab Initio: ITAT Delhi](https://taxguru.in/income-tax/reassessment-completed-deceased-assessees-void-ab-initio-itat-delhi.html) [_Income Tax_ Seven Hearing Notices Without Effective Opportunity: ITAT Bangalore Sets Aside Ex Parte Order](https://taxguru.in/income-tax/hearing-notices-without-effective-opportunity-itat-bangalore-sets-parte-order.html)

[Home](https://taxguru.in/)/[Company Law](https://taxguru.in/category/company-law/)/[Articles](https://taxguru.in/type/articles/)/Understanding Corporate Identification Number (CIN)

[Company Law](https://taxguru.in/category/company-law/)

[Understanding Corporate Identification Number (CIN)](https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html)
============================================================================================================================================

By [Jayanti Jha Roda](https://taxguru.in/author/jayantijharoda_5894/) [Company Law](https://taxguru.in/category/company-law/) [Articles](https://taxguru.in/type/articles/) [March 2, 2025](https://taxguru.in/2025/03/02/)

Share:[](https://twitter.com/intent/tweet?url=https%3A%2F%2Ftaxguru.in%2Fcompany-law%2Funderstanding-corporate-identification-number-cin.html&text=Understanding%20Corporate%20Identification%20Number%20%28CIN%29)[](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Ftaxguru.in%2Fcompany-law%2Funderstanding-corporate-identification-number-cin.html)[](https://api.whatsapp.com/send?text=Understanding%20Corporate%20Identification%20Number%20%28CIN%29%20https%3A%2F%2Ftaxguru.in%2Fcompany-law%2Funderstanding-corporate-identification-number-cin.html)[](https://t.me/share/url?url=https%3A%2F%2Ftaxguru.in%2Fcompany-law%2Funderstanding-corporate-identification-number-cin.html&text=Understanding%20Corporate%20Identification%20Number%20%28CIN%29)

Advertisement 

**Summary:** A Corporate Identification Number (CIN) is a unique 21-character alphanumeric code assigned to companies registered in India by the Registrar of Companies (ROC) under the Ministry of Corporate Affairs (MCA). It applies to private and public limited companies, government-owned entities, and not-for-profit organizations. The CIN structure consists of six sections that provide details about a company, including listing status, industry type, state of registration, year of incorporation, classification (such as private or public limited), and registration number. For example, an “L” at the beginning indicates a listed company, while a “U” denotes an unlisted one. The industry code identifies the business sector, and state codes such as “RJ” (Rajasthan) or “MH” (Maharashtra) indicate the registration state. Companies must use CIN on official documents, including invoices, memos, letterheads, and MCA filings. Changes in listing status, state of registration, or industry sector can lead to CIN modifications. Failure to mention CIN in required documents results in penalties of ₹1,000 per day, up to ₹1,00,000. Understanding CIN helps businesses ensure compliance and accurate company identification in legal and financial transactions.

**WHAT IS CIN?**

Corporate Identification Number (CIN) is a 21-digit alpha-numeric number assigned to all Private Limited Companies, Person Companies, Government of India Companies, State Government Companies, Not-for-Profit, Nidhi Companies, and other entities registered in India.

CIN number means that it is a unique identification number assigned by the ROC (Registrar of Companies) of each state under the MCA (Ministry of Corporate Affairs). CIN numbers are assigned to companies registered in India by ROCs located across the country.

**CIN FULL FORM & DECODING:**

| **Listing Status** | **State Code** | **Ownership** | **Industry Code** | **Year of Incorporation** | **Registration Number** |

| L | 54321 | PTC | RJ | 2010 | 010431 |

**In the above example, the CIN can be broken down as follows:**

 **Section-1:** The first character – L

**Section-2:** The next five digits – 54321

**Section-3:** The next two letters – RJ

**Section-4:** The next four digits – 2010

**Section-5:** The next three characters – PTC

**Section-6:** The last six digits – 010431

**Each section provides the following information:**

 **Section-1:**Consists of the first character of CIN that reveals whether a company is “Listed” or “Unlisted” on the Indian stock market. In other words, the first character implies the Stock Market listing status. In case a company is listed, the CIN would start with the letter ‘L’ and in case a company isn’t listed it would start with the letter ‘U’.

**Section-2:**Consists of the next set of five numeric digits that categorizes the economic activity of a company or to which industry the company belongs to. This classification is based on the nature of the economic activities which would be carried out by such an establishment. The Ministry of Corporate Affairs (MCA) has allotted a number to every category or industry.

**Section-3:**Consists of the next two letters that denote the Indian state where the company is registered. For instance, RJ is for Rajasthan, MH is for Maharashtra, DL is for Delhi, etc. It works in a similar fashion as the car registration number.

**Section-4:**Consists of the next set of four numeric digits that signifies the year of incorporation of a company.

**Section-5:**Consists of the following three letters that denote the company classification. These three letters help to identify whether a company is a private limited company or a public limited company. If the CIN number here is FTC, it would mean that such a company is a subsidiary of any foreign company or if it’s GOI, it would imply that such company is owned by the Indian Government.

**Section-6:**Consists of the remaining six numeric digits that denote the registration number provided by the respective Registrar of Companies (ROC).

**ABBREVIATIONS IN CIN NUMBER**

 **The abbreviations used in the Section-5 of the CIN are as follows:**

*   **FLC:** Financial Lease Company as Public Limited
*   **FTC:** Subsidiary of a Foreign Company as Private Limited Company
*   **GAP:** General Association Public
*   **GAT:** General Association Private
*   **GOI:** Companies owned by the Government of India
*   **NPL:** Not-for-Profit License Company (Section 8 Company)
*   **OPC:** One Person Company
*   **PLC:** Public Limited Company
*   **PTC:** Private Limited Company
*   **SGC:** Companies owned by State Government
*   **ULL:** Public Limited Company with Unlimited Liability
*   **ULT:** Private Company with Unlimited Liability

**USAGE OF CORPORATE INCORPORATION NUMBER**

 Every company that is established in India needs to quote its Corporate Identification Number on various documents which include:

*   On invoices, bills and receipts
*   On notice
*   On memos
*   On letterheads
*   Annual Reports and audits
*   Every e-form submission on the MCA portal
*   Company’s official publications
*   Any other company publications

**CHANGING CORPORATE IDENTIFICATION NUMBER**

CIN which is provided to every registered company for the purpose of identification **can be changed in certain cases** such as:

*   Any change in the listing status of a company
*   Any change in the location or change of state where the company’s registered office is situated
*   Any change in the industry/sector to which a company belongs

**PENALTY FOR NON-COMPLIANCE OF MENTIONING CIN**

Penalty of Rs. 1000/day on the defaulting Company and Officers in Default (Maximum penalty: Rs. 100000).

**Read TaxGuru often?** Tell Google to show you more of our coverage in Top Stories.

[Make TaxGuru a preferred source](https://www.google.com/preferences/source?q=taxguru.in)

Opens Google. You will need to be signed in to your Google account, and the setting is yours to change at any time.

Advertisement

Filed under [Companies Act](https://taxguru.in/tag/companies-act/)[Companies Act 2013](https://taxguru.in/tag/new-companies-bill/)

Author Info
-----------

[![Jayanti Jha Roda](https://taxguru.in/wp-content/uploads/2025/02/IMG_20230513_105110-1-300x300.jpg)](https://taxguru.in/author/jayantijharoda_5894/)

Name: [Jayanti Jha Roda](https://taxguru.in/author/jayantijharoda_5894/)

Qualification: CS

Company: GOYAL SALT LIMITED

Location: Jaipur, Rajasthan

Articles Published: [2](https://taxguru.in/author/jayantijharoda_5894/)

[View full profile →](https://taxguru.in/author/jayantijharoda_5894/)

More from Jayanti Jha Roda

*   [Landmark Civil Cases in India: Key Judgments & Impact](https://taxguru.in/corporate-law/landmark-civil-cases-india-key-judgments-impact.html) March 5, 2025

### Join TaxGuru's Network for the latest updates on Income Tax, GST, Company Law, Corporate Laws and other related subjects.

*   [Join Our WhatsApp Group](https://taxguru.in/join-whatsapp/)
*   [Join Our Telegram Group](https://t.me/joinchat/BGj3g9RD_WZiZWI1)
*   [Review us on Google](https://www.google.com/search?q=taxguru+publication+llp#lrd=0x3be7b720b9368c09:0x121d5084350907e6,1,,,)

Related Articles in Company Law

[

![Consolidated Financial Statements Under Companies Act, 2013: Applicability, Exemptions and Accounting Standards](https://taxguru.in/wp-content/uploads/2026/07/Company-Law-News-Circular-Act-Judgement-Articles-and-Notifications.jpg)

### Consolidated Financial Statements Under Companies Act, 2013: Applicability, Exemptions and Accounting Standards

December 28, 2026](https://taxguru.in/company-law/consolidated-financial-statements-companies-act-2013-applicability-exemptions-accounting-standards.html)[

![Request for Extension of Due Date for Filing of Annual Financial Statements by Companies](https://taxguru.in/wp-content/uploads/2026/08/Company-Law-Category-Image-5.jpg)

### Request for Extension of Due Date for Filing of Annual Financial Statements by Companies

December 28, 2026](https://taxguru.in/company-law/request-extension-due-date-filing-annual-financial-statements-companies.html)[

![MCA Simplifies Company and LLP Incorporation Through SPICe+ and FiLLiP](https://taxguru.in/wp-content/uploads/2026/08/Company-Law-Category-Image-2.jpg)

### MCA Simplifies Company and LLP Incorporation Through SPICe+ and FiLLiP

December 28, 2026](https://taxguru.in/company-law/mca-simplifies-company-llp-incorporation-spice-fillip.html)[

![MCA V3 Portal Issues: Filing Failures, Helpdesk and Additional Fee Relief](https://taxguru.in/wp-content/uploads/2026/08/Company-Law-Latest-Update-Case-Laws-Notifications-Articles.jpg)

### MCA V3 Portal Issues: Filing Failures, Helpdesk and Additional Fee Relief

December 28, 2026](https://taxguru.in/company-law/mca-v3-portal-issues-filing-failures-helpdesk-additional-fee-relief.html)[

![Companies (Indian Accounting Standards) Second Amendment Rules, 2026](https://taxguru.in/wp-content/uploads/2020/02/Company-Law-in-India.jpg)

### Companies (Indian Accounting Standards) Second Amendment Rules, 2026

December 28, 2026](https://taxguru.in/company-law/companies-indian-accounting-standards-amendment-rules-2026.html)[

![Company Name Change Attracts No Stamp Duty: Himachal Pradesh High Court](https://taxguru.in/wp-content/uploads/2026/10/All-High-Courts.jpg)

### Company Name Change Attracts No Stamp Duty: Himachal Pradesh High Court

December 28, 2026](https://taxguru.in/company-law/company-change-attracts-no-stamp-duty-himachal-pradesh-high-court.html)

Leave a Reply [Cancel reply](/company-law/understanding-corporate-identification-

[The verbatim page text stops here, 39906 of 49330 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 9424 characters.]
The page content you provided doesn't include the information you asked for. It's mostly site navigation, subscription pricing, headlines, and footer links, with no article body.

- **CIN position-by-position meaning:** Not included.
- **3-letter company type codes:** Not included.
- **2-letter state codes:** Not included.
- **When a CIN changes (listing, state move, conversion):** Not included.
- **LLPIN mentions and newer formats:** None.
- **Official sources cited:** None.
- **Publication date:** Not stated for this article. The page's URL slug (`number-cin.html`) suggests it covers CIN numbers, but the text itself doesn't say when it was published.

If you paste the full article text, I can extract these details from it.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 3 · 11:30:36</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 5 · 11:30:43</summary>

```text
Fetched https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences from a non-preapproved source (HTTP 200 OK, text/html, 11568 characters).
<fetched-web-content>
LLPIN vs CIN vs FCRN: three identifiers, one register, zero tolerance for mixing them up | CorpIntel

Corporate Intelligence

[![CorpIntel](/corpintel.svg)](/)

[Pricing](/pricing)[Search](/search)[Companies](/companies)[Top Lists](/top)[States](/states)[Industries](/industry)[Cities](/city)[Guides](/guides)[Blog](/blog)

2.8M+ company records

[Sign in](/login)

Blog · identifiers

LLPIN vs CIN vs FCRN: three identifiers, one register, zero tolerance for mixing them up
========================================================================================

Three MCA identifiers cover three different entity forms. Confusing them causes real problems in due diligence and filings.

By Team CorpIntel · Published 2026-04-08 · Updated 2026-10-14 · 4 min

#### ◈On this page

*   [Why this matters](#section-0)
*   [CIN — the company identifier](#section-1)
*   [LLPIN — the Limited Liability Partnership identifier](#section-2)
*   [FCRN — the foreign company identifier](#section-3)
*   [Which identifier to ask for](#section-4)
*   [Related identifiers you'll encounter](#section-5)

#### ◆Related guides

*   [What is a CIN? A Complete Guide to Corporate Identification Numbers](/guides/what-is-cin-corporate-identification-number)

#### ⬢More from the blog

*   [Director networks: stored associations and Section 165](/blog/director-networks-and-section-165)
*   [Reading strike-off notices and company status](/blog/strike-off-mechanics-how-companies-leave-the-mca-register)
*   [A company-record due-diligence worksheet](/blog/due-diligence-on-indian-private-companies-2026)

identifiersCINLLPINFCRN

TC

Team CorpIntel

Editorial & Research Desk

CorpIntel's publishing desk for company data explainers and corporate research guides.

[LinkedIn →](https://www.linkedin.com/company/corpintel-io)[team@corpintel.io](mailto:team@corpintel.io)

◈KEY TAKEAWAYS4 points

*   →CIN — 21 characters — is for Indian companies registered under the Companies Act.
*   →LLPIN — 7 characters — is for Limited Liability Partnerships registered under the LLP Act.
*   →FCRN — distinct format — is for foreign companies that have established a place of business in India.
*   →Treating one as the other on a contract, filing, or payment instruction is a meaningful operational error.

◈BLOG · 6 SECTIONS4 min read

Why this matters
----------------

In a due-diligence workflow, you often get a mix of entities — a company, an LLP, and an Indian branch of a foreign company — as counterparties in a single transaction. Each of them has an MCA identifier, but the identifiers are not interchangeable and not of the same structure. Using the wrong identifier on a form, a bank mandate, or a KYC pack creates downstream errors that cost time and, occasionally, money.

This piece is a short reference you can bookmark. It's also the canonical expansion of our glossary entries on each identifier, for readers who want the identifiers in context together rather than one at a time.

CIN — the company identifier
----------------------------

A Corporate Identification Number (CIN) is the 21-character alphanumeric identifier assigned by MCA to every company registered under the Companies Act 2013 (or its predecessor, the 1956 Act). It is structured — listing status, NIC industry code, state, year, ownership type, registration number — which means you can tell things about the entity just by reading the string.

Every Indian Private Limited, Public Limited, One Person Company, Section 8 non-profit, government company, and state government company has a CIN. A CIN is allocated at incorporation but can change following certain corporate or jurisdiction changes. Check current and former identifiers against official records.

Companies display their CIN on letterheads, invoices, notices, and websites under Section 12 of the Companies Act. If a counterparty you are transacting with is an Indian company, the CIN should be visible on their communications. Our guide What Is a CIN? walks through each segment in detail.

LLPIN — the Limited Liability Partnership identifier
----------------------------------------------------

An LLPIN is the MCA identifier for every Limited Liability Partnership registered under the LLP Act 2008. Unlike a CIN, an LLPIN is a 7-character alphanumeric string — short and unstructured. You cannot infer the LLP's state, industry, or year from the LLPIN alone; you have to look up the master record.

LLPs are structurally different from companies. They file annual returns under the LLP Act (not the Companies Act 2013), they have designated partners rather than directors, and their governance is bound by the LLP Agreement rather than an MOA/AOA. Treating an LLP as a company on a filing or a contract is a material error.

FCRN — the foreign company identifier
-------------------------------------

An FCRN is issued by the MCA to a foreign company that has established a place of business in India under Chapter XXII of the Companies Act 2013. A foreign company with an Indian branch office, liaison office, or project office files Form FC-1 to register within 30 days of setting up operations, and receives an FCRN.

Foreign subsidiaries of foreign parents — where the Indian entity is a separately incorporated company — get a regular CIN (not FCRN), typically with 'FTC' or 'FLC' in the ownership segment of the CIN indicating that a majority foreign ownership is declared. This distinction trips up a lot of first-time users: the Indian subsidiary of a multinational has a CIN, not an FCRN.

Which identifier to ask for
---------------------------

Ask the organisation for its legal identifier and confirm it against the relevant official register. A name suffix is only a clue: Section 8 companies may omit Limited, and a foreign-style suffix alone does not establish a registered foreign-company presence.

Do not manufacture a CIN from a name or substitute a GSTIN for a company identifier. GST registrations and corporate identities answer different questions, and multiple GST registrations can exist within one state under applicable rules.

Related identifiers you'll encounter
------------------------------------

DIN and DPIN: director identifiers. DIN for company directors, DPIN historically for LLP designated partners. In practice DIN is the broader identifier and MCA now treats it as covering both.

PAN: the 10-character Income Tax identifier every company, LLP, and taxpayer has. Distinct from the MCA identifier.

TAN: the Tax Deduction Account Number, for TDS and TCS compliance. Again, distinct from the MCA identifier.

Confirm identifiers against the relevant official register. This article does not promise complete LLP or foreign-company coverage in CorpIntel.

Each of these is in our glossary if you want the long definition.

Official references and corrections
-----------------------------------

Updated 14 October 2026 to correct unsupported or outdated statements. This is general educational information; source dates and dataset coverage still require checking for a specific company.

*   [Companies Act, 2013 — India Code (check current amendments and exemptions)](https://www.indiacode.nic.in/indiacode/handle/123456789/2114?view_type=browse)
*   [MCA — company and director information, forms and notifications](https://www.mca.gov.in/)

References explain the underlying rules. They do not certify a particular company, director or CorpIntel record. Check current amendments, notifications and the documents for your situation.

TC

Team CorpIntel

Editorial & Research Desk

Team CorpIntel is the publishing identity for our company data explainers, guides and research articles. Public directory records are compiled from datasets and public directories; their source and coverage limitations are described on our About page. Articles provide general information and should be checked against current official sources before use. Our content is educational and is not reviewed by a chartered accountant, Company Secretary, notary or other professional reviewer. Check current official sources and consult an independent qualified professional before relying on it. For a factual correction, contact corrections@corpintel.io with the article URL and supporting source.

[LinkedIn →](https://www.linkedin.com/company/corpintel-io)[team@corpintel.io](mailto:team@corpintel.io)

◈TERMS USED IN THIS POSTglossary

*   [
    
    Corporate Identification Number(CIN)
    
    The 21-character alphanumeric code assigned to every Indian company at incorporation.
    
    ](/glossary/cin)
*   [
    
    Limited Liability Partnership Identification Number(LLPIN)
    
    The identifier assigned to every Limited Liability Partnership (LLP) at registration.
    
    ](/glossary/llpin)
*   [
    
    Foreign Company Registration Number(FCRN)
    
    The identifier assigned to a foreign company that has established a place of business in India.
    
    ](/glossary/fcrn)
*   [
    
    Director Identification Number(DIN)
    
    The 8-digit unique identifier assigned to every individual who serves as a director of an Indian company.
    
    ](/glossary/din)
*   [
    
    Designated Partner Identification Number(DPIN)
    
    The LLP equivalent of DIN — unique identifier for designated partners of Limited Liability Partnerships.
    
    ](/glossary/dpin)

◈RELATED GUIDES1 picks

*   [
    
    What is a CIN? A Complete Guide to Corporate Identification Numbers
    
    Every Indian company has a 21-character CIN. Here's exactly what each segment encodes — from listing status to state to the year of incorporation.
    
    ](/guides/what-is-cin-corporate-identification-number)

◈MORE FROM THE BLOG3 posts

*   [
    
    Director networks: stored associations and Section 165
    
    Read appointment history carefully and avoid turning an incomplete directory count into an eligibility verdict.
    
    ](/blog/director-networks-and-section-165)
*   [
    
    Reading strike-off notices and company status
    
    Distinguish a proposal, a final removal and a restoration order before drawing conclusions from a directory status.
    
    ](/blog/strike-off-mechanics-how-companies-leave-the-mca-register)
*   [
    
    A company-record due-diligence worksheet
    
    A reproducible way to record identity, dates, evidence gaps and questions when researching an Indian company.
    
    ](/blog/due-diligence-on-indian-private-companies-2026)

![CorpIntel](/corpintel.svg)

Independent Indian company and director directory, with educational guides to public corporate records.

Made in India · Since 2025

Source dates where recorded

[](https://www.linkedin.com/company/corpintel-io)[](https://twitter.com/corpintel_io)

Company

*   [About](/about)
*   [Contact](/contact)
*   [FAQ](/faq)

Browse

*   [Browse by State](/states)
*   [Browse by ROC Office](/roc)
*   [Browse by Industry (NIC)](/industry)
*   [Browse by City](/city)
*   [Browse by Year](/incorporated-in)
*   [Guides & Explainers](/guides)
*   [Sitemap](/sitemap.xml)

Popular

*   [Delhi](/companies-in-delhi)
*   [Maharashtra](/companies-in-maharashtra)
*   [Karnataka](/companies-in-karnataka)
*   [Tamil Nadu](/companies-in-tamil-nadu)
*   [Mumbai](/city/mumbai)
*   [Delhi](/city/delhi)
*   [Bangalore](/city/bangalore)
*   [Chennai](/city/chennai)

Resources

*   [Research guides](/guides)
*   [Glossary](/glossary)
*   [Data accuracy](/data-accuracy)
*   [Corrections](/corrections)

© 2026 CorpIntel · Made in India · Compiled company records.

[Terms](/terms)·[Privacy](/privacy)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 6 · 11:30:44</summary>

```text
Fetched https://www.incorpx.io/blog/llpin-llp-identification-number from a non-preapproved source (HTTP 200 OK, text/markdown, 32212 characters).
<fetched-web-content>
---
title: "LLPIN: LLP Identification Number Explained | IncorpX"
url: "https://www.incorpx.io/blog/llpin-llp-identification-number"
description: "LLPIN is the LLP Identification Number the Registrar allots on incorporation, in the form AAA-1234. Its format, how to find it, where to print it and its uses."
type: "blog"
breadcrumb: "Home > Blog > LLPIN: LLP Identification Number Explained"
author: "Dhanush Prabha"
published: "2026-12-25"
modified: "2026-12-25"
reading_time: "16 min"
word_count: 3503
keywords: "llpin, llpin full form, llp identification number, llpin format, llpin number, what is llpin, how to find llpin, llpin search, llpin vs cin, fllpin, llp master data, llp registration number, llpin on invoice, section 21 llp act, llpin and dpin"
source: "IncorpX"
---

[LLP](https://www.incorpx.io/blog/category/limited-liability-partnership)

# LLPIN: LLP Identification Number Explained

LLPIN is the LLP Identification Number the Registrar allots on incorporation, in the form AAA-1234. Its format, how to find it, where to print it and its uses.

[Dhanush Prabha](https://www.incorpx.io/author/dhanush-prabha)  25 Dec 2026 16 min read 12.4K views

LLPIN, the Limited Liability Partnership Identification Number, is the unique number the Registrar of Companies allots to an LLP on incorporation, in the form AAA-1234: three letters, a hyphen and four digits. It appears on the certificate of incorporation, links every MCA filing to the LLP and must be printed on its invoices and letters.

Every LLP in India carries an LLPIN from the day it is incorporated until the day it closes or becomes a company. It is how the Ministry of Corporate Affairs keeps track of the LLP, how a buyer or bank verifies it, and one of the details the law requires on every invoice and letter the LLP sends. Getting it right on documents, and knowing how to use it to check other LLPs, saves time and avoids penalties. Yet partners often confuse it with a company's CIN, with the LLP's PAN or with the identification numbers of the partners themselves. This guide explains what an LLPIN is and how it is formed, how it is allotted, how to find any LLP's number and what its master data shows, where the law requires it to be printed, how it is used in MCA filings, when it changes and when it does not, how it differs from other numbers, and how to use it to check an LLP before dealing with it.

- **Meaning:** the unique identification number of an LLP, allotted by the Registrar on incorporation.
- **Format:** three letters, a hyphen and four digits, such as AAA-1234; it encodes nothing else.
- **Display:** Section 21 of the LLP Act requires it on invoices, official correspondence and publications, on pain of a ₹10,000 penalty.
- **Permanence:** it survives name changes, office moves and partner changes, and is replaced only on conversion into a company.
- **Lookup:** anyone can find an LLPIN and the LLP's master data on the MCA website.

## What Is an LLPIN?

**An LLPIN** is the Limited Liability Partnership Identification Number, a unique and permanent number that the Registrar of Companies allots to a limited liability partnership when it is incorporated under the Limited Liability Partnership Act, 2008, recorded on its certificate of incorporation and used to identify it in the records of the Ministry of Corporate Affairs.

An LLP is a body corporate separate from its partners, so it needs its own identity in the official records, much as a company does. The LLPIN provides that identity. It is the number the MCA system uses to tie together the LLP's incorporation documents, its LLP agreement, every change in partners or office, and every annual statement and return. Because the LLP Act requires the LLP's registration number on its invoices and letters, the LLPIN also becomes part of the LLP's public face, alongside its name and registered office.

**A limited liability partnership** is a body corporate formed under the LLP Act, 2008, with perpetual succession and a legal existence separate from its partners, at least two designated partners, and partners whose liability is limited to their agreed contribution.

### Why an LLP Needs Its Own Number

An ordinary partnership firm has no identity apart from its partners in law, so it is usually identified by its name and PAN. An LLP is different. It owns property, signs contracts, sues and is sued in its own name, and it continues even when every partner changes. That separate, continuing existence needs a fixed reference that does not depend on any partner, and the LLPIN is that reference in the State's records.

LLPs are incorporated under **Section 12 of the Limited Liability Partnership Act, 2008**, which provides for the certificate of incorporation; Section 21 requires the registration number on invoices and correspondence, with a ₹10,000 penalty under Section 21(2) as substituted by the LLP (Amendment) Act, 2021 from 1 April 2022. LLP records are kept by the [Ministry of Corporate Affairs](https://www.mca.gov.in).

## LLPIN Format Explained

An LLPIN has three letters, a hyphen and four digits, for example AAA-1234 or ACB-5678. The MCA system assigns the numbers in sequence. Unlike a company's Corporate Identity Number, the LLPIN carries no coded information. It does not tell you the State, the year of incorporation, the industry or the type of entity. It is simply a unique key.

That design has a practical advantage. Because nothing about the LLP is built into the number, nothing about the LLP can make it change. A company's CIN changes when the company moves its registered office to another State or changes from private to public, because those facts are coded into it. An LLP's number stays the same through such changes.

| Identifier | Given to | Format | What it encodes |
| --- | --- | --- | --- |
| LLPIN | Indian LLPs | Three letters, hyphen, four digits, such as AAA-1234 | Nothing beyond a unique serial |
| FLLPIN | Foreign LLPs with a place of business in India | MCA-assigned identifier | Identity of the foreign LLP in Indian records |
| CIN | Indian companies | 21 characters | Listing status, industry, State, year, company type, serial |
| FCRN | Foreign companies with a place of business in India | MCA-assigned identifier | Identity of the foreign company in Indian records |

The [CIN format guide](https://www.incorpx.io/blog/cin-number-format-meaning-explained) decodes the 21 characters of a company's number for comparison.

### Reading an LLPIN Correctly

Because the LLPIN mixes letters and digits, it is easy to mistype. Copy it from the certificate rather than from memory, keep the hyphen, and watch for the letter O against the digit 0 and the letter I against the digit 1 in handwritten or scanned copies. A wrong character in a vendor form or contract points to a different LLP, or to none, and can hold up payments or registrations until corrected.

### Foreign LLPs in India

A limited liability partnership formed outside India that sets up a place of business here registers its particulars with the Registrar under the LLP Act and its rules. It then receives a Foreign LLP Identification Number, the FLLPIN, which plays the same role in Indian records as an LLPIN does for an Indian LLP, and appears on its filings with the Registrar.

![Office sign on a textured wall at the entrance of an LLP's premises](https://www.incorpx.io/cms/assets/images/blogs/jan-27/inline/llpin-llp-office-signboard.webp)

*An LLP's name ends with LLP, and its LLPIN is printed on its letterheads, invoices and filings.*

## How an LLPIN Is Allotted

1. **Name reservation:** the promoters reserve the LLP's name through RUN-LLP, or apply for it within the incorporation form.
2. **Incorporation application:** the designated partners file Form FiLLiP, the integrated form for incorporating an LLP, with the subscription details, registered office and partners' particulars.
3. **Registrar's approval:** the Registrar examines the form and, under Section 12 of the LLP Act, registers the LLP and issues a certificate of incorporation.
4. **LLPIN on the certificate:** the certificate of incorporation states the LLPIN, along with the date of incorporation; the LLP's PAN and TAN are typically allotted alongside through the integrated process.
5. **LLP agreement:** within 30 days of incorporation, the LLP files its agreement with the Registrar in Form 3, against its new LLPIN.

### From Application to LLPIN

The designated partners need a digital signature certificate before filing, and those without a Director Identification Number obtain one through the incorporation form itself. A name reserved through RUN-LLP stays reserved for 90 days, within which FiLLiP should be filed. Once the Registrar approves the form, the certificate with the LLPIN is issued by email and is available on the MCA portal. A form returned for resubmission delays the LLPIN, so the common reasons for rejection, such as unclear address proof or a name too close to an existing one, are worth checking first; the [FiLLiP rejection guide](https://www.incorpx.io/guide/how-to-fix-fillip-llp-rejection-2026) lists them.

### LLPIN on Conversion

A partnership firm, a private company or an unlisted public company can convert into an LLP under the Second, Third and Fourth Schedules to the LLP Act. On registration of the conversion, the new LLP receives an LLPIN and a certificate of registration, and the old entity's records close. A firm converting into an LLP also needs a new GST registration on the LLP's PAN, as the [GST registration for firms and LLPs](https://www.incorpx.io/blog/gst-registration-partnership-firm-llp) post explains, and the [partnership firm to LLP conversion](https://www.incorpx.io/convert-partnership-firm-to-llp) page covers the conversion itself.

### Assistance With LLP Registration and Compliance

IncorpX assists with LLP incorporation, Form 3 and Form 4 filings, annual Form 8 and Form 11 compliance, conversions and closures. Our team has assisted 15,000+ businesses with registrations and compliance. Listed amounts are IncorpX professional charges; MCA filing fees and stamp duty, where they apply, are government fees charged separately at actuals.

 [Talk to an Expert](https://www.incorpx.io/llp-registration)

## How to Find an LLPIN

### For Your Own LLP

The quickest source is the certificate of incorporation, which states the LLPIN near the top. The LLPIN also appears on the LLP's filed forms and on the MCA's acknowledgements. A well-run LLP prints it on its letterhead and invoices, so its own stationery should show it.

### For Any LLP

The Ministry of Corporate Affairs website lets anyone search for an LLP by name and find its LLPIN. Entering the LLPIN in the master data service then shows the LLP's public record. No login or fee is needed for the basic master data, which makes it the standard way to check an LLP before dealing with it.

### From Other Documents

An LLP's invoices, letters and website footer should carry the LLPIN under Section 21 of the LLP Act. A supplier's or partner's documents that leave it out are worth questioning, because the omission is itself a breach of the Act.

### If the Certificate Is Lost

An LLP that cannot find its certificate of incorporation can still find its LLPIN through the MCA search, since the number is public. A copy of the certificate and other filed documents can be obtained through the MCA's public documents service for a fee, and the Registrar can issue certified copies on application. Keep a digital copy of the certificate with the LLP's statutory records, because banks and buyers ask for it often.

## What the LLP Master Data Shows

**LLP master data** is the public summary of an LLP's record on the Ministry of Corporate Affairs website, viewed by entering its LLPIN, showing its identity, status, partners, capital contribution and the latest periods for which its statutory filings have been made.

- **Identity:** the LLP's name, LLPIN, registered office address and email.
- **Registration:** the date of incorporation and the Registrar of Companies concerned.
- **Status:** whether the LLP is active, under the process of striking off, struck off, converted, amalgamated or dissolved.
- **Partners:** the number of partners and designated partners, and the designated partners' names with their identification numbers.
- **Contribution:** the total obligation of contribution, which is the partners' agreed capital.
- **Filings:** the latest financial years for which the statement of account and solvency in Form 8 and the annual return in Form 11 have been filed.

Read together, these fields tell you whether the LLP exists, who stands behind it, how much capital the partners have committed and whether it keeps its filings up to date. For your own LLP, viewing the master data each year after the annual filings confirms that the Registrar has recorded them, and that the partners and office shown are current.

An LLP can show as active while being years behind on its Form 8 and Form 11 filings. Before extending credit or signing a long contract, check the latest years filed in the master data. Missing filings for two or more years are a warning sign, and can lead the Registrar to begin striking the LLP off.

## Where the LLPIN Must Appear

Section 21 of the LLP Act sets the rule. Every LLP must ensure that its invoices, official correspondence and publications bear its name, the address of its registered office and its registration number, together with a statement that it is registered with limited liability.

- **Invoices:** sales invoices, tax invoices and bills.
- **Official correspondence:** letters, emails sent on the LLP's behalf, quotations and contracts.
- **Publications:** brochures, catalogues, advertisements and, by common practice, the LLP's website.

A typical footer reads: "Example Traders LLP, LLPIN AAA-1234, Registered Office: \[address\]. Registered with limited liability under the Limited Liability Partnership Act, 2008." Under Section 21(2), as substituted by the LLP (Amendment) Act, 2021 from 1 April 2022, an LLP that contravenes the section is liable to a penalty of ₹10,000.

### Putting the Numbers Together on an Invoice

An LLP registered under GST issues tax invoices that must carry its GSTIN under the GST rules, and Section 21 of the LLP Act adds the LLPIN, registered office and limited liability statement. A clean invoice header therefore shows the LLP's name, its GSTIN, its LLPIN and the registered office, with the limited liability statement in the footer. Adding the PAN is common practice and helps buyers deducting tax at source. Building all of these into the invoice template once means every invoice complies without anyone having to remember.

### The Name Rule Behind It

Section 15 of the LLP Act requires every LLP's name to end with "Limited Liability Partnership" or "LLP", and Section 20 makes it an offence for anyone not incorporated as an LLP to trade under a name ending in those words, with a fine of ₹50,000 to ₹5 lakh. Printing the LLPIN beside the name is what lets the public check that the "LLP" in a name is real. A buyer who searches the number and finds the same name and office on the MCA website has confirmed, in under a minute, that it is dealing with a registered LLP.

A change of registered office or name must reach the invoices and letterhead. Invoices showing an **old address or name beside the LLPIN** are a Section 21 breach and confuse buyers checking the master data. Update templates the day the Registrar records the change.

![MCA portal sign-in page, the route to an LLP's master data and LLPIN](https://www.incorpx.io/cms/assets/images/blogs/jan-27/inline/llpin-mca-master-data.webp)

*The LLPIN can be checked on the MCA website's master data service, reached through the MCA sign-in page, which shows the LLP's status and designated partners.*

## The LLPIN in MCA Filings

Every form an LLP files with the Registrar is filed against its LLPIN. The main ones are these.

| Form | Purpose | Time limit |
| --- | --- | --- |
| Form 3 | LLP agreement and changes to it | Within 30 days of incorporation or of the change |
| Form 4 | Appointment, cessation or change of partners and designated partners | Within 30 days of the change |
| Form 8 | Statement of account and solvency | By 30 October each year |
| Form 11 | Annual return | By 30 May each year |

Late filing attracts an additional fee of ₹100 for each day of delay under the LLP Rules, with no upper limit, which makes a forgotten Form 8 or Form 11 expensive. The [Form 8 and Form 11 comparison](https://www.incorpx.io/blog/llp-form-8-vs-form-11) explains the two annual filings, the [Form 11 due date](https://www.incorpx.io/blog/llp-annual-return-form-11-due-date-2026) post covers the annual return, and the [LLP compliance](https://www.incorpx.io/llp-compliance) page covers the full calendar.

### When Filings Lapse

An LLP that stops filing does not lose its LLPIN, but it puts its existence at risk. Section 75 of the LLP Act allows the Registrar to strike off an LLP that is not carrying on business, and the LLP Rules treat an LLP that has not carried on business for 2 years as a candidate for striking off. Missing Form 8 and Form 11 filings are the usual trigger. The [LLP strike off for overdue filings](https://www.incorpx.io/blog/llp-strike-off-overdue-form-8-11) post explains the process and how to avoid it.

Treat the LLPIN as the key to a public file that anyone can open. A buyer, lender or investor who checks your master data sees your status, partners, contribution and filing record in one screen. Keeping that file current, with filings on time and partner changes recorded within 30 days, is the cheapest way to make the LLP look as reliable as it is.

## When an LLPIN Changes and When It Does Not

The LLPIN stays the same through every ordinary change in the LLP's life.

- **Change of name:** the LLP gets a fresh certificate showing the new name, with the same LLPIN.
- **Change of registered office:** within a State or to another State, recorded through Form 15, with the same LLPIN.
- **Change of partners:** admissions, retirements and changes of designated partners, recorded through Form 4.
- **Change of business or agreement:** recorded through Form 3.

The LLPIN ends only when the LLP stops being an LLP. An LLP that converts into a private company under Section 366 of the Companies Act, 2013 becomes a company with a CIN, as the [LLP to private company conversion](https://www.incorpx.io/convert-llp-to-private-limited-company) page explains. An LLP that is struck off or wound up keeps its LLPIN in the records with its status changed, and the number is never reassigned to another LLP. If the Tribunal restores a struck-off LLP, it continues under the same LLPIN.

Changing your LLP's name, office or partners? Our team can assist you with the MCA filings and the stationery updates that follow.

 [Talk to an Expert](https://www.incorpx.io/contact-us)

### Mergers and Arrangements

Sections 60 to 62 of the LLP Act allow compromises, arrangements and amalgamations of LLPs with the sanction of the Tribunal. In an amalgamation, the LLP that absorbs the others keeps its LLPIN, while each LLP that merges into it ends with its status recorded as amalgamated. Contracts, invoices and bank records of the merged LLPs then move to the surviving LLP's LLPIN.

## LLPIN vs Other Identification Numbers

An LLP and its partners hold a set of numbers, each issued by a different authority for a different purpose.

| Number | Issued by | Identifies | Used for |
| --- | --- | --- | --- |
| LLPIN | Registrar of Companies | The LLP | MCA filings, invoices and correspondence |
| DPIN or DIN | Ministry of Corporate Affairs | Each designated partner | Appointment and filings by designated partners |
| PAN | Income Tax Department | The LLP as a taxpayer | Income tax returns, TDS, bank accounts |
| TAN | Income Tax Department | The LLP as a tax deductor | TDS deposits and returns |
| GSTIN | GST authorities | The LLP in each State where registered | GST invoices and returns |
| Udyam number | Ministry of MSME | The LLP as an MSME | MSME benefits and loans |

### Designated Partner Numbers

Every designated partner of an LLP needs an identification number. The LLP Act calls it the Designated Partner Identification Number, but in practice a designated partner uses a Director Identification Number, which the MCA treats as the DPIN. One person can therefore act as a director of a company and a designated partner of an LLP with a single number. The number belongs to the person, while the LLPIN belongs to the LLP. When a designated partner leaves, the LLP records the change in Form 4 against its LLPIN, and the person keeps the DIN for any other role.

## Verifying an LLP Before You Deal With It

The LLPIN makes checking an LLP quick. Before signing a contract, lending money or extending credit, run four checks.

1. **Existence:** search the LLP's name on the MCA website and confirm the LLPIN matches the one printed on its invoices, letters and contract documents.
2. **Status:** confirm the master data shows it as active, not struck off or under the process of striking off.
3. **People:** confirm the designated partners named in the master data are the people you are dealing with.
4. **Filings:** confirm Form 8 and Form 11 are filed for recent years, which shows the LLP is maintained and its partners take their obligations seriously.

### Where Others Will Ask for It

The LLPIN comes up well beyond MCA filings. Banks ask for the certificate of incorporation showing it when opening a current account, and record it in their customer files. Large buyers and government departments ask for it in vendor registration forms, often alongside the GSTIN and PAN. Courts and lawyers use it to identify the LLP correctly in notices and pleadings. Each of these looks up the master data, so the details there should always match what the LLP tells them.

A mismatch on any of these is worth resolving before money changes hands. The [partnership and LLP comparison](https://www.incorpx.io/compare/partnership-vs-llp) explains why the LLP structure, with its public record, gives counterparties more to check than an ordinary firm.

## Common Mistakes With LLPINs

1. **Leaving it off invoices:** printing the LLP's name but not its LLPIN or the limited liability statement.
2. **Confusing it with a CIN:** entering an LLPIN where a CIN is asked for, or the other way round.
3. **Using the PAN instead:** quoting the PAN where the LLPIN is required in MCA forms, which the portal rejects as an invalid identifier.
4. **Old details beside it:** keeping a former name or address on stationery after a change.
5. **Assuming active means compliant:** relying on the status without checking the filing dates.
6. **Mixing partner and LLP numbers:** confusing a designated partner's DIN with the LLP's LLPIN, which sends forms to the wrong record.
7. **Mistyped characters:** entering the letter O for the digit 0, or dropping the hyphen, in vendor forms and contracts.
8. **No copy on file:** keeping no digital copy of the certificate of incorporation, so every bank or buyer request becomes a search.

## Summary

An LLPIN is the unique, permanent identification number the Registrar of Companies allots to an LLP on incorporation under Section 12 of the LLP Act, in the form of three letters, a hyphen and four digits, such as AAA-1234. It encodes nothing beyond identity, so it stays the same through changes of name, office, partners and business, and ends only when the LLP becomes a company or ceases to exist. Section 21 requires it on invoices, correspondence and publications, on pain of a ₹10,000 penalty, and every MCA filing is made against it. Anyone can find an LLPIN and the LLP's master data on the MCA website, which makes it the first check before dealing with any LLP. [LLP registration](https://www.incorpx.io/llp-registration) assistance is available for new LLPs.

### Keep Your LLP Registered and Compliant

IncorpX assists with LLP incorporation, LLP agreement and partner filings, annual Form 8 and Form 11 compliance, conversions and closures. Listed amounts are IncorpX professional charges; MCA filing fees and stamp duty, where they apply, are government fees charged separately at actuals.

 [Get Assistance](https://www.incorpx.io/llp-compliance)

## Frequently Asked Questions

### What is LLPIN?

LLPIN stands for **Limited Liability Partnership Identification Number**, the unique number the Registrar of Companies allots to an LLP when it is incorporated under the LLP Act, 2008. It appears on the certificate of incorporation and identifies the LLP in every filing with the Ministry of Corporate Affairs.

### What is the format of an LLPIN?

An LLPIN has **three letters, a hyphen and four digits**, such as AAA-1234. Unlike a company's 21-character CIN, the LLPIN does not encode the State, year or type of entity; it is simply a unique serial identifier assigned by the MCA system at incorporation.

### How do I find the LLPIN of an LLP?

The LLPIN is printed on the **certificate of incorporation**. For any LLP, the Ministry of Corporate Affairs website lets you search by LLP name to find its LLPIN, and the LLP master data, viewed with the LLPIN, shows its status, partners and filing history.

### Is LLPIN the same as CIN?

An LLPIN is **not a CIN**. A CIN is the 21-character Corporate Identity Number given to companies, which encodes listing status, industry, State, year and type. An LLPIN is the shorter identifier given to LLPs. A company converted from an LLP gets a CIN in place of its LLPIN.

### Is LLPIN the same as the LLP registration number?

The registration number that Section 21 of the LLP Act requires on invoices and correspondence is the **LLPIN**, the number on the certificate of incorporation. Forms and contracts sometimes call it the LLP registration number, but there is only one such number for each LLP.

### Where must an LLP print its LLPIN?

Section 21 of the LLP Act requires every LLP's **invoices, official correspondence and publications** to show its name, registered office address and registration number, with a statement that it is registered with limited liability. An LLP that breaches this is liable to a penalty of ₹10,000.

### Does the LLPIN change when the LLP changes its name?

The LLPIN **stays the same** when an LLP changes its name, moves its registered office, even to another State, admits or removes partners, or changes its business. It changes only if the LLP becomes a different kind of entity, such as a company, which receives a CIN.

### What is FLLPIN?

FLLPIN is the **Foreign Limited Liability Partnership Identification Number** given to a foreign LLP that establishes a place of business in India and registers with the Registrar. It serves the same purpose as an LLPIN for an Indian LLP, in the MCA's records and filings.

### What is the difference between LLPIN and DPIN?

The LLPIN identifies the **LLP itself**, while a DPIN, Designated Partner Identification Number, identifies an individual designated partner. Today a designated partner uses a Director Identification Number, which the MCA treats as the DPIN, so one person can serve as a director and a designated partner with one number.

### Is LLPIN needed for GST registration?

The GST application for an LLP asks for the **certificate of incorporation, which carries the LLPIN**, along with the LLP agreement, the LLP's PAN and the designated partners' details. The GSTIN itself is built on the LLP's PAN, not its LLPIN.

### Is LLPIN the same as the LLP's PAN?

The LLPIN and PAN are **different numbers from different authorities**. The Registrar allots the LLPIN under the LLP Act, while the Income Tax Department allots the PAN, now usually together with incorporation through the FiLLiP form. Tax filings use the PAN, and MCA filings use the LLPIN.

### What does the LLP master data show?

The LLP master data on the MCA website shows the **LLP's name, LLPIN, registered office, date of incorporation, status**, Registrar, partners and designated partners, total obligation of contribution, and the latest years for which Form 8 and Form 11 have been filed.

### How do I check whether an LLP is active?

Search the LLP on the MCA website and **view its master data**. The status field shows whether it is active, under the process of striking off, struck off, converted or dissolved, and the filing dates show whether its annual returns and statements of account are up to date.

### When is the LLPIN allotted?

The LLPIN is allotted when the **Registrar approves the incorporation application in Form FiLLiP** and issues the certificate of incorporation under Section 12 of the LLP Act. A firm or company converting into an LLP receives its LLPIN when the conversion is registered.

### Is the LLPIN needed for MCA filings?

Every LLP filing with the MCA, including **Form 3 for the LLP agreement, Form 4 for partner changes**, Form 8 for the statement of account and solvency and Form 11 for the annual return, is made against the LLPIN, which links the form to the LLP's record.

### What happens to the LLPIN when an LLP is struck off?

When an LLP is struck off, the **LLPIN remains in the MCA records** with the status changed to struck off. It is not reassigned to another LLP. If the LLP is later restored by order of the Tribunal, it continues under the same LLPIN.

### What is the penalty for not showing the LLPIN?

Under Section 21(2) of the LLP Act, as substituted from 1 April 2022, an LLP that fails to show its name, registered office address, registration number and limited liability statement on invoices, correspondence and publications is liable to a **penalty of ₹10,000**. Fixing the templates removes the breach for future documents.

### Can two LLPs have the same LLPIN?

Every LLPIN is unique, so two LLPs never share one. The number is **unique and permanent** for each LLP, allotted by the MCA system, and stays with that LLP through name changes, office moves and partner changes until it converts or ceases to exist.

### Is LLPIN required on the LLP's website?

Section 21 covers invoices, official correspondence and **publications**. A website that presents the LLP to the public is commonly treated as a publication, so showing the LLP's name, LLPIN, registered office and limited liability statement in the site footer is the safe course.

### How does IncorpX assist LLPs?

IncorpX assists with **LLP incorporation, Form 3 and Form 4 filings**, annual Form 8 and Form 11 compliance, conversions and closures, and with GST and accounting for LLPs. Listed amounts are IncorpX professional charges; MCA filing fees and stamp duty, where they apply, are government fees charged separately at actuals.

## Key topics and references

**Related topics:** LLPIN, LLP Registration, LLP Master Data, MCA V3, LLP Compliance

---

## About IncorpX

IncorpX (Synerdyn Private Limited) is a business registration, compliance, and professional services platform serving businesses in every State and Union Territory of India, online.

IncorpX assists with government registrations and filings: every registration, licence and certificate is issued by the authority concerned, and IncorpX is not affiliated with any government body. Prices are IncorpX professional fees; government fees are separate, at actuals.

**Company**

- Legal entity: Synerdyn Private Limited (CIN U69100TN2025PTC177365, GSTIN 33ABPCS3807G1Z9)
- Registered office: Tiruvallur, Tamil Nadu, India
- Service area: all of India, online
- Recognition: DPIIT-recognised startup (certificate DIPP222086)

**Get in touch**

- Website: https://www.incorpx.io
- Phone: [+91 9677 936 757](tel:+919677936757)
- Email: [info@incorpx.co.in](mailto:info@incorpx.co.in)
- WhatsApp: https://wa.me/918838725330

**Follow us:** [Facebook](https://www.facebook.com/incorpx) | [Instagram](https://www.instagram.com/incorpx) | [X (Twitter)](https://x.com/incorpx) | [LinkedIn](https://www.linkedin.com/company/incorpx-ind) | [YouTube](https://www.youtube.com/@incorpxindia)

</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 7 · 11:30:46</summary>

```text
Fetched https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance from a non-preapproved source (HTTP 200 OK, text/html, 20461 characters).
<fetched-web-content>
  What Is an LLP Identification Number (LLPIN)?                                                    [Skip to content](#content)

[![Razorpay Rize](https://rize.blog.razorpay.in/wp-content/themes/razorpay-blog/variants/rize/logo.svg)](https://razorpay.com/rize) Menu

*   [Company Registration](https://razorpay.com/rize/company-registration/)
    *   [Private Limited Company](https://razorpay.com/rize/company-registration/private-limited)
    *   [Limited Liability Partnership](https://razorpay.com/rize/company-registration/llp)
    *   [One Person Company](https://razorpay.com/rize/company-registration/one-person)
*   [Programs](#)
    *   [Rize for YC](https://razorpay.com/rize/ycombinator)
    *   [Rize Pitch Perfect](https://razorpay.com/rize/pitch-perfect/)
*   [Resources](#)
    *   [Knowledge](#)
    *   [Tools](#)
    *   [Templates](#)
*   [Blogs](https://razorpay.com/rize/blogs)

[Register your business](https://easy.razorpay.com/rize/incorporation/onboarding)

[Home](https://razorpay.com/rize/blogs/) » What Is an LLP Identification Number (LLPIN)?

What Is an LLP Identification Number (LLPIN)?
=============================================

February 16, 20265 mins read

![](https://rize.blog.razorpay.in/wp-content/uploads/2026/02/69f9dac6a561eb3a4d7ec9ba_LLP20Identification20Number20LLPIN.webp)

Table of Contents
-----------------

Show or hide

1.  [What is LLPIN?](#what-is-llpin)
    1.  [LLPIN Full Form](#llpin-full-form)
    2.  [LLPIN Format and Example](#llpin-format-and-example)
2.  [Why is LLPIN important?](#why-is-llpin-important)
    1.  [Where LLPIN is Used](#where-llpin-is-used)
3.  [LLPIN vs DPIN vs PAN](#llpin-vs-dpin-vs-pan)
    1.  [LLPIN](#llpin)
    2.  [DPIN or DIN](#dpin-or-din)
    3.  [PAN](#pan)
4.  [Where to Find Your LLPIN (Step by Step)](#where-to-find-your-llpin-step-by-step)
    1.  [Check These Documents First](#check-these-documents-first)
    2.  [Find LLPIN on the MCA Portal](#find-llpin-on-the-mca-portal)
5.  [When Do You Need LLPIN (Common Use Cases)](#when-do-you-need-llpin-common-use-cases)
    1.  [Annual Compliance Filings](#annual-compliance-filings)
    2.  [Event-Based Changes](#event-based-changes)
6.  [Common LLPIN Issues and Fixes](#common-llpin-issues-and-fixes)
    1.  [Problem 1: Can’t Find LLPIN](#problem-1-cant-find-llpin)
    2.  [Problem 2: LLP Name Shows Multiple Similar Results](#problem-2-llp-name-shows-multiple-similar-results)
    3.  [Problem 3: LLPIN Mismatch in Documents](#problem-3-llpin-mismatch-in-documents)
7.  [Razorpay Rize for Company Registration](#razorpay-rize-for-company-registration) 
8.  [Conclusion](#conclusion)
9.  [Frequently Asked Questions (FAQs)](#frequently-asked-questions-faqs)

An **LLP Identification Number (LLPIN)** is the unique identification number allotted to every Limited Liability Partnership after incorporation. It acts as the official ID of the LLP in all records maintained by the [**Ministry of Corporate Affairs (MCA)**](https://www.mca.gov.in/content/mca/global/en/home.html). LLPIN is required for filings, compliance tracking, and any updates related to the LLP. Whether you are filing annual returns, changing partners, or updating the [LLP agreement](https://razorpay.com/rize/company-registration/document-required/llp-agreement), LLPIN is mandatory.

This guide explains the **meaning of LLPIN, its format, where to find it, when it’s required, common issues founders face, and quick tips to avoid filing errors**.

Key Takeaways
-------------

*   LLPIN is the unique ID of your LLP in the MCA records.
*   You need LLPIN for almost every LLP filing, update, and compliance step.
*   LLPIN is different from DPIN and PAN.
*   You can usually find LLPIN on incorporation documents and MCA portal records.
*   Keeping LLPIN handy reduces errors while filing Form 8, Form 11, Form 3, and Form 4.

**What is LLPIN?**
------------------

LLPIN is a system-generated identification number issued upon successful [incorporation of an LLP](https://razorpay.com/rize/company-registration/llp). From that point onward, the LLP is recognised by regulators, banks, and professionals primarily through this number rather than just its name.

### **LLPIN Full Form**

Limited Liability Partnership Identification Number

The **LLP Identification Number (LLPIN)** is issued by the **Ministry of Corporate Affairs (MCA)**. Once an LLP is incorporated and approved on the MCA portal, the system automatically generates and assigns an LLPIN. 

LLPIN is allotted **after the successful incorporation of the LLP**.  
As soon as the Registrar approves the incorporation documents, the LLP is issued:

*   A [**Certificate of Incorporation**](https://razorpay.com/rize/company-registration/document-required/certificate-of-incorporation), and
*   An **LLPIN**, which becomes the LLP’s permanent identification number.

### **LLPIN Format and Example**

LLPIN typically follows an **alphanumeric format**, such as: **AAB-1234  
**The format helps MCA uniquely identify each LLP, even when multiple LLPs have similar or identical names.

**Why is LLPIN important?**
---------------------------

LLPIN becomes the **core reference number** for your LLP across its entire lifecycle. All compliances, filings, and public records are mapped to this number. It helps regulators, professionals, and stakeholders accurately track the LLP’s status, filings, and history. Without the correct LLPIN, filings may fail or be linked to the wrong entity.

### **Where LLPIN is Used**

*   MCA portal search and master data
*   Annual filings and compliance forms
*   Any changes in LLP details (address, partners, agreement, name, where applicable)
*   Tracking SRN and filing status

**LLPIN vs DPIN vs PAN**
------------------------

### **LLPIN**

*   Identifies the **LLP as a legal entity**
*   Issued at the time of LLP incorporation
*   Used in all LLP-related MCA filings

### **DPIN or DIN**

*   Identifies **individual partners or designated partners**
*   Linked to people, not the LLP
*   One DPIN/DIN can be used across multiple LLPs or companies

### **PAN**

*   Issued by the Income Tax Department
*   Used for **taxation and financial purposes**
*   PAN is different from LLPIN and cannot replace it for MCA filings

**Where to Find Your LLPIN (Step by Step)**
-------------------------------------------

LLPIN is available in multiple official records and is easy to retrieve if you know where to look.

### **Check These Documents First**

*   Certificate of Incorporation
*   LLP agreement acknowledgement or SRN documents
*   MCA master data print or PDF (if previously saved)

### **Find LLPIN on the MCA Portal**

*   Search the LLP master data using the LLP name
*   Verify LLP details and note the LLPIN
*   Save a screenshot or record for internal use

Did You Know?

**A Wrong LLPIN Can Reject Your Filing**

Entering an incorrect LLPIN can cause the form to map to the wrong entity or fail validation entirely. This is especially common when LLP names are similar or recently changed. Such errors often result in form rejections during upload or resubmission requests, increasing compliance delays and costs.

**When Do You Need LLPIN (Common Use Cases)**
---------------------------------------------

### **Annual Compliance Filings**

*   **Form 11** – Annual return
*   **Form 8** – Statement of account and solvency

### **Event-Based Changes**

*   **Form 3** – LLP agreement filing or changes
*   **Form 4** – Partner or designated partner changes
*   Address change filings where applicable
*   Name change and closure filings where applicable

**Common LLPIN Issues and Fixes**
---------------------------------

### **Problem 1: Can’t Find LLPIN**

**Fix:** Search LLP master data on the MCA portal using the exact LLP name as per incorporation records.

### **Problem 2: LLP Name Shows Multiple Similar Results**

**Fix:** Match the incorporation date, registered office state, and partner details to identify the correct LLPIN.

### **Problem 3: LLPIN Mismatch in Documents**

**Fix:** Always rely on MCA master data as the source of truth and update internal records immediately.

**Razorpay Rize for Company Registration** 
-------------------------------------------

Razorpay Rize is your trusted partner in simplifying and redefining the company registration journey. You can seamlessly register your company at the lowest rates, anytime and anywhere.

What is included in our package?

1.  Company Name Registration
2.  2 [Digital Signature Certificates](https://razorpay.com/rize/blogs/digital-signature-certificate-dsc/)
3.  2 Directors’ Identification Numbers
4.  [Certificate of Incorporation](https://razorpay.com/rize/company-registration/document-required/certificate-of-incorporation)
5.  [MoA](https://razorpay.com/rize/company-registration/document-required/moa) & [AoA](https://razorpay.com/rize/company-registration/document-required/aoa) (Applicable for Private Limited Companies and OPCs)
6.  [LLP Agreement](https://razorpay.com/rize/company-registration/document-required/llp-agreement) (Applicable for LLPs)
7.  Company [PAN](https://razorpay.com/rize/company-registration/document-required/e-pan) & [TAN](https://razorpay.com/rize/company-registration/document-required/e-tan)

\*May include additional documents depending on the type.

**Conclusion**
--------------

LLPIN is the **core identifier of an LLP**, used across all MCA filings, compliances, and tracking systems. From annual returns to partner changes, every key action depends on the correct LLPIN. Keeping it accessible and verified helps avoid filing errors, rejections, and unnecessary delays. A small step- saving your LLPIN securely- can prevent major compliance headaches later.

Ready to turn your idea into a registered company? Online company registration that helps you start and scale confidently.

[  
Register Your Company Online with Razorpay Rize  
](https://razorpay.com/rize/company-registration?utm_source=blog&utm_medium=cta)

**Frequently Asked Questions (FAQs)**
-------------------------------------

### What is LLPIN and when do you get it?

**LLPIN (LLP Identification Number)** is the **unique identification number assigned to a Limited Liability Partnership** after it is successfully incorporated.  
It is issued by the **Ministry of Corporate Affairs (MCA)** and becomes the permanent ID of the LLP in all government records.

You get the LLPIN **immediately after incorporation approval**, along with the Certificate of Incorporation. There is no separate application for LLPIN, it is auto-generated by the MCA system.

### 2\. Is LLPIN the same as DPIN or DIN?

No, they are entirely different and serve different purposes:

*   **LLPIN**: Identifies the **LLP as a legal entity**
*   **DPIN / DIN**: Identifies **individual partners or designated partners**
*   **PAN**: Identifies the LLP for **tax purposes**

An LLP will have **one LLPIN**, but it can have **multiple partners**, each with their own DPIN/DIN.



### Where can I find my LLPIN online?

You can find your LLPIN online through the MCA portal by:

*   Searching **LLP Master Data using the LLP name**
*   Viewing the LLP’s public profile, where LLPIN is displayed

You can also find LLPIN on:

*   Certificate of Incorporation
*   LLP agreement acknowledgement or SRN documents
*   Saved MCA master data PDFs or screenshots



### Do I need LLPIN for LLP annual filing forms?

Yes. **LLPIN is mandatory for all LLP annual compliance filings**, including:

*   **Form 11** (Annual Return)
*   **Form 8** (Statement of Account and Solvency)

Without the correct LLPIN, these forms **cannot be filed or validated** on the MCA portal.



### What happens if I enter the wrong LLPIN in an MCA form?

Entering an incorrect LLPIN can lead to:

*   Form validation failure
*   Rejection during upload or processing
*   Filing being mapped to the wrong LLP
*   Delays, rework, and additional professional costs

This usually happens when LLP names are similar or when old records are used. Always verify LLPIN from **MCA master data** before filing.



### Can LLPIN change after LLP name change or partner change?

No. LLPIN never changes. Even if:

*   The LLP name changes
*   Partners or designated partners change
*   Registered office changes

The LLPIN remains **permanent for the lifetime of the LLP**. All changes are recorded _against the same LLPIN_ in MCA records.



[![Swagatika Mohapatra](https://rize.blog.razorpay.in/wp-content/uploads/2026/05/Swagatika-Mohapatra-300x300.webp)](https://razorpay.com/rize/blogs/authors/swagatika-mohapatra/) [Swagatika Mohapatra](https://razorpay.com/rize/blogs/authors/swagatika-mohapatra/)

Swagatika Mohapatra is a storyteller & content strategist. She currently leads content and community at Razorpay Rize, a founder-first initiative that supports early-stage & growth-stage startups in India across tech, D2C, and global export categories.

Over the last 4+ years, she’s built a stronghold in content strategy, UX writing, and startup storytelling. At Rize, she’s the mind behind everything from founder playbooks and company registration explainers to deep-dive blogs on brand-building, metrics, and product-market fit.

[Read More](https://razorpay.com/rize/blogs/authors/swagatika-mohapatra/)

*   [Share on Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Frazorpay.com%2Frize%2Fblogs%2Fwhat-is-llpin-meaning-importance%2F)
*   [Share on X](https://twitter.com/intent/tweet?url=https%3A%2F%2Frazorpay.com%2Frize%2Fblogs%2Fwhat-is-llpin-meaning-importance%2F&text=What%20Is%20an%20LLP%20Identification%20Number%20%28LLPIN%29%3F)
*   [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Frazorpay.com%2Frize%2Fblogs%2Fwhat-is-llpin-meaning-importance%2F)
*   [Share on Email](mailto:?subject=What%20Is%20an%20LLP%20Identification%20Number%20%28LLPIN%29%3F&body=https%3A%2F%2Frazorpay.com%2Frize%2Fblogs%2Fwhat-is-llpin-meaning-importance%2F)

Related Posts
-------------

[![](https://rize.blog.razorpay.in/wp-content/uploads/2026/03/68f9d7944408d744a37f6fa9_Company20Management20Structure-768x402.webp)](https://razorpay.com/rize/blogs/company-management-structure-roles-responsibilities/)

### [Company Management Structure: Roles and Responsibilities Explained](https://razorpay.com/rize/blogs/company-management-structure-roles-responsibilities/)

March 31, 2026

[![](https://rize.blog.razorpay.in/wp-content/uploads/2026/03/6960b4ea887608e25bb2a761_Defunct20Company-768x402.webp)](https://razorpay.com/rize/blogs/defunct-company-explained/)

### [Defunct Company: Definition, Causes, and Example](https://razorpay.com/rize/blogs/defunct-company-explained/)

March 31, 2026

[![](https://rize.blog.razorpay.in/wp-content/uploads/2026/03/68f9ad7ca8c72b845de15613_Secretarial20Audit-768x402.webp)](https://razorpay.com/rize/blogs/secretarial-audit-applicability/)

### [Secretarial Audit: Applicability, Scope, and Process](https://razorpay.com/rize/blogs/secretarial-audit-applicability/)

March 31, 2026

Hassle free _company registration_ through Razorpay Rize
--------------------------------------------------------

in just ₹1,499 \+ Govt. Fee

Make your business ready to scale. Become an incorporated company through Razorpay Rize.

[Register your business](https://easy.razorpay.com/rize/incorporation/onboarding)

Made with ❤ for _founders_

[View our wall of love](/rize/company-registration/review)

> Hey, Guys!  
> We just got incorporated yesterday.  
> Thanks to Rize team for all the Support.  
> It was a wonderful experience.  
> CHEERS 🥂  
> #entrepreneur #tbsmagazine #rize #razorpay #feedback

Nayan Mishra Zillout [https://zillout.com/](https://zillout.com/)

> We would recommend [Razorpay](https://www.linkedin.com/company/razorpay/) Rize incorporation services to any founder without a second doubt. The process was beyond efficient and show's razorpay founder's commitment and vision to truly help entrepreneur's and early stage startups to get them incorporated with ease. If you wanna get incorporated, pick them. Thanks for the help [Razorpay.](https://www.linkedin.com/company/razorpay/)  
>   
> #entrepreneur #tbsmagazine #rize #razorpay #feedback

TBS Magazine

> Exciting news! Incorporation of our company, FoxSell, with Razorpay Rize was extremely smooth and straightforward. We highly recommend them. Thank you Razorpay Rize for making it easy to set up our business in India.  
> [@foxsellapp](https://twitter.com/foxsellapp)  
> #razorpayrize #rizeincorporation

Prakhar Shrivastava FoxSell [foxsell.app](https://t.co/CqsxPC0ieT)

> Smooth onboarding, seamless incorporation and a wonderful community. Thanks to the #razorpayrize team! #rizeincorporation

Basanth Verma Shop EG [shopeg.in](https://shopeg.in/)

![Razorpay Rize](https://rize.blog.razorpay.in/wp-content/themes/razorpay-blog/variants/rize/logo.svg)

Razorpay Rize, launched in 2021, is a startup program designed to empower founders on their startup journey with vibrant communities, dedicated programs, and incorporation services.

Disclaimer: Rize Company Registration is offered through dedicated partners, ensuring all legal aspects are meticulously handled.

Company Registration
--------------------

*   [Online Company Registration](https://razorpay.com/rize/company-registration)
*   [Private Limited Registration](https://razorpay.com/rize/company-registration/private-limited)
*   [Limited Liability Partnership Registration](https://razorpay.com/rize/company-registration/llp)
*   [One Person Company Registration](https://razorpay.com/rize/company-registration/one-person)

Rize Communities
----------------

*   [Rize Tech+](https://rize-dashboard.razorpay.com/register)
*   [Rize D2C+](https://rize-dashboard.razorpay.com/register)
*   [Rize Xport+](https://rize-dashboard.razorpay.com/register)

Testimonials
------------

*   [Community](https://razorpay.com/rize/shoutout-shuttle)
*   [Company Registration Reviews](https://razorpay.com/rize/reviews/)

Programs
--------

*   [Rize for YC](https://razorpay.com/rize/ycombinator)
*   [Rize Pitch Perfect](https://razorpay.com/rize/pitch-perfect/)

City-wise Company Registration
------------------------------

*   [Company Registration in Delhi NCR](https://razorpay.com/rize/company-registration-in-delhi)
*   [Company Registration in Bengaluru](https://razorpay.com/rize/company-registration-in-bangalore)
*   [Company Registration in Mumbai](https://razorpay.com/rize/company-registration-in-mumbai)
*   [Company Registration in Hyderabad](https://razorpay.com/rize/company-registration-in-hyderabad)
*   [Company Registration in Pune](https://razorpay.com/rize/company-registration-in-pune)
*   [Company Registration in Chennai](https://razorpay.com/rize/company-registration-in-chennai)
*   [Company Registration in Kolkata](https://razorpay.com/rize/company-registration-in-kolkata)
*   [Company Registration in Kanpur](https://razorpay.com/rize/company-registration-in-kanpur)

Knowledge
---------

*   [Blogs](https://razorpay.com/rize/blogs)
*   [The Vault](https://rizevault.razorpay.com/)

Resources & Tools
-----------------

*   [Find your Company Type](https://razorpay.com/rize/company-registration/which-company-type-to-register)
*   [Company Name Search](https://razorpay.com/rize/trademark-company-name-search)
*   [Startup Templates](https://razorpay.com/rize/templates)
*   [Document Guide for Company Registration](https://razorpay.com/rize/company-registration/documents-required)

Other Company Types
-------------------

*   [Public Limited Company](https://razorpay.com/rize/company-registration/public-limited)
*   [Partnership Firm](https://razorpay.com/rize/company-registration/partnership-firm)
*   [Sole Proprietorship Firm](https://razorpay.com/rize/company-registration/sole-proprietorship)
*   [Section 8 Company](https://razorpay.com/rize/company-registration/section-8)
*   [Startup Registration](https://razorpay.com/rize/company-registration/startup)

Find us online
--------------

*   [Linkedin](https://www.linkedin.com/showcase/razorpayrize/)
*   [Instagram](https://www.instagram.com/razorpayrize/)
*   [Youtube](https://www.youtube.com/channel/UCisFzOV74xRXBvpjwQOgD6Q)

Regd. office address
--------------------

RZPX Private Limited, 1st Floor, SJR Cyber, 22 Laskar Hosur Road, Adugodi, Bengaluru, 560030, Karnataka, India  
CIN: U72200KA2013PTC097389

© Razorpay 2026 All Rights Reserved
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 4 · 11:30:51</summary>

```text
Fetched https://enterslice.com/learning/corporate-identification-number-cin/ from a non-preapproved source (HTTP 200 OK, text/html, 92047 characters, truncated to the first 39923, then a model-extracted summary of the rest).
<fetched-web-content>
                   What is Corporate Identification Number (CIN) of a Company? - Enterslice                                             

[![Enterslice](https://enterslice.com/admin/style/images/logo_logo.png)](https://enterslice.com)

*   [![mobile no](https://enterslice.com/img/call-icon.png)9870310368](tel:9870310368 )
*   [![whatsapp no](https://enterslice.com/img/whatsapp-icon.png)8860712800](https://web.whatsapp.com/send?phone=918860712800&text=Hi, I am Looking For Private Limited Company.)
*   [](https://www.facebook.com/enterslice)
*   [](https://twitter.com/enterslice)
*   [](https://www.linkedin.com/company/enterslice)
*   [](https://youtube.com/c/enterslice)

 [![Enterslice](https://enterslice.com/admin/style/images/logo_logo.png)](https://enterslice.com)[![mobile no.](https://enterslice.com/img/call-icon.png)](tel:9870310368 ) [![whatsapp no](https://enterslice.com/img/whatsapp-icon.png)](whatsapp://send?phone=918860712800&text=Hi, I am Looking For Private Limited Company.) [Login](https://enterslice.com/login)

*   [Company](javascript:void\(0\))
    *   [About Us](https://enterslice.com/about-us)
    *   [Partner With Us](https://enterslice.com/partner-with-us)
    *   [Career](https://enterslice.com/career)
    *   [Learning](https://enterslice.com/learning/)
    *   [Our Team](https://enterslice.com/our-team)
    *   [Contact Us](https://enterslice.com/contact-us)
*   Advisory
    
    *   Direct Tax
    *   Consulting
    *   ESG Advisory
    *   Indirect Tax
    *   Growth Advisory
    *   Internal Audit
    *   BFSI Audit
    *   Industry Audit
    *   Valuation
    
    Direct Tax
    
    *   [Tax Due Diligence and Health Checks](https://enterslice.com/tax-due-diligence-health-checks)
    *   [Transfer Pricing and International Taxation](https://enterslice.com/transfer-pricing-and-international-taxation)
    *   [Transfer Pricing Dispute Resolution](https://enterslice.com/transfer-pricing-dispute-resolution)
    *   [Advance Pricing Agreement (APA) Services](https://enterslice.com/advance-pricing-agreement-apa)
    *   [Tax filing services for E-commerce](https://enterslice.com/tax-filing-services-for-ecommerce)
    *   [Transfer Pricing Audit and Risk Management.](https://enterslice.com/transfer-pricing-audit-and-risk-management)
    *   [Cost Contribution Arrangements Service](https://enterslice.com/cost-contribution-arrangements-service)
    *   [Intra Group Services Analysis](https://enterslice.com/intra-group-services-analysis)
    *   [Goods and Services Tax Compliance (GST)](https://enterslice.com/goods-services-tax-gst-compliance)
    *   [Appellate Tribunal for Benami Transactions](https://enterslice.com/appellate-tribunal-benami-transactions)
    *   [Transfer Pricing Policy Development](https://enterslice.com/transfer-pricing-policy-development)
    *   [Intangible Property Valuations](https://enterslice.com/intangible-property-valuations)
    
    *   [Tax Refund and Rebate Services](https://enterslice.com/tax-refund-rebate-services)
    *   [Withholding Tax Compliance](https://enterslice.com/withholding-tax-compliance)
    *   [Employment Tax and Payroll Services](https://enterslice.com/employment-tax-and-payroll-services)
    *   [Taxation for NRIs](https://enterslice.com/taxation-for-nris)
    *   [Tax Litigation](https://enterslice.com/tax-litigation)
    *   [Tax Preparation Services](https://enterslice.com/tax-preparation-services)
    *   [Tax Optimization](https://enterslice.com/tax-optimization)
    *   [Corporate Tax (R&D Tax)](https://enterslice.com/corporate-tax)
    *   [Corporate Tax and Regulatory Compliance](https://enterslice.com/corporate-tax-and-regulatory-compliance)
    *   [Corporate Tax Advisory Services](https://enterslice.com/corporate-tax-advisory-services)
    *   [Transfer Pricing in India](https://enterslice.com/transfer-pricing-in-india)
    *   [TP Planning](https://enterslice.com/tp-planning-transfer-pricing-compliances)
    
    Consulting
    
    *   [Income Tax Consultants Service](https://enterslice.com/income-tax-consultants-service)
    *   [ESOP Valuation Service & Sweat Equity Experts](https://enterslice.com/esops-and-sweat-equity-valuation-services)
    *   [Business Process Optimization](https://enterslice.com/business-process-optimization)
    *   [Sustainability and CSR Services](https://enterslice.com/sustainability-and-csr)
    *   [E-commerce Business Plan](https://enterslice.com/ecommerce-business-plan)
    *   [E-Commerce Accounting services](https://enterslice.com/e-commerce-accounting-services)
    *   [White-Collar Crime Lawyers](https://enterslice.com/white-collar-crime-lawyers)
    *   [Payroll Reconciliation services](https://enterslice.com/payroll-reconciliation-services)
    *   [Growth Advisory Services](https://enterslice.com/growth-advisory-services)
    *   [Valuation & Financial Advisory Services](https://enterslice.com/valuation-financial-advisory-services)
    *   [Fixed Asset Tagging and Verification Services](https://enterslice.com/fixed-asset-tagging-verification-services)
    *   [Business Intelligence Services](https://enterslice.com/business-intelligence-services)
    
    *   [Importer of Record Services](https://enterslice.com/importer-of-record-services)
    *   [Manufacturing Process Consulting](https://enterslice.com/manufacturing-consulting)
    *   [BFSI Consulting](https://enterslice.com/bfsi-consulting)
    *   [Employee Benefit Plans](https://enterslice.com/employee-benefit-plans)
    *   [System and Organizational control reporting](https://enterslice.com/system-and-organizational-control-reporting)
    *   [Accounting Advisory and Financial Reporting](https://enterslice.com/accounting-advisory-and-financial-reporting)
    *   [Dispute Advisory](https://enterslice.com/dispute-advisory)
    *   [Global Expansion Advisory](https://enterslice.com/global-expansion-advisory)
    *   [Investment Banking Advisory](https://enterslice.com/investment-banking-advisory)
    *   [IPO Readiness Advisory](https://enterslice.com/ipo-readiness-advisory)
    
    ESG Advisory
    
    *   [REACH Compliance](https://enterslice.com/reach-compliance)
    *   [Sustainability and ESG Solutions](https://enterslice.com/sustainability-and-esg-solutions)
    *   [ESG Assurance in Audit](https://enterslice.com/esg-assurance-in-audit)
    *   [ESG Reporting](https://enterslice.com/esg-reporting)
    *   [Sustainable Supply Chain Management](https://enterslice.com/sustainable-supply-chain-management)
    *   [Sustainable Finance](https://enterslice.com/sustainable-finance)
    *   [ESG Due Diligence](https://enterslice.com/esg-due-diligence)
    *   [BRSR Reporting](https://enterslice.com/brsr-reporting)
    *   [Sustainability And Environmental Auditing](https://enterslice.com/sustainability-and-environmental-auditing)
    
    Indirect Tax
    
    *   [GST Appeal Services](https://enterslice.com/gst-appeal-services)
    *   [GST Advisory Service](https://enterslice.com/goods-service-tax-advisory-services)
    *   [GST Notice Reply](https://enterslice.com/gst-notice-reply)
    *   [GST Refund Process](https://enterslice.com/gst-refund-process)
    *   [GST Audit and Assessment](https://enterslice.com/gst-audit)
    *   [Custom Duty Services](https://enterslice.com/custom-duty-services)
    *   [Dispute Resolution Panel and PTA](https://enterslice.com/dispute-resolution-panel)
    *   [Custom Duty Valuation](https://enterslice.com/custom-duty-valuation)
    *   [Excise tax compliance](https://enterslice.com/excise-tax-compliance)
    *   [Property Tax Assessment and Valuation](https://enterslice.com/property-tax-assessment-and-valuation)
    *   [Excise Tax Warehouse Compliance Evaluation](https://enterslice.com/excise-tax-warehouse-compliance-evaluation)
    *   [Luxury Tax & Compliance](https://enterslice.com/luxury-tax)
    
    *   [Excise Tax](https://enterslice.com/excise-tax)
    *   [Professional Tax](https://enterslice.com/professional-tax)
    *   [Anti-Dumping Duty Analysis](https://enterslice.com/anti-dumping-duty)
    
    Growth Advisory
    
    *   [Future Growth Analysis](https://enterslice.com/future-growth-analysis)
    *   [Strategic Growth Pipeline Services](https://enterslice.com/growth-pipeline-services)
    *   [Business Process Reengineering](https://enterslice.com/business-process-reengineering)
    *   [Debt and Equity Financing Solutions](https://enterslice.com/debt-equity-financing-solutions)
    *   [SOP Implementation Services](https://enterslice.com/sop-implementation-services)
    *   [Scrap Validation Services](https://enterslice.com/scrap-validation-services)
    *   [Transaction Testing Services](https://enterslice.com/transaction-testing-services)
    *   [Finance Transformation Services](https://enterslice.com/finance-transformation-services)
    *   [IT Staff Augmentation](https://enterslice.com/it-staff-augmentation)
    *   [Corporate Intelligence](https://enterslice.com/corporate-intelligence)
    *   [Forensic & Dispute Resolution Services](https://enterslice.com/forensic-dispute-resolution-services)
    *   [Anti-bribery and Corruption Service](https://enterslice.com/anti-bribery-corruption-services)
    
    *   [Internal Control Over Financial Reporting Services](https://enterslice.com/internal-control-over-financial-reporting-services)
    *   [Power BI Services](https://enterslice.com/power-bi-services)
    
    Internal Audit
    
    *   [Legal Due Diligence Audit](https://enterslice.com/legal-due-diligence-audit)
    *   [Internal Control Audit](https://enterslice.com/internal-control-audit)
    *   [Internal Audit](https://enterslice.com/internal-audit)
    *   [Human Resource Audit](https://enterslice.com/human-resource-audit)
    *   [Management Audit](https://enterslice.com/management-audit)
    *   [Virtual Audit](https://enterslice.com/virtual-audit)
    
    BFSI Audit
    
    *   [NBFC Compliance Audit](https://enterslice.com/nbfc-compliance-audit)
    *   [NBFC Audit](https://enterslice.com/nbfc-audit)
    *   [Insurance Audit](https://enterslice.com/insurance-audit)
    
    Industry Audit
    
    *   [Business Audit Service](https://enterslice.com/business-audit-service)
    *   [Gaming Industry Audit Services](https://enterslice.com/gaming-industry-audit-services)
    *   [Special Purpose Audit Services](https://enterslice.com/special-purpose-audit-services)
    *   [E-Commerce Audit](https://enterslice.com/e-commerce-audit)
    *   [Audit for Charitable Trust](https://enterslice.com/charitable-trust-audit)
    *   [Information Systems Audit Services](https://enterslice.com/information-systems-audit-services)
    *   [Dealership Audit](https://enterslice.com/dealership-audit)
    *   [Income Tax Audit](https://enterslice.com/tax-audit)
    *   [Secretarial Audit in India](https://enterslice.com/secretarial-audit-in-india)
    *   [Public Limited Audit](https://enterslice.com/public-limited-audit)
    *   [Private Limited Audit](https://enterslice.com/private-limited-audit)
    *   [Financial Statement Audit](https://enterslice.com/financial-statement-audit)
    
    *   [NGO Audit](https://enterslice.com/ngo-audit)
    *   [Advertising Audit](https://enterslice.com/advertising-audit)
    *   [Media Audit](https://enterslice.com/media-audit)
    *   [Cinema Audit](https://enterslice.com/cinema-audit)
    
    Valuation
    
    *   [Plant and Machinery Valuation Services](https://enterslice.com/plant-and-machinery-valuation)
    *   [Valuation Services](https://enterslice.com/valuation-services)
    *   [Business Valuation Services](https://enterslice.com/business-valuation-services)
    *   [Valuation Services as Per Income Tax Act](https://enterslice.com/valuation-services-income-tax-act)
    *   [Valuation Of Shares Under Income Tax Act](https://enterslice.com/valuation-of-shares-under-income-tax-act)
    *   [Property Valuation Service](https://enterslice.com/property-valuation-service)
    *   [Valuation under the SARFAESI Act, 2002](https://enterslice.com/valuation-under-the-sarfaesi-act)
    *   [Valuation under Companies Act](https://enterslice.com/valuation-under-companies-act)
    *   [Brand Valuation Service](https://enterslice.com/brand-valuation-service)
    *   [Fairness Opinion Consultants](https://enterslice.com/fairness-opinion-consultants)
    *   [Valuations under SEBI Regulations](https://enterslice.com/valuations-under-sebi-regulations)
    *   [Valuation Under RBI Act](https://enterslice.com/valuation-under-rbi-act)
    
*   Regulatory
    
    *   RBI Services
    *   SEBI Services
    *   IRDA Registration
    *   AML Advisory
    *   IBC Services
    *   Recovery of Shares
    *   NBFC Compliance
    *   IRDA Compliance
    
    RBI Services
    
    *   [Payment Gateway Compliances](https://enterslice.com/payment-gateway-compliances)
    *   [NBFC Registration](https://enterslice.com/nbfc-registration)
    *   [NBFC Account Aggregator (AA) License](https://enterslice.com/nbfc-account-aggregator-license)
    *   [Peer to Peer Lending License](https://enterslice.com/peer-to-peer-lending-license)
    *   [Full Fledged Money Changers](https://enterslice.com/full-fledged-money-changers)
    *   [Prepaid Wallet License](https://enterslice.com/prepaid-wallet-license)
    *   [NBFC for Sale](https://enterslice.com/nbfc-for-sale)
    *   [NBFC Takeover](https://enterslice.com/takeover-of-nbfc)
    *   [FEMA Registration Services](https://enterslice.com/fema-registration)
    *   [NBFC Loan Portfolio Audit](https://enterslice.com/nbfc-loan-portfolio-audit)
    *   [Mortgage Guarantee Company](https://enterslice.com/mortgage-guarantee-company)
    *   [Capital Adequacy Planning for NBFCs](https://enterslice.com/nbfc-capital-adequacy-planning)
    
    *   [Asset Liability Management for NBFCs](https://enterslice.com/nbfc-asset-liability-management)
    *   [Cyber Security Audit for NBFCs](https://enterslice.com/nbfc-cyber-security-audit)
    *   [Payment Aggregator License](https://enterslice.com/payment-aggregator-license)
    *   [Lend Tech](https://enterslice.com/lendtech-services)
    *   [Payment Bank License](https://enterslice.com/payment-bank-license)
    *   [TPAP License](https://enterslice.com/tpap-license)
    *   [Microfinance Company Registration](https://enterslice.com/microfinance-company-registration)
    *   [NBFC financial modeling](https://enterslice.com/nbfc-financial-modeling)
    *   [Small Finance Bank License](https://enterslice.com/small-finance-bank-license)
    *   [Alternative Asset Portfolio Valuation](https://enterslice.com/alternative-asset-portfolio-valuation)
    *   [Core Investment Company](https://enterslice.com/core-investment-company)
    *   [NBFC Business Plan](https://enterslice.com/nbfc-business-plan)
    
    SEBI Services
    
    *   [REIT Sponsor Structuring](https://enterslice.com/reit-sponsor-structuring)
    *   [SEBI Investigation Assistance](https://enterslice.com/sebi-investigation-assistance)
    *   [Merchant Bankers License in India](https://enterslice.com/merchant-bankers-license-in-india)
    *   [Alternative Investment Fund Registration](https://enterslice.com/alternative-investment-fund-registration)
    *   [Portfolio Manager Registration With SEBI](https://enterslice.com/portfolio-manager-registration)
    *   [Stock Broker License](https://enterslice.com/stock-broker-license)
    *   [Reverse Merger in India](https://enterslice.com/reverse-merger-in-india)
    *   [AMFI Registration](https://enterslice.com/amfi-registration)
    *   [Asset Management Company Registration](https://enterslice.com/asset-management-company-registration)
    *   [Investment Advisors registration with SEBI](https://enterslice.com/investment-advisors-registration-with-sebi)
    *   [Depository Participant SEBI Registration](https://enterslice.com/depository-participant-sebi-registration)
    *   [Social Stock Exchange License](https://enterslice.com/social-stock-exchange-license)
    
    *   [Credit Rating Agency SEBI Registration](https://enterslice.com/credit-rating-agency-sebi-registration-in-india)
    *   [Foreign Portfolio Investor Registration](https://enterslice.com/foreign-portfolio-investment-sebi)
    *   [SEBI Research Analyst](https://enterslice.com/sebi-research-analyst)
    *   [Alternative Asset Services](https://enterslice.com/alternative-asset-services)
    *   [Compliance Test Report for AIF](https://enterslice.com/compliance-test-report-for-aif)
    *   [Reit Registration](https://enterslice.com/reit-registration)
    *   [Registration of Mutual Fund with SEBI](https://enterslice.com/registration-of-mutual-fund-with-sebi-india)
    *   [Collective Investment Schemes](https://enterslice.com/collective-investment-schemes-in-india)
    *   [Registrar and Share Transfer Agent Registration](https://enterslice.com/registrar-and-share-transfer-agent-registration)
    *   [Registration of Underwriters with SEBI](https://enterslice.com/registration-of-underwriters-with-sebi-in-india)
    
    IRDA Registration
    
    *   [Insurance Broker License](https://enterslice.com/insurance-broker-license)
    *   [Insurance Web Aggregator License](https://enterslice.com/insurance-web-aggregator-license)
    *   [IRDA Insurance License](https://enterslice.com/irda-insurance-license)
    *   [Corporate Agency License](https://enterslice.com/corporate-agency-licence)
    *   [Insurance Marketing Firm Licence](https://enterslice.com/insurance-marketing-firm-licence)
    *   [IRDAI Regulatory Sandbox](https://enterslice.com/irdai-regulatory-sandbox)
    *   [Insurance Repository Registration](https://enterslice.com/insurance-repository-registration)
    *   [Third Party Administrator Licence](https://enterslice.com/third-party-administrator-licence)
    *   [ISNP Certification](https://enterslice.com/isnp-certification)
    *   [Internal Control and Organisation SOPs](https://enterslice.com/internal-control-and-organisation-sops)
    *   [Insurance Web Aggregator Legal Support](https://enterslice.com/insurance-web-aggregator-legal-support)
    
    AML Advisory
    
    *   [AML Program Implementation and Remediation](https://enterslice.com/aml-program-implementation-remediation)
    *   [AML Compliance Testing and Monitoring](https://enterslice.com/aml-compliance-testing-monitoring)
    *   [AML Compliance for Cross-Border Transactions](https://enterslice.com/aml-compliance-cross-border-transactions)
    *   [FDI Under Automatic Route](https://enterslice.com/fdi-automatic-route)
    *   [Inbound Investment under FEMA](https://enterslice.com/inbound-investment-under-fema)
    *   [Outbound Investment under FEMA](https://enterslice.com/outbound-investment-under-fema)
    *   [Establishment of Foreign Office in India](https://enterslice.com/establishment-of-foreign-office-in-india)
    *   [Appellate Tribunal For Foreign Exchange](https://enterslice.com/appellate-tribunal-for-foreign-exchange)
    *   [Foreign Direct Investment under the Approval Route](https://enterslice.com/foreign-direct-investment-approval-route)
    *   [FEMA Compliance for Insurance Companies](https://enterslice.com/fema-compliance-for-insurance-companies)
    *   [ECB Compliance Advisory](https://enterslice.com/ecb-compliance-advisory-services)
    *   [PMLA Appellate Tribunal](https://enterslice.com/pmla-appellate-tribunal)
    
    *   [NBFC AML Consulting](https://enterslice.com/nbfc-aml-consulting)
    *   [AML Investigations and Forensic Analysis](https://enterslice.com/aml-investigations-forensic-analysis)
    *   [AML Compliance Due Diligence for Mergers and Acquisitions](https://enterslice.com/aml-compliance-due-diligence-mergers-acquisitions)
    *   [Transaction Monitoring and Suspicious Activity Reporting (SAR)](https://enterslice.com/transaction-monitoring-suspicious-activity-reporting)
    *   [AML Regulatory Reporting Service](https://enterslice.com/aml-regulatory-reporting-service)
    *   [AML Training and Awareness Programs](https://enterslice.com/aml-training-awareness-programs)
    *   [Enhanced Due Diligence (EDD) for High-Risk Clients](https://enterslice.com/enhanced-due-diligence-for-high-risk-clients)
    *   [Customer Due Diligence (CDD) and (KYC) Services](https://enterslice.com/customer-due-diligence-kyc-service)
    *   [AML Policy and Procedure Development](https://enterslice.com/aml-policy-procedure-development)
    *   [AML Risk Assessment and Compliance Review](https://enterslice.com/aml-risk-assessment-and-compliance-review)
    *   [AML Internal Controls Assessment Service](https://enterslice.com/aml-internal-controls-assessment)
    *   [AML Consulting and Advisory Services](https://enterslice.com/aml-consulting-advisory-services)
    
    IBC Services
    
    *   [Pre-Packaged Insolvency Solution](https://enterslice.com/pre-packaged-insolvency)
    *   [Business Liquidation Support](https://enterslice.com/liquidation-support)
    *   [Restructuring and Turnaround Advisory](https://enterslice.com/restructuring-turnaround-advisory)
    *   [Due - Diligence at the time of Insolvency](https://enterslice.com/due-diligence-insolvency)
    *   [Stress Testing and Risk Management](https://enterslice.com/stress-testing-risk-management-services)
    *   [Creditor Representation in IBC Court](https://enterslice.com/ibc-creditor-representation)
    *   [Operational Creditor Support](https://enterslice.com/operational-creditor-support)
    *   [Alternative Asset Consulting](https://enterslice.com/alternative-asset-consulting)
    *   [IBC valuation services](https://enterslice.com/ibc-valuation-services)
    *   [NCLT and NCLAT Representation Services](https://enterslice.com/nclt-nclat-representation)
    *   [Cross-Border Insolvency Services](https://enterslice.com/cross-border-insolvency-services)
    *   [Forensic Audit and Investigation](https://enterslice.com/forensic-audit-investigation-services)
    
    *   [Corporate Insolvency](https://enterslice.com/corporate-insolvency-services)
    
    Recovery of Shares
    
    *   [Dematerialisation of Shares & Debentures](https://enterslice.com/dematerialisation-shares-debentures)
    *   [Recovery of Dividend from IEPF](https://enterslice.com/recovery-of-dividend-from-iepf)
    *   [Recover Titan Company Share](https://enterslice.com/recover-titan-company-share)
    *   [Duplicate Share Certificate](https://enterslice.com/duplicate-share-certificate)
    *   [Transmission of Shares](https://enterslice.com/transmission-of-shares)
    
    NBFC Compliance
    
    *   [Foreign Investment and FDI Compliance Services](https://enterslice.com/foreign-investment-fdi-compliance-services)
    *   [NBFC Annual Compliance](https://enterslice.com/nbfc-annual-compliance)
    *   [Funding in NBFC](https://enterslice.com/funding-in-nbfc)
    *   [Appeal Against NBFC Registration Cancellation](https://enterslice.com/appeal-against-nbfc-registration-cancellation)
    *   [Financial Intelligence Unit Registration](https://enterslice.com/financial-intelligence-unit-india)
    *   [Central KYC Registry in India](https://enterslice.com/central-kyc-registry-in-india)
    *   [Money Changer Compliance](https://enterslice.com/money-changer-compliance)
    *   [NBFC Account Aggregator Compliances](https://enterslice.com/nbfc-account-aggregator-compliances)
    
    IRDA Compliance
    
    *   [MCA Compliance for Insurance Company](https://enterslice.com/mca-compliance-for-insurance-company)
    *   [IRDA Compliance for Insurance Company](https://enterslice.com/irda-compliance-for-insurance-company)
    *   [Insurance Broker Compliances](https://enterslice.com/insurance-broker-compliances)
    *   [Insurance Web Aggregator Compliances](https://enterslice.com/insurance-web-aggregator-compliances)
    *   [NCLT Appellate Tribunal Services](https://enterslice.com/nclt-appellate-tribunal-services)
    
*   Consulting
    
    *   Finance & Accounts
    *   Payroll Compliance Services
    *   HR Outsourcing
    *   LPO
    *   Fractional CFO
    *   General Legal
    *   Corporate Law
    *   Debt Recovery
    
    Finance & Accounts
    
    *   [Account Reconciliation Services](https://enterslice.com/account-reconciliation-services)
    *   [Accounting & Bookkeeping Software Solutions](https://enterslice.com/accounting-bookkeeping-software-solutions)
    *   [Financial Process Outsourcing](https://enterslice.com/financial-process-outsourcing)
    *   [Finance And Accounting Outsourcing](https://enterslice.com/finance-and-accounting-outsourcing)
    *   [Financial Reporting](https://enterslice.com/financial-reporting-services)
    *   [IFRS Reporting](https://enterslice.com/ifrs-reporting)
    *   [Estate Planning](https://enterslice.com/estate-planning)
    *   [Wealth Management](https://enterslice.com/wealth-management)
    *   [Revenue Recognition](https://enterslice.com/revenue-recognition)
    *   [Accounting Bookkeeping](https://enterslice.com/accounting-bookkeeping-services)
    
    Payroll Compliance Services
    
    *   [Customer Experience and Satisfaction](https://enterslice.com/customer-experience-satisfaction)
    *   [Crisis Management and Business Continuity Planning](https://enterslice.com/crisis-management-business-continuity-planning)
    
    HR Outsourcing
    
    *   [Organisational Development and Change Management](https://enterslice.com/organisational-development-and-change-management)
    *   [Sales and Marketing Strategy](https://enterslice.com/sales-marketing-strategy)
    *   [Supply Chain and Logistics Optimisation](https://enterslice.com/supply-chain-logistics-optimisation)
    *   [Performance Management and Key Performance Indicators](https://enterslice.com/performance-management-and-kpis)
    *   [Human Resource Outsourcing](https://enterslice.com/human-resource-outsourcing)
    *   [Licensing and Franchise Agreements](https://enterslice.com/licensing-and-franchise-agreements)
    *   [NCLT Appellate Tribunal](https://enterslice.com/nclt-appellate-tribunal)
    *   [PMLA Lawyers](https://enterslice.com/pmla-lawyers)
    *   [Financial Crime Lawyer Services](https://enterslice.com/financial-crime-lawyer-services)
    *   [Leadership Management](https://enterslice.com/leadership-management-and-organizational-development)
    *   [Arbitration & ADR Services](https://enterslice.com/arbitration-adr-services)
    *   [Banking and Finance Law](https://enterslice.com/banking-and-finance-law)
    
    *   [Commercial Litigation](https://enterslice.com/commercial-litigation)
    *   [International Trade Compliance](https://enterslice.com/international-trade-compliance)
    
    LPO
    
    *   [Legal Due Diligence](https://enterslice.com/legal-due-diligence)
    *   [Regulatory Compliance And Advisory](https://enterslice.com/regulatory-compliance-and-advisory-service)
    *   [On-demand Legal Services](https://enterslice.com/on-demand-legal-service)
    *   [Legal Process Outsourcing](https://enterslice.com/legal-process-outsourcing)
    
    Fractional CFO
    
    *   [Lease Accounting](https://enterslice.com/lease-accounting)
    *   [CFO For Startups](https://enterslice.com/cfo-for-startups)
    *   [Interim CFO](https://enterslice.com/interim-cfo-service)
    *   [Fractional CFO](https://enterslice.com/fractional-cfo-services)
    *   [Supplier Due Diligence Services](https://enterslice.com/supplier-due-diligence-services)
    *   [Cost Reduction and Efficiency Improvement](https://enterslice.com/cost-reduction-and-efficiency-improvement)
    *   [International Expansion and Market Entry](https://enterslice.com/international-expansion-and-market-entry)
    *   [CFO Support Services](https://enterslice.com/cfo-support-services)
    *   [Virtual CFO Services](https://enterslice.com/virtual-cfo)
    *   [Strategic Planning Services](https://enterslice.com/strategic-planning-services)
    *   [Risk Management Services](https://enterslice.com/enterprise-and-strategic-risk-management)
    *   [Hire Virtual CFO](https://enterslice.com/hire-virtual-cfo)
    
    *   [Remote CFO Services](https://enterslice.com/remote-cfo-services)
    *   [Cash Flow Management](https://enterslice.com/cash-flow-management)
    *   [Compensation and Benefits](https://enterslice.com/compensation-and-benefits)
    
    General Legal
    
    *   [Contract Drafting and Review](https://enterslice.com/contract-drafting-services)
    *   [Labor and employment law](https://enterslice.com/labor-employment-law-service)
    *   [Intellectual Property Rights Service](https://enterslice.com/intellectual-property-rights-service)
    *   [Technology and E-commerce Law](https://enterslice.com/technology-and-e-commerce-law)
    *   [Civil Recovery Suit](https://enterslice.com/civil-recovery-suit)
    *   [IP Due Diligence Services](https://enterslice.com/intellectual-property-due-diligence)
    
    Corporate Law
    
    *   [Competition Law and Antitrust Advisory](https://enterslice.com/competition-law-and-antitrust-advisory)
    *   [Corporate Law & Governance](https://enterslice.com/corporate-law-governance)
    *   [White Collar Crime and Investigation](https://enterslice.com/white-collar-crime-and-investigation)
    *   [Appellate Tribunal For Forfeited Property](https://enterslice.com/appellate-tribunal-for-forfeited-property)
    *   [Enforcement Of Pledge](https://enterslice.com/enforcement-of-pledge)
    *   [Environmental and Energy Law](https://enterslice.com/environmental-and-energy-law)
    
    Debt Recovery
    
    *   [B2B Debt Collection](https://enterslice.com/b2b-debt-collection-services)
    *   [Mediation & ADR: Debt Collection](https://enterslice.com/mediation-adr-debt-collection)
    *   [Debt Recovery Tribunal](https://enterslice.com/debt-recovery-tribunal)
    *   [Debt Settlement Services](https://enterslice.com/debt-settlement-services)
    *   [Debt Recovery through Insolvency and Bankruptcy](https://enterslice.com/debt-recovery-insolvency-bankruptcy)
    *   [Debt Recovery and Collection Services](https://enterslice.com/debt-recovery-collection-services)
    *   [Legal Consultation for Debt Collection Agency and Creditors](https://enterslice.com/debt-collection-creditors-consultation)
    *   [Debt Restructuring and Negotiation](https://enterslice.com/debt-negotiation-restructuring-service)
    *   [Debt Restructuring and Settlement Agreement](https://enterslice.com/debt-restructuring-settlement-agreement)
    *   [Recovery of Bad Loans and Non-Performing Assets](https://enterslice.com/recovery-bad-loans-npas)
    *   [Compliance with debt recovery laws and Regulations](https://enterslice.com/compliance-debt-recovery-laws-regulations)
    *   [Litigation Support For Debt Recovery](https://enterslice.com/litigation-support-debt-recovery-collection)
    
    *   [Due Diligence on Debtors' Creditworthiness](https://enterslice.com/due-diligence-debtors-creditworthiness)
    *   [Asset Tracing and Investigation Services](https://enterslice.com/debt-collection-asset-tracing-investigation-services)
    *   [Legal Notice For Debt Recovery](https://enterslice.com/legal-notice-for-debt-recovery)
    *   [Debt Recovery Legal Advisory](https://enterslice.com/debt-recovery-legal-advisory)
    *   [Debt Recovery Solutions](https://enterslice.com/debt-recovery-solutions)
    

*   Company
    *   [About Us](https://enterslice.com/about-us)
    *   [Partner With Us](https://enterslice.com/partner-with-us)
    *   [Career](https://enterslice.com/career)
    *   [Learning](https://enterslice.com/learning/)
    *   [Our Team](https://enterslice.com/our-team)
    *   [Contact Us](https://enterslice.com/contact-us)
*   Advisory
    *   [Direct Tax](javascript:void\(0\))
        *   [Tax Due Diligence and Health Checks](https://enterslice.com/tax-due-diligence-health-checks)
        *   [Transfer Pricing and International Taxation](https://enterslice.com/transfer-pricing-and-international-taxation)
        *   [Transfer Pricing Dispute Resolution](https://enterslice.com/transfer-pricing-dispute-resolution)
        *   [Advance Pricing Agreement (APA) Services](https://enterslice.com/advance-pricing-agreement-apa)
        *   [Tax filing services for E-commerce](https://enterslice.com/tax-filing-services-for-ecommerce)
        *   [Transfer Pricing Audit and Risk Management.](https://enterslice.com/transfer-pricing-audit-and-risk-management)
        *   [Cost Contribution Arrangements Service](https://enterslice.com/cost-contribution-arrangements-service)
        *   [Intra Group Services Analysis](https://enterslice.com/intra-group-services-analysis)
        *   [Goods and Services Tax Compliance (GST)](https://enterslice.com/goods-services-tax-gst-compliance)
        *   [Appellate Tribunal for Benami Transactions](https://enterslice.com/appellate-tribunal-benami-transactions)
        *   [Transfer Pricing Policy Development](https://enterslice.com/transfer-pricing-policy-development)
        *   [Intangible Property Valuations](https://enterslice.com/intangible-property-valuations)
        *   [Tax Refund and Rebate Services](https://enterslice.com/tax-refund-rebate-services)
        *   [Withholding Tax Compliance](https://enterslice.com/withholding-tax-compliance)
        *   [Employment Tax and Payroll Services](https://enterslice.com/employment-tax-and-payroll-services)
        *   [Taxation for NRIs](https://enterslice.com/taxation-for-nris)
        *   [Tax Litigation](https://enterslice.com/tax-litigation)
        *   [Tax Preparation Services](https://enterslice.com/tax-preparation-services)
        *   [Tax Optimization](https://enterslice.com/tax-optimization)
        *   [Corporate Tax (R&D Tax)](https://enterslice.com/corporate-tax)
        *   [Corporate Tax and Regulatory Compliance](https://enterslice.com/corporate-tax-and-regulatory-compliance)
        *   [Corporate Tax Advisory Services](https://enterslice.com/corporate-tax-advisory-services)
        *   [Transfer Pricing in India](https://enterslice.com/transfer-pricing-in-india)
        *   [TP Planning](https://enterslice.com/tp-planning-transfer-pricing-compliances)
        *   [Domestic Transfer Pricing](https://enterslice.com/domestic-transfer-pricing)
        *   [International Tax Advisory Services](https://enterslice.com/international-tax-advisory-services)
        *   [International Tax Planning](https://enterslice.com/international-tax-planning)
        *   [Income Tax Consultancy](https://enterslice.com/income-tax-consultancy)
        *   [Income Tax Appeal Services](https://enterslice.com/income-tax-appeal-services)
        *   [Tax Compliance Services and ITR Filling](https://enterslice.com/tax-compliance-services)
        *   [Transfer Pricing Documentation](https://enterslice.com/transfer-pricing-documentation)
        *   [Transfer Pricing Benchmarking Studies](https://enterslice.com/transfer-pricing-benchmarking-studies)
        *   [Tax Incentives and Exemptions Advisory](https://enterslice.com/tax-incentives-exemptions-advisory)
        *   [Tax Compliance Training and Workshops](https://enterslice.com/tax-compliance-training-workshops)
        *   [Transfer Pricing Compliance Review](https://enterslice.com/transfer-pricing-compliance-review)
        *   [Tax Assessment and Representation Service](https://enterslice.com/tax-assessment-representation-service)
        *   [Taxation of Cross-Border Transactions](https://enterslice.com/taxation-of-cross-border-transactions)
        *   [Statutory Audit Services](https://enterslice.com/statutory-audit-services)
        *   [Tax Risk Assessment and Mitigation](https://enterslice.com/tax-risk-assessment-and-mitigation)
    *   [Consulting](javascript:void\(0\))
        *   [Income Tax Consultants Service](https://enterslice.com/income-tax-consultants-service)
        *   [ESOP Valuation Service & Sweat Equity Experts](https://enterslice.com/esops-and-sweat-equity-valuation-services)
        *   [Business Process Optimization](https://enterslice.com/business-process-optimization)
        *   [Sustainability and CSR Services](https://enterslice.com/sustainability-and-csr)
        *   [E-commerce Business Plan](https://enterslice.com/ecommerce-business-plan)
        *   [E-Commerce Accounting services](https://enterslice.com/e-commerce-accounting-services)
        *   [White-Collar Crime Lawyers](https://enterslice.com/white-collar-crime-lawyers)
        *   [Payroll Reconciliation services](https://enterslice.com/payroll-reconciliation-services)
        *   [Growth Advisory Services](https://enterslice.com/growth-advisory-services)
        *   [Valuation & Financial Advisory Services](https://enterslice.com/valuation-financial-advisory-services)
        *   [Fixed Asset Tagging and Verification Services](https://enterslice.com/fixed-asset-tagging-verification-services)
        *   [Business Intelligence Services](https://enterslice.com/business-intelligence-services)
        *   [Importer of Record Services](https://enterslice.com/importer-of-record-services)
        *   [Manufacturing Process Consulting](https://enterslice.com/manufacturing-consulting)
        *   [BFSI Consulting](https://enterslice.com/bfsi-consulting)
        *   [Employee Benefit Plans](https://enterslice.com/employee-benefit-plans)
        *   [System and Organizational control reporting](https://enterslice.com/system-and-organizational-control-reporting)
        *   [Accounting Advisory and Financial Reporting](https://enterslice.com/accounting-advisory-and-financial-reporting)
        *   [Dispute Advisory](https://enterslice.com/dispute-advisory)
        *   [Global Expansion Advisory](https://enterslice.com/global-expansion-advisory)
        *   [Investment Banking Advisory](https://enterslice.com/investment-banking-advisory)
        *   [IPO Readiness Advisory](https://enterslice.com/ipo-readiness-advisory)
    *   [ESG Advisory](javascript:void\(0\))
        *   [REACH Compliance](https://enterslice.com/reach-compliance)
        *   [Sustainability and ESG Solutions](https://enterslice.com/sustainability-and-esg-solutions)
        *   [ESG Assurance in Audit](https://enterslice.com/esg-assurance-in-audit)
        *   [ESG Reporting](https://enterslice.com/esg-reporting)
        *   [Sustainable Supply Chain Management](https://enterslice.com/sustainable-supply-chain-management)
        *   [Sustainable Finance](https://enterslice.com/sustainable-finance)
        *   [ESG Due Diligence](https://enterslice.com/esg-due-diligence)
        *   [BRSR Reporting](https://enterslice.com/brsr-reporting)
        *   [Sustainability And Environmental Auditing](https://enterslice.com/sustainability-and-environmental-auditing)
    *   [Indirect Tax](javascript:void\(0\))
        *   [GST Appeal Services](https://enterslice.com/gst-appeal-services)
        *   [GST Advisory Service](https://enterslice.com/goods-service-tax-advisory-services)
        *   [GST Notice Reply](https://enterslice.com/gst-notice-reply)
        *   [GST Refund Process](https://enterslice.com/gst-refund-process)
        *   [GST Audit and Assessment](https://enterslice.com/gst-audit)
        *   [Custom Duty Services](https://enterslice.com/custom-duty-services)
        *   [Dispute Resolution Panel and PTA](https://enterslice.com/dispute-resolution-panel)
        *   [Custom Duty Valuation](https://enterslice.com/custom-duty-valuation)
        *   [Excise tax compliance](https://enterslice.com/excise-tax-compliance)
        *   [Property Tax Assessment and Valuation](https://enterslice.com/property-tax-assessment-and-valuation)
        *   [Excise Tax Warehouse Compliance Evaluation](https://enterslice.com/excise-tax-warehouse-compliance-evaluation)
        *   [Luxury Tax & Compliance](https://enterslice.com/luxury-tax)
        *   [Excise Tax](https://enterslice.com/excise-tax)
        *   [Professional Tax](https://enterslice.com/professional-tax)
        *

[The verbatim page text stops here, 39923 of 92047 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 52124 characters.]
**Source:** Enterslice, "What is Corporate Identification Number (CIN) of a Company?"

**1. CIN position-by-position meaning**

The page does not number the positions, but its description implies this layout for the 21-character example "U 12345 DL 2020 PLC 123456":

- **Character 1 (listing status):** "If the company is listed, the CIN will begin with the letter 'L'". Unlisted companies start with "U".
- **Characters 2-6 (industry code):** Five digits for the ROC industry code that the MCA assigns to each activity.
- **Characters 7-8 (state code):** Two letters for the state where the registered office is located. The only example is DL (Delhi).
- **Characters 9-12 (incorporation year):** Four digits for the year of incorporation.
- **Characters 13-15 (ownership/company type):** Three letters, listed in Section 2 below.
- **Last six characters (registration number):** Numeric, assigned by the concerned ROC.

**2. Three-letter company type codes**

- PLC: Public Limited Company
- PTC: Private Limited Company
- GOI: Companies owned by the Government of India
- NPL: Not-for-Profit License Company
- SGC: Companies owned by State Government
- ULL: Public Limited Company with Unlimited Liability
- ULT: Private Company with Unlimited Liability

**3. Two-letter state codes**

The page gives only the DL (Delhi) example. It does not provide a complete list.

**4. When a CIN may change**

The page lists these circumstances: a change in listing status, state code, industry code, ownership status, or Registrar of Companies. It states that "there are times when the CIN has to be updated." It does not address conversions (for example, a private company becoming a public company).

**5. LLPIN and newer formats**

The page does not mention LLPINs or any newer CIN formats.

**6. Official sources cited**

- Section 12(3)(c) of the Companies Act, 2013, which requires the CIN to be displayed. The page links to a PDF hosted on gssv.in, a third-party site, not an official government site.
- Section 7(3) of the Companies Act, 2013, which requires the RoC to allot a CIN on registration. No link is given.
- The Ministry of Corporate Affairs (MCA) is mentioned, but no official MCA page is linked.

**7. Publication date**

The article is dated 06 March 2021. The site footer shows "Copyright © 2026," but the page shows no later update date.
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 11:31:45 IST

## Fetch status

| # | Source | URL read | Status | Published / updated |
|---|---|---|---|---|
| 1 | IncorpX, CIN explainer | https://www.incorpx.io/blog/cin-number-format-meaning-explained | OK | 27 Oct 2026 (modified same day) |
| 2 | TaxGuru, CIN article | https://taxguru.in/company-law/understanding-corporate-identification-number-cin.html | OK, partial. Text cut at about 39,900 of 49,300 characters; the rest is a model summary | 2 Mar 2025 (byline) |
| 3 | Paisabazaar | https://www.paisabazaar.com/business-loan/what-is-cin-number/ | **Failed: HTTP 403 Forbidden.** Permanent, so sending it again would fail the same way. Nothing from this page is in this report. | Not available |
| 4 | Enterslice | https://enterslice.com/learning/corporate-identification-number-cin/ | OK, but only a model summary. The first ~40,000 characters were navigation, and the article body was summarized, so nothing from it is verbatim | 06 Mar 2021 (per the summary) |
| 5 | CorpIntel, LLPIN vs CIN vs FCRN | https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences | OK | Published 8 Apr 2026; updated 14 Oct 2026 |
| 6 | IncorpX, LLPIN explainer | https://www.incorpx.io/blog/llpin-llp-identification-number | OK | 25 Dec 2026 (modified same day) |
| 7 | Razorpay Rize, LLPIN explainer | https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance | OK | 16 Feb 2026 |

Because all sources are non-preapproved, I kept verbatim quotes short and paraphrased the rest.

## CIN: position-by-position meaning

All sources that cover this agree on the same six blocks. IncorpX (source 1) gives the table:

- Position 1: listing status. L for listed, U for unlisted. IncorpX's table gives "L = listed on an Indian stock exchange; U = unlisted."
- Positions 2 to 6: five-digit NIC activity code. IncorpX adds that the first NIC selected in SPICe+ is treated as the main object (MCA advisory, 12 March 2026, para 21).
- Positions 7 to 8: two-letter State code of the registered office.
- Positions 9 to 12: year of incorporation.
- Positions 13 to 15: three-letter company type.
- Positions 16 to 21: six-digit registration number from the ROC.

The TaxGuru example table (source 2) has its column headers out of order (state and industry code swapped). Its prose descriptions are correct.

## Three-letter company type codes

IncorpX and TaxGuru each list the same 12 codes. Enterslice (source 4, summary only) lists 7 and omits FTC, FLC, GAP, GAT and OPC. CorpIntel (source 5) lists no codes except FTC and FLC.

| Code | IncorpX (1) | TaxGuru (2) | Enterslice (4, summary) | CorpIntel (5) |
|---|---|---|---|---|
| PTC | Private limited | Private Limited | Private limited | not listed |
| PLC | Public limited | Public Limited | Public limited | not listed |
| OPC | One Person Company | One Person Company | not listed | not listed |
| NPL | Not-for-profit licensed (Section 8) | Not-for-Profit License Company (Section 8) | Not-for-Profit License Company | not listed |
| FTC | Subsidiary of foreign company, private | Subsidiary of a Foreign Company as Private Limited | not listed | **Says FTC or FLC means majority foreign ownership** |
| GOI | Owned by Government of India | Owned by Government of India | same | not listed |
| SGC | Owned by a State Government | Owned by State Government | same | not listed |
| GAP | Guarantee and association, public | **"General Association Public"** | not listed | not listed |
| GAT | Guarantee and association, private | **"General Association Private"** | not listed | not listed |
| ULL | Public, unlimited liability | Public Limited with Unlimited Liability | same | not listed |
| ULT | Private, unlimited liability | Private Company with Unlimited Liability | same | not listed |
| FLC | Financial lease company (public) | **"Financial Lease Company as Public Limited"** | not listed | **Implies foreign ownership** |

Disagreements:
- **FLC and FTC (CorpIntel):** CorpIntel says FTC or FLC in the CIN shows majority foreign ownership. IncorpX and TaxGuru define FLC as a financial lease company, so CorpIntel conflicts with both.
- **GAP and GAT:** IncorpX expands these as "guarantee and association" companies; TaxGuru expands them as "general association." I could not check which is correct.

## State codes

No source gives a complete list, so I cannot provide one from these pages.
- IncorpX: 12 "common" codes: MH, DL, KA, TN, GJ, WB, UP, HR, TG, AP, KL, RJ.
- TaxGuru: RJ, MH and DL as examples, then "etc."
- Enterslice (summary): DL only.
- CorpIntel and Razorpay: none.

## When a CIN changes

| Event | IncorpX (1) | TaxGuru (2) | Enterslice (4, summary) | CorpIntel (5) |
|---|---|---|---|---|
| Listing or delisting | Yes (pos. 1) | Yes | Yes | General only |
| Main activity / industry | Yes (pos. 2 to 6) | Yes | Yes | No detail |
| Registered office to another State | Yes (pos. 7 to 8) | Yes | Yes | Vague ("jurisdiction") |
| Conversion (e.g. OPC to PTC, PTC to PLC) | Yes (pos. 13 to 15) | Not mentioned | Not mentioned | Not specific |
| Change of ownership status | Covered under conversion | Not mentioned | Yes | No |
| ROC change | **No.** IncorpX says the 2026 ROC split changed jurisdiction, not state codes | Not mentioned | **Yes**, lists "Registrar of Companies" | No |
| Name change | No | Not mentioned | Not mentioned | No |
| Move within same State | No | Not mentioned | Not mentioned | No |

IncorpX says the year and registration number never change. Enterslice's ROC trigger conflicts with IncorpX's statement that ROC changes do not alter CIN codes.

## LLPIN format, what it encodes, and newer formats

- **IncorpX LLPIN (6):** "three letters, a hyphen and four digits, such as AAA-1234." It says the number "encodes nothing else." It does not show state, year, industry or entity type. It survives name, office and partner changes. It ends on conversion to a company, which then gets a CIN. Examples: AAA-1234, ACB-5678.
- **CorpIntel (5):** a "7-character alphanumeric string — short and unstructured." You cannot infer state, industry or year from it.
- **Razorpay (7):** "typically follows an alphanumeric format, such as: AAB-1234." It says the number helps MCA identify each LLP. It says the LLPIN never changes, including on a registered-office change.
- **IncorpX CIN explainer (1):** "7 characters, e.g. AAA-1234." It also gives FCRN as "Letter F followed by digits." This is the only source with an FCRN format.

Differences: sample prefixes are AAA (IncorpX) and AAB (Razorpay). None of the sources mention ACA-1234 or any 8-character LLPIN format, so I cannot confirm any newer format from these pages. "7 characters" is consistent with three letters, a hyphen and four digits if the hyphen is not counted.

FLLPIN: IncorpX (6) calls it an "MCA-assigned identifier" with no format given.

## Official sources cited

- **IncorpX CIN (1):** Companies Act 2013 ss. 7, 12, 13; Companies (Incorporation) Rules 2014, rules 8 to 26; MCA advisory of 12 March 2026, para 21; MCA master data page (https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html). I did not open these.
- **TaxGuru (2):** no official source linked in the text I read.
- **Enterslice (4, summary):** s. 12(3)(c) and s. 7(3) of the Companies Act 2013. The s. 12 link is a PDF on gssv.in, a third-party site. The summary says MCA is mentioned but not linked.
- **CorpIntel (5):** India Code Companies Act 2013 page and mca.gov.in home page.
- **IncorpX LLPIN (6):** LLP Act 2008 ss. 12, 15, 20, 21 (21(2) penalty of ₹10,000 as substituted from 1 April 2022), 75; Companies Act 2013 s. 366 (LLP to company); MCA website.
- **Razorpay (7):** only an MCA home page link.

## Where the sources disagree

1. FTC/FLC meaning: CorpIntel versus IncorpX and TaxGuru.
2. GAP/GAT expansions: IncorpX versus TaxGuru.
3. ROC change as a CIN trigger: Enterslice versus IncorpX.
4. Conversions as a CIN trigger: IncorpX says yes; TaxGuru, Enterslice and CorpIntel do not mention it.
5. LLPIN sample prefix: AAA (IncorpX) versus AAB (Razorpay).
6. Enterslice's code list is incomplete (7 of 12), and its content comes only from a model summary.
