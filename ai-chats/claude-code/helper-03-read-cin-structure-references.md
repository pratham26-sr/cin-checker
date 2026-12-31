# Helper 3: Read CIN structure references

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 11:29:32 IST to 29 December 2026, 11:30:04 IST |
| Contains | 4 tool calls |
| Agent ID | `agent-ac8d484df45bf956b` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 11:29:32 IST

Fetch these pages and extract, quoting verbatim: CIN length, position-by-position meaning, full list of the 3-letter company type/ownership codes with meanings, full list of 2-letter state codes (note which code is used for Odisha, Chhattisgarh, Uttarakhand, Telangana, Ladakh, Dadra & Nagar Haveli/Daman & Diu), and any official source cited. Also check whether the page says CIN changes on listing, state move, or type conversion.
1. https://en.wikipedia.org/wiki/Corporate_Identification_Number
2. https://cleartax.in/s/cin-corporate-identification-number
3. https://org-id.guide/list/IN-MCA
4. https://www.ujjivansfb.bank.in/banking-blogs/banking-services/cin-number-format-decode-example
Point out where the pages disagree with one another.

<details>
<summary>Tool call 1 · WebFetch: https://en.wikipedia.org/wiki/Corporate_Identification_Number · 11:29:34</summary>

**url:** `https://en.wikipedia.org/wiki/Corporate_Identification_Number`

**prompt:**

```text
Extract verbatim: CIN length and position-by-position meaning; the full list of the 3-letter company type/ownership codes with meanings; the full list of 2-letter state codes, specifically the codes for Odisha, Chhattisgarh, Uttarakhand, Telangana, Ladakh, and Dadra & Nagar Haveli / Daman & Diu; any official source cited (e.g., MCA); and whether the page says CIN changes on listing, state move, or type conversion. Quote exactly where possible.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://cleartax.in/s/cin-corporate-identification-number · 11:29:34</summary>

**url:** `https://cleartax.in/s/cin-corporate-identification-number`

**prompt:**

```text
Extract verbatim: CIN length and position-by-position meaning; the full list of the 3-letter company type/ownership codes with meanings; the full list of 2-letter state codes, specifically the codes for Odisha, Chhattisgarh, Uttarakhand, Telangana, Ladakh, and Dadra & Nagar Haveli / Daman & Diu; any official source cited (e.g., MCA); and whether the page says CIN changes on listing, state move, or type conversion. Quote exactly where possible.
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://org-id.guide/list/IN-MCA · 11:29:35</summary>

**url:** `https://org-id.guide/list/IN-MCA`

**prompt:**

```text
Extract verbatim: CIN length and position-by-position meaning; the full list of the 3-letter company type/ownership codes with meanings; the full list of 2-letter state codes, specifically the codes for Odisha, Chhattisgarh, Uttarakhand, Telangana, Ladakh, and Dadra & Nagar Haveli / Daman & Diu; any official source cited (e.g., MCA); and whether the page says CIN changes on listing, state move, or type conversion. Quote exactly where possible.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://www.ujjivansfb.bank.in/banking-blogs/banking-services/cin-number-format-decode-example · 11:29:36</summary>

**url:** `https://www.ujjivansfb.bank.in/banking-blogs/banking-services/cin-number-format-decode-example`

**prompt:**

```text
Extract verbatim: CIN length and position-by-position meaning; the full list of the 3-letter company type/ownership codes with meanings; the full list of 2-letter state codes, specifically the codes for Odisha, Chhattisgarh, Uttarakhand, Telangana, Ladakh, and Dadra & Nagar Haveli / Daman & Diu; any official source cited (e.g., MCA); and whether the page says CIN changes on listing, state move, or type conversion. Quote exactly where possible.
```

</details>

<details>
<summary>Output of tool call 1 · 11:29:47</summary>

