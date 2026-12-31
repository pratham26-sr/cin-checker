# Helper 7: Compare CIN state code lists

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:33:00 IST to 29 December 2026, 11:33:36 IST |
| Contains | 5 tool calls |
| Agent ID | `agent-a5725579c7692605e` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:33:00 IST

Fetch these and extract every CIN 2-letter state code with its state, verbatim, plus any statement that codes changed (OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, LA/LH) with dates and cited sources; and any LLPIN format statement:
1. https://ofinlegal.com/tools-calculators/cin-llpin-lookup/
2. https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/
3. https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html
4. https://cincheck.in/
5. https://tradeviser.in/2026/09/26/cin-number-meaning-structure/
Give a side-by-side table of conflicts, page dates, and which failed.

<details>
<summary>Tool call 1 · WebFetch: https://ofinlegal.com/tools-calculators/cin-llpin-lookup/ · 11:33:01</summary>

**url:** `https://ofinlegal.com/tools-calculators/cin-llpin-lookup/`

**prompt:**

```text
Return verbatim every CIN state code (2-letter) with its state name listed on this page, any statement about codes changing (e.g., OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, LA/LH) with dates, any LLPIN format statement, and the page's date (published or updated).
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/ · 11:33:01</summary>

**url:** `https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/`

**prompt:**

```text
Return verbatim every CIN state code (2-letter) with its state name listed on this page, any statement about codes changing (e.g., OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, LA/LH) with dates, any LLPIN format statement, and the page's date (published or updated).
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html · 11:33:02</summary>

**url:** `https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html`

**prompt:**

```text
Return verbatim every CIN state code (2-letter) with its state name listed on this page, any statement about codes changing (e.g., OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, LA/LH) with dates, any LLPIN format statement, and the page's date (published or updated).
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://cincheck.in/ · 11:33:02</summary>

**url:** `https://cincheck.in/`

**prompt:**

```text
Return verbatim every CIN state code (2-letter) with its state name listed on this page, any statement about codes changing (e.g., OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, LA/LH) with dates, any LLPIN format statement, and the page's date (published or updated).
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://tradeviser.in/2026/09/26/cin-number-meaning-structure/ · 11:33:03</summary>

**url:** `https://tradeviser.in/2026/09/26/cin-number-meaning-structure/`

**prompt:**

```text
Return verbatim every CIN state code (2-letter) with its state name listed on this page, any statement about codes changing (e.g., OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, LA/LH) with dates, any LLPIN format statement, and the page's date (published or updated).
```

</details>

<details>
<summary>Output of tool call 1 · 11:33:10</summary>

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