```text
Fetched https://en.wikipedia.org/wiki/Corporate_Identification_Number from a non-preapproved source (HTTP 200 OK, text/html, 12082 characters).
<fetched-web-content>
 Corporate Identification Number - Wikipedia                         

[Jump to content](#bodyContent)

 Main menu

Main menu

move to sidebar hide

Navigation

*   [Main page](/wiki/Main_Page "Visit the main page [z]")
*   [Contents](/wiki/Wikipedia:Contents "Guides to browsing Wikipedia")
*   [Current events](/wiki/Portal:Current_events "Articles related to current events")
*   [Random article](/wiki/Special:Random "Visit a randomly selected article [x]")
*   [About Wikipedia](/wiki/Wikipedia:About "Learn about Wikipedia and how it works")
*   [Contact us](//en.wikipedia.org/wiki/Wikipedia:Contact_us "How to contact Wikipedia")

Contribute

*   [Help](/wiki/Help:Contents "Guidance on how to use and edit Wikipedia")
*   [Learn to edit](/wiki/Help:Introduction "Learn how to edit Wikipedia")
*   [Community portal](/wiki/Wikipedia:Community_portal "The hub for editors")
*   [Recent changes](/wiki/Special:RecentChanges "A list of recent changes to Wikipedia [r]")
*   [Upload file](/wiki/Wikipedia:File_upload_wizard "Add images or other media for use on Wikipedia")
*   [Special pages](/wiki/Special:SpecialPages "A list of all special pages [q]")

  [![](/static/images/icons/enwiki-25.svg) ![Wikipedia](/static/images/mobile/copyright/wikipedia-wordmark-en-25.svg) ![The Free Encyclopedia](/static/images/mobile/copyright/wikipedia-tagline-en-25.svg)](/wiki/Main_Page)

[Search](/wiki/Special:Search "Search Wikipedia [f]")

Search

 Appearance

*   [Donate](https://donate.wikimedia.org/?wmf_source=donate&wmf_medium=sidebar&wmf_campaign=en.wikipedia.org&uselang=en)
*   [Create account](/w/index.php?title=Special:CreateAccount&returnto=Corporate+Identification+Number "You are encouraged to create an account and log in; however, it is not mandatory")
*   [Log in](/w/index.php?title=Special:UserLogin&returnto=Corporate+Identification+Number "You're encouraged to log in; however, it's not mandatory. [o]")

 Personal tools

*   [Donate](https://donate.wikimedia.org/?wmf_source=donate&wmf_medium=sidebar&wmf_campaign=en.wikipedia.org&uselang=en)
*   [Create account](/w/index.php?title=Special:CreateAccount&returnto=Corporate+Identification+Number "You are encouraged to create an account and log in; however, it is not mandatory")
*   [Log in](/w/index.php?title=Special:UserLogin&returnto=Corporate+Identification+Number "You're encouraged to log in; however, it's not mandatory. [o]")

Contents
--------

move to sidebar hide

*   [
    
    (Top)
    
    ](#)
*   [
    
    1 Structure
    
    ](#Structure)
    
*   [
    
    2 Importance
    
    ](#Importance)
    
*   [
    
    3 References
    
    ](#References)
    

 Toggle the table of contents

Corporate Identification Number
===============================

 Add languages

[Add links](https://www.wikidata.org/wiki/Special:EntityPage/Q108945507#sitelinks-wikipedia "Add interlanguage links")

*   [Article](/wiki/Corporate_Identification_Number "View the content page [c]")
*   [Talk](/wiki/Talk:Corporate_Identification_Number "Discuss improvements to the content page [t]")

 English

*   [Read](/wiki/Corporate_Identification_Number)
*   [Edit](/w/index.php?title=Corporate_Identification_Number&action=edit "Edit the source code of this page [e]")
*   [View history](/w/index.php?title=Corporate_Identification_Number&action=history "Past revisions of this page [h]")
*   [Save](# "Add this page to your saved items")

 Tools

Tools

move to sidebar hide

Actions

*   [Read](/wiki/Corporate_Identification_Number)
*   [Edit](/w/index.php?title=Corporate_Identification_Number&action=edit "Edit the source code of this page [e]")
*   [View history](/w/index.php?title=Corporate_Identification_Number&action=history "Past revisions of this page [h]")
*   [Save](# "Add this page to your saved items")

General

*   [What links here](/wiki/Special:WhatLinksHere/Corporate_Identification_Number "List of all English Wikipedia pages containing links to this page [j]")
*   [Related changes](/wiki/Special:RecentChangesLinked/Corporate_Identification_Number "Recent changes in pages linked from this page [k]")
*   [Upload file](//en.wikipedia.org/wiki/Wikipedia:File_Upload_Wizard "Upload files [u]")
*   [Permanent link](/w/index.php?title=Corporate_Identification_Number&oldid=1269339893 "Permanent link to this revision of this page")
*   [Page information](/w/index.php?title=Corporate_Identification_Number&action=info "More information about this page")
*   [Cite this page](/w/index.php?title=Special:CiteThisPage&page=Corporate_Identification_Number&id=1269339893&wpFormIdentifier=titleform "Information on how to cite this page")
*   [Get shortened URL](/w/index.php?title=Special:UrlShortener&url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FCorporate_Identification_Number)
*   [Switch to legacy parser](/w/index.php?title=Corporate_Identification_Number&useparsoid=0)

Print/export

*   [Download as PDF](/w/index.php?title=Special:DownloadAsPdf&page=Corporate_Identification_Number&action=show-download-screen "Download this page as a PDF file")
*   [Printable version](javascript:print\(\); "Printable version of this page [p]")

In other projects

*   [Wikidata item](https://www.wikidata.org/wiki/Special:EntityPage/Q108945507 "Structured data on this page hosted by Wikidata [g]")

Appearance

move to sidebar hide

From Wikipedia, the free encyclopedia

Company identifier in India

 

[![](//thumb.wikimedia.org/wikipedia/en/thumb/6/6c/Wiki_letter_w.svg/40px-Wiki_letter_w.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail)](https://en.wikipedia.org/wiki/File:Wiki_letter_w.svg)

This article **is an [orphan](https://en.wikipedia.org/wiki/Wikipedia:Orphan "Wikipedia:Orphan"), as no other articles [link to it](https://en.wikipedia.org/w/index.php?title=Special:WhatLinksHere&target=Corporate_Identification_Number&namespace=0)**. Please [introduce links](https://en.wikipedia.org/wiki/Help:Link "Help:Link") to this page from [related articles](https://en.wikipedia.org/w/index.php?title=Special%3ASearch&redirs=1&search=Corporate+Identification+Number&fulltext=Search&ns0=1&title=Special%3ASearch&advanced=1&fulltext=Corporate+Identification+Number). _(November 2023)_

 

Corporate Identification Number

| Acronym | CIN |
| Organisation | [Ministry of Corporate Affairs](https://en.wikipedia.org/wiki/Ministry_of_Corporate_Affairs "Ministry of Corporate Affairs"), India |
| No. of digits | 21 |
| Example | L01631KA2010PTC096843 |

A **Corporate Identification Number** (**CIN**) is a 21-digit [alpha-numeric](https://en.wikipedia.org/wiki/Alphanumericals "Alphanumericals") code issued to companies incorporated in India. CIN[\[1\]](#cite_note-1)[\[2\]](#cite_note-2)[\[3\]](#cite_note-3) is unique identification number that is given by [Registrar of Companies](https://en.wikipedia.org/wiki/Registrar_of_Companies_\(India\) "Registrar of Companies (India)") (ROC) of various states under the [Ministry of Corporate Affairs](https://en.wikipedia.org/wiki/Ministry_of_Corporate_Affairs "Ministry of Corporate Affairs") (MCA). CINs are assigned to companies registered in India by the ROC located in states across the nation.

Structure
---------

\[[edit](/w/index.php?title=Corporate_Identification_Number&action=edit&section=1 "Edit section: Structure")\]

CIN have 21 alpha-numeric characters. CIN can be broken down in six sections. Example of CIN issued by ROC– L01631KA2010PTC096843

*   Section-1: The listing status
*   Section-2: The industry code
*   Section-3: The state code
*   Section-4: The year of incorporation
*   Section-5: The ownership
*   Section-6: The registration number

Importance
----------

\[[edit](/w/index.php?title=Corporate_Identification_Number&action=edit&section=2 "Edit section: Importance")\]

CIN is used for tracking all the aspects and activities of a [company](https://en.wikipedia.org/wiki/Company "Company") from its incorporation by the ROC and is required to be provided on all the transactions with the respective ROC.

References
----------

\[[edit](/w/index.php?title=Corporate_Identification_Number&action=edit&section=3 "Edit section: References")\]

1.  [↑](#cite_ref-1) ["corporate identification number: Latest News & Videos, Photos about corporate identification number"](https://economictimes.indiatimes.com/topic/corporate-identification-number). _The Economic Times_. p. 1. Retrieved 2023-11-26.
2.  [↑](#cite_ref-2) Suneja, Kirtika (2019-05-30). ["CIN mismatch doesn't mean companies don't exist, clarifies government"](https://economictimes.indiatimes.com/news/economy/indicators/government-says-missing-firms-in-mca-database-to-have-insignificant-impact-on-gdp/articleshow/69585409.cms). _The Economic Times_. [ISSN](https://en.wikipedia.org/wiki/ISSN_\(identifier\) "ISSN (identifier)") [0013-0389](https://search.worldcat.org/issn/0013-0389). Retrieved 2023-11-26.
3.  [↑](#cite_ref-3) ["Corporate Identity Number"](https://pib.gov.in/newsite/PrintRelease.aspx?relid=73930). _pib.gov.in_. Retrieved 2023-12-06.

  

Retrieved from "[https://en.wikipedia.org/w/index.php?title=Corporate\_Identification\_Number&oldid=1269339893](https://en.wikipedia.org/w/index.php?title=Corporate_Identification_Number&oldid=1269339893)"

[Categories](/wiki/Help:Category "Help:Category"):

*   [Law of India](/wiki/Category:Law_of_India "Category:Law of India")
*   [Companies of India](/wiki/Category:Companies_of_India "Category:Companies of India")
*   [Unique identifiers](/wiki/Category:Unique_identifiers "Category:Unique identifiers")

Hidden categories:

*   [Articles with short description](/wiki/Category:Articles_with_short_description "Category:Articles with short description")
*   [Short description matches Wikidata](/wiki/Category:Short_description_matches_Wikidata "Category:Short description matches Wikidata")
*   [Orphaned articles from November 2023](/wiki/Category:Orphaned_articles_from_November_2023 "Category:Orphaned articles from November 2023")
*   [All orphaned articles](/wiki/Category:All_orphaned_articles "Category:All orphaned articles")

*   This page was last edited on 14 January 2025, at 05:33 (UTC).
*   Page was rendered with [Parsoid](https://www.mediawiki.org/wiki/Special:MyLanguage/Parsoid "mw:Special:MyLanguage/Parsoid").
*   Text is available under the [Creative Commons Attribution-ShareAlike 4.0 License](https://en.wikipedia.org/wiki/Wikipedia:Text_of_the_Creative_Commons_Attribution-ShareAlike_4.0_International_License); additional terms may apply. By using this site, you agree to the [Terms of Use](https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Terms_of_Use) and [Privacy Policy](https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Privacy_policy). Wikipedia® is a registered trademark of the [Wikimedia Foundation, Inc.](https://wikimediafoundation.org/), a non-profit organization.

*   [Privacy policy](https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Privacy_policy)
*   [About Wikipedia](/wiki/Wikipedia:About)
*   [Disclaimers](/wiki/Wikipedia:General_disclaimer)
*   [Contact Wikipedia](//en.wikipedia.org/wiki/Wikipedia:Contact_us)
*   [Legal & safety contacts](https://foundation.wikimedia.org/wiki/Special:MyLanguage/Legal:Wikimedia_Foundation_Legal_and_Safety_Contact_Information)
*   [Code of Conduct](https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Universal_Code_of_Conduct)
*   [Developers](https://developer.wikimedia.org)
*   [Statistics](https://stats.wikimedia.org/#/en.wikipedia.org)
*   [Cookie statement](https://foundation.wikimedia.org/wiki/Special:MyLanguage/Policy:Cookie_statement)
*   [Mobile view](//en.wikipedia.org/w/index.php?title=Corporate_Identification_Number&mobileaction=toggle_view_mobile)

*   [![Wikimedia Foundation](/static/images/footer/wikimedia.svg)](https://www.wikimedia.org/)
*   [![Powered by MediaWiki](/w/resources/assets/mediawiki_compact.svg)](https://www.mediawiki.org/)

Search

Search

 Toggle the table of contents

Corporate Identification Number

[](#)[](#)[](#)[](#)[](#)[](#)[](#)

Add languages [Add topic](#)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 11:29:52</summary>

```text
The server returned HTTP 410 Gone.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

<details>
<summary>Output of tool call 3 · 11:29:54</summary>

```text
Fetched https://org-id.guide/list/IN-MCA from a non-preapproved source (HTTP 200 OK, text/html, 4874 characters).
<fetched-web-content>
  org-id.guide - list locator (Alpha)        

[![](/static/org-id-logo.png)](/)

[_arrow\_back_Back to results](/results)

[About](/about)

[_launch_](http://www.mca.gov.in/)

Government of India, Ministry of Corporate Affairs (IN-MCA)
===========================================================

Description
-----------

Companies in India register with the Registrar of Companies in their state. While each Registrar of Companies maintains their own database, the Ministry of Corporate Affairs regulates the corporate sector and maintains a database of national company information.

Companies are issued with a 21-digit alphanumeric Corporate Identification Number (CIN), and Limited Liability Partnerships with a Limited Liability Partnership Identification Number (LLPIN). Both of these can be used with the IN-MCA prefix.

\*\*More information\*\*

"The Registrar of Companies (ROC) is an office under the Indian Ministry of Corporate Affairs that deals with administration of the Companies Act 1956 and Companies Act, 2013. There are currently 22 Registrars of Companies (ROC) operating from offices in all major states of India. Some states, such as Maharashtra and Tamil Nadu, have two ROCs each. Section 609 of the Companies Act, 1956 tasks the ROCs with the primary duty of registering companies and LLPs floated in the respective states and the union territories under their administration.

The Registrar of Company takes care of company registration (also known as incorporation) in India, completes reporting and regulation of companies and their directors and shareholders, and also oversees government reporting of various matters including the annual filling of various documents." \[1\]

\[1\] [https://en.wikipedia.org/wiki/Registrar\_of\_Companies,\_India](https://en.wikipedia.org/wiki/Registrar_of_Companies,_India)  

### Search options

An online search is available at [https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html). This is based on company or LLP name, local registration number, or CIN.

Bulk data is also available from Data.gov.in.

### Find and use identifiers

The online search requires you to choose what you are searching on (registration number; current or old Company/LLP name; inactive CIN). Searches also require completion of a CAPTCHA.

The identification number is given in the results table under the heading 'CIN / LLPIN'

To access bulk data, users can also go to [https://data.gov.in/search](https://data.gov.in/search) website and apply the filter for the Ministry of Corporate Affairs. Company data is then represented in a number of datasets. Users can click on the 'Company Master Data' box and will be presented with datasets for each Registrar of Companies.

These datasets can either be accessed through the API or downloaded as a CSV. If downloaded as a CSV, the identifier will be under the column header 'CORPORATE\_IDENTIFICATION\_NUMBER'

[Search the list here _launch_](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html)

How to use
----------

The code for this list is `IN-MCA`.

When you have located the organization you wish to identify in this list, you should either:

Enter it in an identifier database field prefixed with `IN-MCA`.

    IN-MCA-[ IDENTIFIER ]

Examples
--------

                
`IN-MCA-L24111UR1986PLC015895`
                
`IN-MCA-U01111UR1995PLC017979`
                
            

Alternatively, use it within a two-part identifier, with `IN-MCA` as the 'scheme', and the identifier you have located as the 'identifier' field.

*   Coverage: IN
    
*   Legal structure: company, company/partnership
    
*   List Type: primary
    
*   Open Corporates Link: [http://opencorporates.com/companies/in](http://opencorporates.com/companies/in)
    

You can suggest an edit to our information about this list by [posting an issue](https://github.com/org-id/register/issues/new) or [submitting a pull request](https://github.com/org-id/register/edit/main/lists/in/in-mca.json).

The [contributors handbook](http://docs.org-id.guide/en/latest/contribute/#proposing-a-correction-or-update) details how to propose changes to an existing list, and how you can request or propose a new list.

Built by [Open Data Services](http://opendataservices.coop/). The code for this site is available on Github: [org-ids](https://github.com/OpenDataServices/org-ids/). Licence: [AGPLv3](https://www.gnu.org/licenses/agpl-3.0.html). Report/View issues: [org-id issues](https://github.com/OpenDataServices/org-ids/issues). To contribute lists: [contributors handbook](http://docs.org-id.guide/en/latest). [Terms & Conditions](/terms). Running version [7c07d6d](https://github.com/OpenDataServices/org-ids/tree/7c07d6d).
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 4 · 11:29:54</summary>

```text
The server returned HTTP 403 Forbidden.