[+91 91369 79390](tel:+919136979390)[\[email protected\]](/cdn-cgi/l/email-protection#05767075756a7771456a636c6b69606264692b666a68)

Shanti Bhuvan, C-3, Dr Rajendra Prasad Rd, Near Mulund Railway Station, Siddharth Nagar, Mulund West, Mumbai 400080

© 2026 Ofin Legal Pvt. Ltd., a company registered in India. CIN U74999MH2019PTC329102.

[About](/about-ofinlegal/)[Contact](/contacts/)[Mumbai services](/mumbai/)[Blog](/blog/)[Glossary](/glossary/)[Guides](/guides/)[Templates](/templates/)[Free tools](/tools-calculators/)[Careers](/career/)[Terms](/terms-and-conditions/)[Privacy](/privacy-policy/)[Refunds](/refund-policy/)[Disclaimer](/disclaimer-policy/)[Confidentiality](/confidentiality-policy/)

[Call now](tel:+919136979390)[WhatsApp](https://wa.me/919136979390)

[](https://wa.me/919136979390)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 3 · 11:33:10</summary>

```text
The server returned HTTP 500 Internal Server Error.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 4 · 11:33:11</summary>

```text
Fetched https://cincheck.in/ from a non-preapproved source (HTTP 200 OK, text/html, 9509 characters).
<fetched-web-content>
[CinCheck.in](/)

[Companies](/companies/)[States](/companies/states/)[Industries](/companies/industries/)[Rankings](/rankings/)[Lead Packs](/leads/)[CIN Tool](/cin-validator/)[Pricing](/pricing/)

[Sign up](/signup/)[Sign in](/login/)

[Sign up](/signup/)[Sign in](/login/)

Ministry of Corporate Affairs (MCA) · All 36 Indian States & UTs

Verify any Indian company by CIN or name in seconds
===================================================

Search **3,389,486** MCA-registered Indian companies — RoC records, active/strike-off status, Authorized & Paid-up Capital in ₹, business activity, and instant due diligence reports.

Search MCA

Try:[L00305MH1973PLC174201](/company/L00305MH1973PLC174201/)[Reliance](/search/?q=Reliance)[Tata](/search/?q=Tata)[Infosys](/search/?q=Infosys)

3,389,486

Total MCA Companies

2,331,703

Active Entities

1,051,234

Full Capital & RoC Profiles

36

Indian States & UTs

Browse by Indian State & UT
---------------------------

Explore MCA-registered companies across every Registrar of Companies jurisdiction.

[All states →](/companies/states/)

[Maharashtra766,813](/companies/state/maharashtra/)[Delhi454,761](/companies/state/delhi/)[Uttar Pradesh284,420](/companies/state/uttar-pradesh/)[West Bengal261,316](/companies/state/west-bengal/)[Tamil Nadu231,763](/companies/state/tamil-nadu/)[Karnataka217,745](/companies/state/karnataka/)[Telangana193,693](/companies/state/telangana/)[Gujarat174,242](/companies/state/gujarat/)[Haryana113,501](/companies/state/haryana/)[Rajasthan109,746](/companies/state/rajasthan/)[Kerala99,805](/companies/state/kerala/)[Bihar77,591](/companies/state/bihar/)[Madhya Pradesh76,189](/companies/state/madhya-pradesh/)[Andhra Pradesh59,708](/companies/state/andhra-pradesh/)[Punjab50,814](/companies/state/punjab/)[Orissa49,184](/companies/state/orissa/)

Top Business Activities
-----------------------

Filter Indian companies by official MCA principal business activity.

[All activities →](/companies/industries/)

[Business Services252,347](/companies/industry/business-services/)[Community, personal and Social Services171,244](/companies/industry/community-personal-and-social-services/)[Trading134,780](/companies/industry/trading/)[Construction85,390](/companies/industry/construction/)[Manufacturing (Metals and Chemicals, and products thereof)64,294](/companies/industry/manufacturing-metals-and-chemicals-and-products-thereof/)[Real Estate and Renting62,775](/companies/industry/real-estate-and-renting/)[Finance49,134](/companies/industry/finance/)[Agriculture and Allied Activities47,426](/companies/industry/agriculture-and-allied-activities/)[Manufacturing (Machinery and Equipments)46,358](/companies/industry/manufacturing-machinery-and-equipments/)[Transport, storage and Communications40,683](/companies/industry/transport-storage-and-communications/)[Manufacturing (Food stuffs)31,098](/companies/industry/manufacturing-food-stuffs/)[Manufacturing (Textiles)19,294](/companies/industry/manufacturing-textiles/)

Major Commercial Hubs
---------------------

Browse registered companies in India's largest business cities.

[All cities →](/companies/cities/)

[New Delhi179,230](/companies/city/new-delhi/)[Kolkata155,454](/companies/city/kolkata/)[Mumbai147,790](/companies/city/mumbai/)[Chennai68,407](/companies/city/chennai/)[Pune63,716](/companies/city/pune/)[Hyderabad60,625](/companies/city/hyderabad/)[Ahmedabad47,610](/companies/city/ahmedabad/)[Lucknow30,975](/companies/city/lucknow/)[Thane30,413](/companies/city/thane/)[Noida30,077](/companies/city/noida/)[Jaipur29,729](/companies/city/jaipur/)[Gurgaon24,969](/companies/city/gurgaon/)

Largest Active Companies by Paid-up Capital
-------------------------------------------

Verified MCA capital structure ranked across India.

[Full rankings →](/rankings/)

| Company | CIN | State | Paid-up Capital | Status |

| [U. P. POWER CORPORATION LIMITED](/company/U32201UP1999SGC024928/) | U32201UP1999SGC024928 | Uttar Pradesh | ₹160484.84 Cr | Active |
| [MSEB HOLDING COMPANY LIMITED](/company/U40100MH2005SGC153649/) | U40100MH2005SGC153649 | Maharashtra | ₹92123.62 Cr | Active |
| [MAHARASHTRA STATE ELECTRICITY DISTRIBUTION COMPANY LIMITED](/company/U40109MH2005SGC153645/) | U40109MH2005SGC153645 | Maharashtra | ₹49721.65 Cr | Active |
| [MUNITIONS INDIA LIMITED](/company/U29190PN2021GOI203505/) | U29190PN2021GOI203505 | Maharashtra | ₹36390.86 Cr | Active |
| [PURVANCHAL VIDYUT VITRAN NIGAM LIMITED](/company/U31200UP2003SGC027461/) | U31200UP2003SGC027461 | Uttar Pradesh | ₹35422.13 Cr | Active |
| [DAKSHINANCHAL VIDYUT VITRAN NIGAM LIMITED](/company/U31200UP2003SGC027460/) | U31200UP2003SGC027460 | Uttar Pradesh | ₹31995.35 Cr | Active |
| [DIGITAL18 MEDIA PRIVATE LIMITED](/company/U72900MH2020PTC336906/) | U72900MH2020PTC336906 | Maharashtra | ₹26956.26 Cr | Active |
| [PASHCHIMANCHAL VIDYUT VITRAN NIGAM LIMITED](/company/U31200UP2003SGC027458/) | U31200UP2003SGC027458 | Uttar Pradesh | ₹26563.98 Cr | Active |

### 21-Character CIN Lookup

Instant decoding of listing status, state code, RoC jurisdiction, ownership class, and incorporation year.

### Due Diligence Reports

One-off PDF & JSON company dossiers for KYB, vendor onboarding, and credit screening.

### India B2B Lead Packs

Export targeted MCA company lists by state, business activity, capital threshold, and status.

### Radar & API Access

Monitor Indian counterparties for status changes or integrate our REST API into your CRM.

Transparent On-Demand Pricing
-----------------------------

Instant one-off reports, 7-day passes, or subscriptions. Billed in USD with automatic commercial invoicing.

[View all plans & Lead Packs →](/pricing/)

One-Time Access

### 7-Day Full Access Pass

$2.90(~₹249)

Unlimited registry lookups, full unlocked company profiles, and watchlist alerts for 7 days. One-time payment, no auto-renewal.

Get 7-Day Pass · $2.90

Most popular

### Full Due Diligence Report

$7.90(~₹699)

Complete compliance & risk dossier with capital ratios, sector benchmarks, and RoC filing indicators.

Email for the reportOrder Full Due Diligence Report

Company Dossier

### Corporate Network Report

$7.90(~₹699)

Map corporate linkages, registered-address clusters, and peer entities across Indian states.

Email for the reportOrder Corporate Network Report

Frequently Asked Questions
--------------------------

### What is a 21-character Indian CIN?

A Corporate Identification Number (CIN) is a unique 21-character alphanumeric identifier issued by the Registrar of Companies (RoC) under India's Ministry of Corporate Affairs (MCA). It encodes listing status (L/U), 5-digit industry code, 2-letter state code, incorporation year, ownership type (PTC/PLC/OPC), and 6-digit RoC registration number.

### How many Indian companies are indexed on CinCheck.in?

CinCheck.in indexes 3,389,486 MCA-registered companies across all 36 Indian States and Union Territories, including active, struck-off, amalgamated, and listed/unlisted entities.

### What financial and registry details are included?

Profiles include CIN breakdown, MCA status, Registrar of Companies (RoC), company class (Private, Public, OPC), category & sub-category, incorporation date, Authorized Capital and Paid-up Capital in ₹, principal business activity, and registered office address.

### Can I download filtered lists of Indian companies for B2B outreach?

Yes. Our Lead Packs tool lets you filter by State/UT, business activity, MCA status, company class, and minimum paid-up capital, with packs of 100, 500, 2,000, or 10,000 verified records.

[CinCheck.in](/)

Indian company registry intelligence covering 3.38M+ Ministry of Corporate Affairs (MCA) entities — CIN lookup, RoC records, authorized & paid-up capital, and B2B lead packs.

Operated by [Verde Holding Kft.](https://verdeholding.hu)  
Mátyás király u. 65, 8220 Balatonalmádi, Hungary  
EU VAT: HU32872608 · Tax ID: 32872608-2-19

### Registry Directory

*   [Search Indian Companies](/search/)
*   [All MCA Companies](/companies/)
*   [Browse by State & UT](/companies/states/)
*   [Browse by City](/companies/cities/)
*   [Browse by Business Activity](/companies/industries/)
*   [Top Companies by Capital](/rankings/)

### Products & Tools

*   [Reports & Subscriptions](/pricing/)
*   [India B2B Lead Packs](/leads/)
*   [21-Character CIN Validator & Decoder](/cin-validator/)
*   [Radar Watchlist & API](/app/)
*   [Contact & Support](/contact/)
*   [Privacy Policy](/privacy/)
*   [Terms of Service](/terms/)

### Overit Global Network

Part of the Overit international company registry family:

[SK · overit.sk](https://overit.sk)[HU · felho.hu](https://felho.hu)[UK · ltdcheck.co.uk](https://ltdcheck.co.uk)[FR · verifsiret.fr](https://verifsiret.fr)[CZ · overitfirmu.cz](https://overitfirmu.cz)[BE · firmadata.be](https://firmadata.be)[CH · firmadata.ch](https://firmadata.ch)[IT · verificapiva.it](https://verificapiva.it)[AT · overit.co.at](https://overit.co.at)[NL · overit.nl](https://overit.nl)[PL · overit.pl](https://overit.pl)[FI · overit.fi](https://overit.fi)[SE · overit.se](https://overit.se)[AE · overit.ae](https://overit.ae)[JP · overit.jp](https://overit.jp)[IN · cincheck.in](https://cincheck.in)

[View all Overit countries →](/other-countries/)

© 2026 Verde Holding Kft.. CinCheck.in — Independent Indian MCA data platform.

Data sourced from Ministry of Corporate Affairs (MCA) public registry filings.

CinCheck.in — Indian MCA Company Registry & 21-Character CIN Lookup
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 5 · 11:33:13</summary>

```text
Fetched https://tradeviser.in/2026/09/26/cin-number-meaning-structure/ from a non-preapproved source (HTTP 200 OK, text/html, 148 characters).
<fetched-web-content>
         CIN Number Meaning and Structure: How to Read and Verify a Company Identification Number | Tradeviser

[Content truncated due to length...]
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 11:33:18</summary>

```text
Fetched https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/ from a non-preapproved source (HTTP 200 OK, text/html, 72001 characters, truncated to the first 39920, then a model-extracted summary of the rest).
<fetched-web-content>
State Codes and CIN Format Guide – How to Read a CIN Number | Learning Center - CS Pratik K Shah

[](https://learn.cspratik.com/)

*   [_waving\_hand_ Welcome](https://learn.cspratik.com/docs/welcome/)
*   _copyright_ Trademark
    
    *   [Overview](https://learn.cspratik.com/docs/trademark/overview/)
    *   [Trademark Registration Process in India — Step-by-Step Guide](https://learn.cspratik.com/docs/trademark/trademark-registration-process-india/)
    *   [Trademark Objection Reply — How to Respond to a Trademark Examination Report](https://learn.cspratik.com/docs/trademark/trademark-objection-reply-examination-report/)
    *   TM Classes for Goods
        
        *   [Trademark Class 1](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-1/)
        *   [Trademark Class 2](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-2/)
        *   [Trademark Class 3](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-3/)
        *   [Trademark Class 4](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-4/)
        *   [Trademark Class 5](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-5/)
        *   [Trademark Class 6](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-6/)
        *   [Trademark Class 7](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-7/)
        *   [Trademark Class 8](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-8/)
        *   [Trademark Class 9](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-9/)
        *   [Trademark Class 10](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-10/)
        *   [Trademark Class 11](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-11/)
        *   [Trademark Class 12](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-12/)
        *   [Trademark Class 13](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-13/)
        *   [Trademark Class 14](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-14/)
        *   [Trademark Class 15](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-15/)
        *   [Trademark Class 16](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-16/)
        *   [Trademark Class 17](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-17/)
        *   [Trademark Class 18](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-18/)
        *   [Trademark Class 19](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-19/)
        *   [Trademark Class 20](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-20/)
        *   [Trademark Class 21](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-21/)
        *   [Trademark Class 22](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-22/)
        *   [Trademark Class 23](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-23/)
        *   [Trademark Class 24](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-24/)
        *   [Trademark Class 25](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-25/)
        *   [Trademark Class 26](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-26/)
        *   [Trademark Class 27](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-27/)
        *   [Trademark Class 28](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-28/)
        *   [Trademark Class 29](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-29/)
        *   [Trademark Class 30](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-30/)
        *   [Trademark Class 31](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-31/)
        *   [Trademark Class 32](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-32/)
        *   [Trademark Class 33](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-33/)
        *   [Trademark Class 34](https://learn.cspratik.com/docs/trademark/tm-classes-for-goods/trademark-class-34/)
        
    *   TM Classes for Services
        
        *   [Trademark Class 35](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-35/)
        *   [Trademark Class 36](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-36/)
        *   [Trademark Class 37](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-37/)
        *   [Trademark Class 38](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-38/)
        *   [Trademark Class 39](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-39/)
        *   [Trademark Class 40](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-40/)
        *   [Trademark Class 41](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-41/)
        *   [Trademark Class 42](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-42/)
        *   [Trademark Class 43](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-43/)
        *   [Trademark Class 44](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-44/)
        *   [Trademark Class 45](https://learn.cspratik.com/docs/trademark/tm-classes-for-services/trademark-class-45/)
        
    
*   _description_ Drafts and Templates
    
    *   Main Object Clauses
        
        *   [Amusement Parks Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/amusement-parks-business/)
        *   [Astrological Services Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/astrological-services-business/)
        *   [Beauty and Healthcare Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/beauty-and-healthcare-business/)
        *   [Biotechnology Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/biotechnology-business/)
        *   [Broadcasting and Cable TV Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/broadcasting-and-cable-tv-business/)
        *   [Business Process Outsourcing (BPO) Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/business-process-outsourcing-bpo-business/)
        *   [Caps Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/caps-business/)
        *   [Chains Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/chains-business/)
        *   [Chemical Product Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/chemical-product-business/)
        *   [Civil Works Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/civil-works-business/)
        *   [Classified Advertisement Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/classified-advertisement-business/)
        *   [Cloth Material Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/cloth-material-business/)
        *   [Cold Storage Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/cold-storage-business/)
        *   [Consumer Electronics Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/consumer-electronics-business/)
        *   [Credit Rating Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/credit-rating-business/)
        *   [Data Management Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/data-management-business/)
        *   [Data Processing Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/data-processing-business/)
        *   [Dry-Cleaners and Laundaries Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/dry-cleaners-and-laundaries-business/)
        *   [Educational Consultancy Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/educational-consultancy-business/)
        *   [Electrical Appliances Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/electrical-appliances-business/)
        *   [Electricity Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/electricity-business/)
        *   [Electrochemical Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/electrochemical-business/)
        *   [Engineering Services Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/engineering-services-business/)
        *   [Film Industry Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/film-industry-business/)
        *   [Flour Mill Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/flour-mill-business/)
        *   [Garments Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/garments-business/)
        *   [Glass Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/glass-business/)
        *   [Granite and Granite Product Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/granite-and-granite-product-business/)
        *   [Hardware and Software of Computers Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/hardware-and-software-of-computers-business/)
        *   [Hardware and Software of Computers Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/hardware-and-software-of-computers-business-1/)
        *   [Hardware Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/hardware-business/)
        *   [Information Technology Consultancy Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/information-technology-consultancy-business/)
        *   [Ink Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/ink-business/)
        *   [Internet of Things Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/internet-of-things-business/)
        *   [Investment And Finance Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/investment-and-finance-business/)
        *   [Investment Consultant and Management Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/investment-consultant-and-management-business/)
        *   [IT Technical Support Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/it-technical-support-business/)
        *   [IT Technical Support Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/it-technical-support-business-1/)
        *   [Jewellery Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/jewellery-business/)
        *   [Medical Appliances Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/medical-appliances-business/)
        *   [Medical Service Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/medical-service-business/)
        *   [Merchant Banking Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/merchant-banking-business/)
        *   [Metal Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/metal-business/)
        *   [Metal casting Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/metal-casting-business/)
        *   [Milk Product Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/milk-product-business/)
        *   [Motor Machines Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/motor-machines-business/)
        *   [Music Industries Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/music-industries-business/)
        *   [Natural Gas Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/natural-gas-business/)
        *   [Oil Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/oil-business/)
        *   [Online Lottery Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/online-lottery-business/)
        *   [Packing Material Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/packing-material-business/)
        *   [Paper Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/paper-business/)
        *   [Petroleum Product Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/petroleum-product-business/)
        *   [Plastic Component Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/plastic-component-business/)
        *   [Plastic Products Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/plastic-products-business/)
        *   [Property Consultant Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/property-consultant-business/)
        *   [Property Developer Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/property-developer-business/)
        *   [Provide Maintenance Service Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/provide-maintenance-service-business/)
        *   [Recycling Materials Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/recycling-materials-business/)
        *   [Seeds Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/seeds-business/)
        *   [Software Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/software-business/)
        *   [Stationary Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/stationary-business/)
        *   [Storage Media Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/storage-media-business/)
        *   [Storing Goods And Materials Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/storing-goods-and-materials-business/)
        *   [Tapes Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/tapes-business/)
        *   [Technical Consultancy Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/technical-consultancy-business/)
        *   [Telecom Equipment Products Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/telecom-equipment-products-business/)
        *   [Telecommunication Consultancy Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/telecommunication-consultancy-business/)
        *   [Tiles Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/tiles-business/)
        *   [Maintenance Service Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/maintenance-service-business/)
        *   [Web Developer Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/web-developer-business/)
        *   [Web Developer Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/web-developer-business-1/)
        *   [Wind Energy Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/wind-energy-business/)
        *   [Wires Business](https://learn.cspratik.com/docs/drafts-and-templates/main-object-clauses/wires-business/)
        
    
*   _build_ Technical Guide
    
    *   MCA Forms and Filings
        
        *   [Form MSME-1 - Automated Filing with MCA](https://learn.cspratik.com/docs/technical-guide/mca-forms-and-filings/form-msme-1-automated-filing-with-mca/)
        *   Company Incorporation MCA
            
            *   [How to Find PT Number from PAN (Maharashtra) if Not Received from MCA](https://learn.cspratik.com/docs/technical-guide/mca-forms-and-filings/company-incorporation-mca/find-pt-number-if-not-received-from-mca/)
            *   [SPICe+ Linked Forms Explained: eMOA, eAOA, AGILE-PRO-S, URC-1 & INC-9](https://learn.cspratik.com/docs/technical-guide/mca-forms-and-filings/company-incorporation-mca/spice-plus-linked-forms-explained/)
            
        
    *   MCA Website
        
        *   [How to Register on MCA V3 Portal — Business User Registration Guide](https://learn.cspratik.com/docs/technical-guide/mca-website/register-user-on-mca-v3-portal/)
        *   [How to View Company / LLP Master Data on MCA V3 – Step by Step Guide](https://learn.cspratik.com/docs/technical-guide/mca-website/view-company-llp-master-data/)
        *   [How to Download Company / LLP Documents from MCA Portal](https://learn.cspratik.com/docs/technical-guide/mca-website/download-access-company-llp-documents-mca/)
        *   [How to Check Annual Filing Status of a Company or LLP on MCA V3](https://learn.cspratik.com/docs/technical-guide/mca-website/check-annual-filing-status/)
        *   [How to Change the Email ID of a Company/LLP on MCA V3 Portal](https://learn.cspratik.com/docs/technical-guide/mca-website/how-to-change-email-id-of-company-llp/)
        *   Digital Signature on MCA
            
            *   [Download emSigner & emBridge for MCA – Install, Activate and Register DSC](https://learn.cspratik.com/docs/technical-guide/mca-website/digital-siganture-on-mca/download-install-and-activate-emsigner-for-mca/)
            *   [How to Register Digital Signature (DSC) on MCA V3 Portal](https://learn.cspratik.com/docs/technical-guide/mca-website/digital-siganture-on-mca/register-digital-signature-on-mca-v3-portal/)
            *   [Form Size Increasing After Attaching DSC on MCA — How to Fix](https://learn.cspratik.com/docs/technical-guide/mca-website/digital-siganture-on-mca/form-size-is-increasing-after-attaching-dsc/)
            *   [Digital Signature Certificate (DSC) for MCA Filings — Classes, Validity and How to Apply](https://learn.cspratik.com/docs/technical-guide/mca-website/digital-siganture-on-mca/digital-signature-certificate-dsc-guide/)
            
        
    *   XBRL
        
        *   [Applicability of XBRL](https://learn.cspratik.com/docs/technical-guide/xbrl/applicability-of-xbrl/)
        *   [Convert XBRL XML File to PDF Without XBRL Software (MCA)](https://learn.cspratik.com/docs/technical-guide/xbrl/convert-xml-file-to-pdf-without-xbrl-software/)
        
    *   Other Technical Hacks
        
    
*   _shield_ Compliance Insights
    
    *   Companies Act
        
        *   Auditor
            
            *   [Filing Form ADT-1 for Appointment of First Auditor](https://learn.cspratik.com/docs/compliance-insights/companies-act/auditor/adt1-first-auditor-appointment/)
            
        *   [Board Meetings and AGM Requirements Under the Companies Act, 2013](https://learn.cspratik.com/docs/compliance-insights/companies-act/board-meetings-agm-requirements/)
        *   [Statutory Registers a Company Must Maintain Under the Companies Act, 2013](https://learn.cspratik.com/docs/compliance-insights/companies-act/statutory-registers-companies-act/)
        *   [Startup India (DPIIT) Recognition — Eligibility, Process and Tax Benefits](https://learn.cspratik.com/docs/compliance-insights/companies-act/startup-india-dpiit-recognition/)
        *   [GST Registration After Company Incorporation — When It's Mandatory](https://learn.cspratik.com/docs/compliance-insights/companies-act/gst-registration-after-company-incorporation/)
        *   [Significant Beneficial Owner (SBO) Rules — Who Qualifies, and a Compliance Checklist](https://learn.cspratik.com/docs/compliance-insights/companies-act/significant-beneficial-owner-sbo-rules-checklist/)
        *   [Compounding of Offences Under the Companies Act, 2013 — Process, Authority, and GNL-1 Filing](https://learn.cspratik.com/docs/compliance-insights/companies-act/compounding-of-offences-companies-act-2013/)
        *   [Managerial Remuneration Limits Under Section 197 & Schedule V — A Practical Reference](https://learn.cspratik.com/docs/compliance-insights/companies-act/managerial-remuneration-section-197-schedule-v/)
        *   Annual Filings
            
            *   [Annual Filing on MCA V3 – AOC-4, MGT-7, MGT-7A, CSR-2, ADT-1 Guide](https://learn.cspratik.com/docs/compliance-insights/companies-act/annual-filings/annual-filing-mca-v3/)
            *   [CCFS Calculator 2026 - Companies Compliance Facilitation Scheme Fee & Filing Guide](https://learn.cspratik.com/docs/compliance-insights/companies-act/annual-filings/mca-ccfs-2026/)
            *   [Annual ROC Compliance Calendar for a Private Limited Company — Due Dates, Forms and Penalties](https://learn.cspratik.com/docs/compliance-insights/companies-act/annual-filings/annual-roc-compliance-calendar-private-limited-company/)
            *   [Annual ROC Compliance Calendar for a One Person Company (OPC) — Due Dates, Forms and Penalties](https://learn.cspratik.com/docs/compliance-insights/companies-act/annual-filings/annual-roc-compliance-calendar-opc/)
            *   [Annual ROC Compliance Calendar for a Section 8 Company (NGO) — Due Dates, Forms and Penalties](https://learn.cspratik.com/docs/compliance-insights/companies-act/annual-filings/annual-roc-compliance-calendar-section-8-company/)
            
        *   [Independent Directors Databank (IICA) — Registration, Fees, and the Proficiency Self-Assessment Test](https://learn.cspratik.com/docs/compliance-insights/companies-act/independent-directors-databank-iica-registration/)
        
    *   LLP Act
        
        *   [Mandatory Compliances for LLPs under LLP Act, 2008](https://learn.cspratik.com/docs/compliance-insights/llp-act/mandatory-compliance-for-llp/)
        *   [Annual LLP Compliance Calendar — Form 8, Form 11 and DIN KYC Due Dates](https://learn.cspratik.com/docs/compliance-insights/llp-act/llp-annual-compliance-calendar/)
        
    
*   _edit\_note_ MCA Forms
    
    *   Companies Forms
        
        *   Incorporation Services
            
            *   [SPICe+ Part A: Complete Guide to Company Name Reservation on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/spice-plus-part-a-name-reservation/)
            *   [SPICe+ Part B (INC-32) Guide – Company Incorporation on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/spice-plus-part-b-company-incorporation/)
            *   [INC-33 Form Guide – e-MOA (e-Memorandum of Association) on MCA](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/inc-33-e-moa-memorandum-of-association/)
            *   [Form INC-34: Complete Guide to e-AOA (e-Articles of Association) on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/inc-34-e-aoa-articles-of-association/)
            *   [AGILE PRO S Form Guide – GSTIN, EPFO, ESIC & Bank Account](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/agile-pro-s-gst-epfo-esic-bank-account/)
            *   [Form INC-13: Complete Guide to e-MOA for Section 8 Companies on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/inc-13-e-moa-section-8-companies/)
            *   [Form INC-31: Complete Guide to e-AOA for Section 8 Companies on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/inc-31-e-aoa-section-8-companies/)
            *   [RUN Form Guide – Reserve Unique Name for Company Name Change](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/run-reserve-unique-name-company/)
            *   [URC-1 Form Guide – Convert Existing Entity to Company (Section 366)](https://learn.cspratik.com/docs/mca-forms/companies-forms/incorporation-services/urc-1-registration-section-366/)
            
        *   Charge Management
            
            *   [CHG-1 Form Guide – Registration of Creation or Modification of Charge (MCA)](https://learn.cspratik.com/docs/mca-forms/companies-forms/charge-management/chg-1-creation-modification-charge/)
            *   [CHG-4 Form Guide – Satisfaction of Charge on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/charge-management/chg-4-satisfaction-of-charge/)
            *   [Form CHG-6: Complete Guide to Notice of Appointment or Cessation of Receiver or Manager on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/charge-management/chg-6-appointment-cessation-receiver-manager/)
            *   [CHG-8 Form Guide – Condonation of Delay / Rectification of Charge](https://learn.cspratik.com/docs/mca-forms/companies-forms/charge-management/chg-8-condonation-delay-rectification-charge/)
            *   [CHG-9 Form Guide – Charge for Debentures (Creation / Modification)](https://learn.cspratik.com/docs/mca-forms/companies-forms/charge-management/chg-9-creation-modification-charge-debentures/)
            
        *   Deposits
            
            *   [Form DPT-3: Complete Guide to Return of Deposits on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/deposits/dpt-3-return-of-deposits/)
            *   [Form DPT-4: Complete Guide to Statement of Deposits Existing at Commencement of Companies Act 2013](https://learn.cspratik.com/docs/mca-forms/companies-forms/deposits/dpt-4-deposits-existing-commencement-act/)
            
        *   DIN Related Forms
            
            *   [DIR-3 Form Guide – DIN Application for Existing Company / LLP](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-3-din-allotment/)
            *   [Form DIR-3C: Complete Guide to Intimation of DIN by Company to the Registrar](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-3c-intimation-din-company/)
            *   [Form DIR-3 KYC (Web): Complete Guide to Verification of Director's KYC Details on MCA Portal](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-3-kyc-web-verify-director-kyc/)
            *   [Form DIR-5: Complete Guide to Application for Surrender of Director Identification Number (DIN)](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-5-surrender-din/)
            *   [DIR-6 Form Guide – Change in Particulars of Director / Designated Partner](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-6-change-particulars-director/)
            *   [Form DIR-9: Complete Guide to Report by Company to Registrar for Disqualification of Directors](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-9-disqualification-directors-report/)
            *   [Form DIR-10: Complete Guide to Application for Removal of Disqualification of Directors](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-10-removal-disqualification-directors/)
            *   [Form DIR-11: Complete Guide to Notice of Resignation of a Director to the Registrar](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-11-resignation-director/)
            *   [DIR-12 Form Guide – Appointment & Cessation of Directors and KMP on MCA](https://learn.cspratik.com/docs/mca-forms/companies-forms/din-related-forms/dir-12-appointment-cessation-directors-kmp/)
            
        *   Change Services
            
            *   [Form INC-4: Complete Guide to One Person Company - Change in Member/Nominee](https://learn.cspratik.com/docs/mca-forms/companies-forms/change-services/inc-4-opc-change-member-nominee/)
            *   [Form INC-6: Complete Guide to One Person Company and Private Company - Application for Conversion](https://learn.cspratik.com/docs/mca-forms/companies-forms/change-services/inc-6-opc-conversion/)
            *   [Form INC-22: Complete Guide to Notice of Situation or Change of Situation of Registered Office](https://learn.cspratik.com/docs/mca-forms/companies-forms/change-services/inc-22-registered-office-change/)
            *   [Form INC-27: Complete Guide to Conversion of Company Type (Public to Private, Unlimited to Limited)](https://learn.cspratik.com/docs/mca-forms/companies-forms/change-services/inc-27-conversion-company-type/)
            *   [Form MR-1: Complete Guide to Return of Appointment of Managerial Personnel](https://learn.cspratik.com/docs/mca-forms/companies-forms/change-services/mr-1-appointment-managerial-personnel/)
            *   [SH-7 Form Guide – Notice of Alteration of Share Capital (MCA)](https://learn.cspratik.com/docs/mca-forms/companies-forms/change-services/sh-7-alteration-share-capital/)
            
        *   Compliance Services
            
            *   [Form ADT-1: Complete Guide to Notice to the Registrar by Company for Appointment of Auditor](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/adt-1-appointment-auditor/)
            *   [ADT-3 Form Guide – Auditor Resignation Notice (Section 140(2))](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/adt-3-resignation-auditor/)
            *   [Form BEN-2: Complete Guide to Return of Declaration Under Section 90 (Significant Beneficial Ownership)](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/ben-2-significant-beneficial-ownership/)
            *   [Form CSR-1: Complete Guide to Registration of Entities for Undertaking CSR Activities](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/csr-1-registration-csr-entities/)
            *   [Form GNL-2: Complete Guide to Submission of Documents with the Registrar](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/gnl-2-submission-documents-registrar/)
            *   [Form GNL-3: Complete Guide to Particulars of Person(s) Charged as Officer in Default](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/gnl-3-particulars-officer-in-default/)
            *   [Form INC-22A (ACTIVE): Complete Guide to Active Company Tagging Identities and Verification](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/inc-22a-active-company-tagging/)
            *   [Form LEAP-1: Complete Guide to Submission of Prospectus for Listing of Equity Shares in Permissible Jurisdictions](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/leap-1-submission-prospectus/)
            *   [Form MGT-6: Complete Guide to Declaration of Beneficial Interest in Shares (Section 89)](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/mgt-6-declaration-beneficial-interest/)
            *   [Form MGT-14: Complete Guide to Filing of Resolutions and Agreements to the Registrar](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/mgt-14-filing-resolutions-agreements/)
            *   [Form MSC-3: Complete Guide to Annual Return of Dormant Companies](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/msc-3-annual-return-dormant-companies/)
            *   [MSME Form I: Complete Guide to Filing Outstanding Payments to Micro or Small Enterprises](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/msme-form-1-outstanding-payments/)
            *   [PAS-3 Form Guide – Return of Allotment of Securities on MCA](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/pas-3-intimation-allotment-securities/)
            *   [Form PAS-6: Complete Guide to Half-Yearly Return for Reporting of Shares Held in Demat Form](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/pas-6-half-yearly-demat-reconciliation/)
            *   [Form PAS-7: Complete Guide to Filing Details of Pending Share Warrants](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/pas-7-pending-share-warrants/)
            *   [Form SH-8: Complete Guide to Letter of Offer for Buy-Back of Securities](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/sh-8-letter-of-offer-buyback/)
            *   [Form SH-9: Complete Guide to Declaration of Solvency for Buy-Back of Securities](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/sh-9-declaration-of-solvency-buyback/)
            *   [Form SH-11: Complete Guide to Return in Respect of Buy-Back of Securities](https://learn.cspratik.com/docs/mca-forms/companies-forms/compliance-services/sh-11-return-buyback-securities/)
            
        *   Informational Services
            
            *   [Form GNL-4: Complete Guide to Filing Addendum for Rectification of Defects or Incompleteness](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/gnl-4-addendum-rectification-defects/)
            *   [Form INC-20: Complete Guide to Revocation/Surrender of License Granted Under Section 8](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/inc-20-revocation-surrender-license-section-8/)
            *   [Form INC-20A: Complete Guide to Declaration of Commencement of Business](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/inc-20a-commencement-of-business/)
            *   [INC-28 Form Guide – Notice of Court / Tribunal / NCLT Order to Registrar](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/inc-28-notice-of-court-tribunal-order/)
            *   [Form Refund: Complete Guide to Application for Requesting Refund of Fees Paid](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/refund-application-for-refund-of-fees/)
            *   [Form MGT-3: Complete Guide to Notice of Situation or Change of Situation of Foreign Register](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/mgt-3-foreign-register-place/)
            *   [Form PAS-2: Complete Guide to Filing of Information Memorandum](https://learn.cspratik.com/docs/mca-forms/companies-forms/informational-services/pas-2-information-memorandum/)
            
        *   Approval Services (RD)
            
            *   [Form ADJ: Complete Guide to Memorandum of Appeal Against Adjudication Order](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-rd/adj-memorandum-of-appeal-adjudication/)
            *   [Form ADT-2: Complete Guide to Application for Removal of Auditor Before Expiry of Term](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-rd/adt-2-removal-of-auditor/)
            *   [Form INC-18: Complete Guide to Application to Regional Director for Conversion of Section 8 Company](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-rd/inc-18-conversion-section-8-company/)
            *   [Form INC-23: Complete Guide to Application for Shifting Registered Office Across States/Jurisdictions](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-rd/inc-23-shifting-registered-office-state/)
            *   [Form RD-1: Complete Guide to RD Approval for Conversion, Change of Name and Other Matters](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-rd/rd-1-conversion-change-of-name-other-matters/)
            
        *   Approval Services (ROC)
            
            *   [GNL-1 Form Guide – Application to Registrar (Compounding, AGM Extension)](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/gnl-1-application-with-registrar/)
            *   [Form INC-6: Complete Guide to OPC and Private Company Conversion Application](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/inc-6-opc-private-conversion-approval-roc/)
            *   [Form INC-12: Complete Guide to Application for Grant of License to an Existing Company Under Section 8](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/inc-12-grant-of-license-section-8/)
            *   [Form INC-24: Complete Guide to Reporting of Change in Name](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/inc-24-reporting-change-of-name/)
            *   [Form MSC-1: Complete Guide to Application for Obtaining Dormant Status](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/msc-1-obtaining-dormant-status/)
            *   [Form MSC-4: Complete Guide to Application for Obtaining Active Status](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/msc-4-obtaining-active-status/)
            *   [Form STK-2: Complete Guide to Application for Removal of Company Name (Strike Off)](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-roc/stk-2-removal-of-name-strike-off/)
            
        *   Approval Services (Headquarter)
            
            *   [Form ADT-4: Complete Guide to Auditor's Report to the Central Government on Fraud](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-headquarter/adt-4-report-to-central-government-fraud/)
            *   [Form CRA-2: Complete Guide to Intimation of Appointment of Cost Auditor](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-headquarter/cra-2-appointment-cost-auditor/)
            *   [Change Request Form: Complete Guide to Filing a Change Request with MCA](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-headquarter/change-request-form/)
            *   [Form MR-2: Complete Guide to Central Government Approval for Appointment of Managing Director/Whole-Time Director/Manager](https://learn.cspratik.com/docs/mca-forms/companies-forms/approval-services-headquarter/mr-2-appointment-managing-director-approval/)
            
        *   Annual Filings
            
            *   [Form AOC-4: Complete Guide to Filing Financial Statements with the Registrar](https://learn.cspratik.com/docs/mca-forms/companies-forms/annual-filings/aoc-4-financial-statement-filing/)
            *   [Form AOC-4 XBRL: Complete Guide to Filing Financial Statements in XBRL Format](https://learn.cspratik.com/docs/mca-forms/companies-forms/annual-filings/aoc-4-xbrl-financial-statement/)
            *   [Form AOC-4 CFS: Complete Guide to Filing Consolidated Financial Statements](https://learn.cspratik.com/docs/mca-forms/companies-forms/annual-filings/aoc-4-cfs-consolidated-financial-statements/)
            *   [Form AOC-4 CFS NBFC: Complete Guide to Filing Consolidated Financial Statements of NBFCs](https://learn.cspratik.com/docs/mca-forms/companies-forms/annual-filings/aoc-4-cfs-nbfc-consolidated-financial-statements/)
            *   [Form AOC-4 NBFC: Compl

[The verbatim page text stops here, 39920 of 72001 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 32081 characters.]
**CIN State Codes (as listed on the page)**

| Code | State |
|---|---|
| AN | Andaman and Nicobar Islands |
| AP | Andhra Pradesh |
| AR | Arunachal Pradesh |
| AS | Assam |
| BR | Bihar |
| CH | Chandigarh |
| CG | Chhattisgarh |
| DD | Daman and Diu |
| DL | Delhi |
| DN | Dadra and Nagar Haveli |
| GA | Goa |
| GJ | Gujarat |
| HP | Himachal Pradesh |
| HR | Haryana |
| JH | Jharkhand |
| JK | Jammu and Kashmir |
| KA | Karnataka |
| KL | Kerala |
| LD | Lakshadweep |
| MH | Maharashtra |
| ML | Meghalaya |
| MN | Manipur |
| MP | Madhya Pradesh |
| MZ | Mizoram |
| NL | Nagaland |
| OR | Odisha |
| PB | Punjab |
| PY | Puducherry |
| RJ | Rajasthan |
| SK | Sikkim |
| TN | Tamil Nadu |
| TG | Telangana |
| TR | Tripura |
| UP | Uttar Pradesh |
| UT | Uttarakhand |
| WB | West Bengal |

**Code changes:** The page contains no statements about state codes changing, and it lists no dates for any such change. It does not mention OR/OD, TG/TS, UR/UT, CT/CG, DN/DD/DH, or LA/LH. Its only related section, "When Does a CIN Change?", says a CIN changes after a cross-state transfer of the registered office, which alters the state code, but it gives no examples or dates.

**LLPIN format:** The page says an LLPIN is "a 7-character alphanumeric code" in the format AAA-0000, with AAA-1234 as an example. It also says LLPINs do not encode listing status, industry, or state.

**Page date:** The visible content shows no published or updated date. The only date is the footer copyright, "© 2026." The page content was truncated, so a date may appear in the omitted portion.
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 11:33:36 IST

**Result:** Four of five URLs produced usable output. Falconebiz failed, and Tradeviser returned almost no content. The two sources that list state codes disagree on two codes (CT/CG and UR/UT). Neither lists OR/OD, TG/TS, DH, LA/LH, or any date-stamped code change.

**Page status and dates**

| # | URL | Status | Page date |
|---|---|---|---|
| 1 | https://ofinlegal.com/tools-calculators/cin-llpin-lookup/ | Read in full (HTTP 200) | "Updated 20 October 2026"; "Rules checked 20 October 2026" |
| 2 | https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/ | Partly read (HTTP 200). Text cut at about 40k of 72k characters; the state table, code-change and LLPIN statements come from a model summary of the rest, not verbatim text | None visible; footer shows only "© 2026" |
| 3 | https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html | **Failed**: HTTP 500. Not retried, since 500 is not a retryable status, so resending will fail the same way | Unknown |
| 4 | https://cincheck.in/ | Read (HTTP 200). No state-code table; it mentions "2-letter state code" only, and its state list uses "Orissa" as a label. No LLPIN statement | None; footer shows only "© 2026" |
| 5 | https://tradeviser.in/2026/09/26/cin-number-meaning-structure/ | **Effectively failed**: HTTP 200, but the body was about 148 characters ("Content truncated due to length...") with no article text | Not verified. The URL path suggests 2026-09-26, but the page did not show it |

**Side-by-side conflicts (state codes)**

| Item | ofinlegal (#1) | cspratik (#2, from summary) | cincheck (#4) | tradeviser (#5) |
|---|---|---|---|---|
| CT | CT = Chhattisgarh | Not listed | No code list | No content |
| CG | Not listed | CG = Chhattisgarh | No code list | No content |
| UR | UR = Uttarakhand | Not listed | No code list | No content |
| UT | Not listed | UT = Uttarakhand | No code list | No content |
| OR | OR = Odisha | OR = Odisha (cincheck labels it "Orissa", no code) | No code | No content |
| TG | TG = Telangana | TG = Telangana | No code | No content |
| DN | DN = Dadra & Nagar Haveli | DN = Dadra and Nagar Haveli | No code | No content |
| DD | DD = Daman & Diu | DD = Daman and Diu | No code | No content |
| DH | Not listed | Not listed | No code | No content |
| LA / LH | Not listed | Not listed | No code | No content |
| OD / TS | Not listed | Not listed | No code | No content |

Both lists otherwise give the same 34 codes: AN, AP, AR, AS, BR, CH, DL, GA, GJ, HR, HP, JK, JH, KA, KL, LD, MH, ML, MN, MP, MZ, NL, PY, PB, RJ, SK, TN, TR, UP, WB. Each list has 36 entries in total.

**Code-change statements**
- ofinlegal: No code-change statement. It says only that "A CIN changes if the company changes its listing status, state or class." It also says MCA has not published a public CIN specification.
- cspratik (summary only): "The page contains no statements about state codes changing." Its "When Does a CIN Change?" section says a cross-state transfer alters the state code, with no examples or dates.
- cincheck and tradeviser: Nothing found.

**LLPIN format statements**
- ofinlegal: three letters, a hyphen and four digits (example AAB-1234); foreign LLPs get an FLLPIN.
- cspratik (summary only): "a 7-character alphanumeric code" in the format AAA-0000 (example AAA-1234); it does not encode listing status, industry or state.
- These agree in substance. The wording differs.
- cincheck and tradeviser: Nothing found.

**What to check next:** The CT/CG and UR/UT conflicts cannot be settled from these pages. The MCA portal (mca.gov.in) is the authoritative source, and I have not checked it. I also did not fill the gaps from memory.