The response body was not retrieved. If this URL requires authentication, use an authenticated tool (e.g. `gh` for GitHub, or an MCP-provided fetch tool) instead of WebFetch.
```

</details>

### Helper · 29 December 2026, 11:30:04 IST

None of the four pages gave the full decoding details you asked for. Only Wikipedia and org-id.guide returned content, and neither has the position-by-position lengths, the code tables, or the state-code list. Two pages failed permanently, so I did not retry them.

**Page status**
1. Wikipedia (https://en.wikipedia.org/wiki/Corporate_Identification_Number): HTTP 200, read.
2. ClearTax (https://cleartax.in/s/cin-corporate-identification-number): HTTP 410 Gone. Not read. Resending will fail the same way.
3. org-id.guide (https://org-id.guide/list/IN-MCA): HTTP 200, read.
4. Ujjivan SFB (https://www.ujjivansfb.bank.in/banking-blogs/banking-services/cin-number-format-decode-example): HTTP 403 Forbidden. Not read. Resending will fail the same way.

**CIN length**
- Wikipedia: "CIN have 21 alpha-numeric characters." Its infobox says "No. of digits | 21."
- org-id.guide: "Companies are issued with a 21-digit alphanumeric Corporate Identification Number (CIN)."

**Position-by-position meaning**
- Wikipedia names six sections, in order, but gives no character positions or lengths: "Section-1: The listing status", "Section-2: The industry code", "Section-3: The state code", "Section-4: The year of incorporation", "Section-5: The ownership", "Section-6: The registration number."
- org-id.guide gives no breakdown.

**3-letter company type/ownership codes and meanings:** Not provided by either readable page.

**2-letter state codes:** Not provided by either readable page. Neither page gives the codes for Odisha, Chhattisgarh, Uttarakhand, Telangana, Ladakh, or Dadra & Nagar Haveli / Daman & Diu.
- org-id.guide gives two examples, `L24111UR1986PLC015895` and `U01111UR1995PLC017979`, which both contain "UR". The page does not say what UR means. Any mapping of UR to a state would be my inference, not something the page states.

**Official source cited**
- Wikipedia cites news and PIB sources: The Economic Times topic page, an Economic Times article from 2019 on CIN mismatches, and a PIB release (https://pib.gov.in/newsite/PrintRelease.aspx?relid=73930). It does not cite the MCA for the code tables.
- org-id.guide cites the Ministry of Corporate Affairs (http://www.mca.gov.in/) and the MCA CIN search page (https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html). It also cites Wikipedia's Registrar of Companies article. I did not fetch the MCA pages, since they are linked from a page I read and the instruction limits me to a few pages.

**CIN changes on listing, state move, or type conversion**
- Neither readable page says whether a CIN changes on listing, state move, or conversion. Wikipedia says only that CIN "is used for tracking all the aspects and activities of a company from its incorporation" and must be given "on all the transactions with the respective ROC."

**Where the pages disagree**
- No substantive disagreement between the two readable pages. Both say 21 characters and both describe alphanumeric codes.
- They differ in the example CIN each uses, which is expected, not a conflict.
- Wikipedia names the Registrar of Companies as the issuer, and org-id.guide says each state has its own Registrar of Companies. These are consistent.
- Two pages (ClearTax and Ujjivan) were unavailable, so I could not check them for disagreement.

**What would close the gaps:** the official MCA CIN documentation, or the ClearTax and Ujjivan pages through another route. I have not fetched any MCA document.
