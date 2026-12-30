# CIN Checker

Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you. It can also look up valid numbers in a copy of the government register. **That part is not on the live site yet.**

## Live Demo

### 👉 [cin-checker-inky.vercel.app](https://cin-checker-inky.vercel.app)

No sign-in needed. Press **Try an example**, then **Check**. The live site checks the format only:

| Input | Result |
|---|---|
| `L17110MH1973PLC019786` | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
| `AAA-0565` | Valid format: LLP |
| `L17110MH1973PLC01978` | Invalid format: A CIN has 21 characters. This one has 20. |
| `AAA0565` | Invalid format: The hyphen is missing. Did you mean AAA-0565? |

> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The [register lookup](#register-lookup) is a separate answer, and it never makes a number valid or invalid.

## Features

**Checking**

- Checks CINs and LLPINs together, up to 50,000 characters at a time
- Explains each mistake, including its position in a CIN, and suggests likely fixes, such as the number 0 instead of the letter O
- Reads the listing status, state, year of incorporation and company type from a valid CIN
- Warns about unknown state or company type codes and unlikely years, without marking the CIN invalid
- Says "Not known" or "Not available" instead of guessing. An LLPIN, for example, does not contain a state or year

**Looking up the register** (not on the live site yet)

- Adds the name and status of up to 25 different valid numbers per check, the class of a company, and the state and year of an LLP
- Shows the format results at once, without waiting for the register
- Labels every detail "From register" or "Decoded from CIN"
- When the two differ on listing, state or year, shows the register's value first and the CIN's in a note
- Keeps "not found", "could not be retrieved" and "not checked" apart

**Working with long lists**

- Keeps the original line numbers and points out repeated entries
- Shows a summary and a "Needs attention" filter for errors and warnings
- Shows results 100 at a time
- Marks results as out of date when the text changes

**Using the page**

- Reveals invisible characters that are often copied along with a number
- Adapts to phones and laptops, and works with a keyboard
- Checks the format in your browser. Only valid numbers are sent on for the lookup (see [Privacy](#privacy))

## Register Lookup

> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.

The details come from the Company Master Data of the Ministry of Corporate Affairs, published on [data.gov.in](https://www.data.gov.in/).

1. Your browser checks every line and shows the format results.
2. It sends up to 25 different valid numbers to this app's own backend, `/api/lookup`.
3. The backend checks them again, adds the secret API key and asks data.gov.in about each one. It asks about at most 3 at a time, and starts each request at least half a second after the one before. So 25 numbers take about 12.5 seconds if the answers are quick.
4. The page adds the answers to the results.

Each valid number gets one of four answers:

| Answer | Meaning | Name and status |
|---|---|---|
| Found | The register copy has a record | Shown. A detail that the record does not have says "Not available" |
| Not found | The register copy has no record. **This does not mean that the company or LLP does not exist** | "Not available" |
| Could not be retrieved | The lookup failed, so we do not know | "Not available" |
| Not checked | It came after the first 25, so nobody asked the register | "Not checked" |

**Where a company's details come from:**

- **Listing, state and year** come from the register when it has them. If the CIN says something else, a note gives the CIN's value. If the register has no usable value, the CIN's is shown.
- **Company type** is decoded from the CIN. The register's own class, such as Private or Public, is shown beside it. They are different things: a not-for-profit company can have the class Private.
- **A registration date that is impossible, in the future or before 1850** is never shown. The year then comes from the CIN, and the page says so.

**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds, even if some numbers still have no answer. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.

**While a lookup is running,** the Check button is off until you change the text. If you change it and check again, the page sends only new numbers, not those already being looked up. If there is no reply after 35 seconds, the page says so and lets you go on. A reply that comes later is still shown.

### Limits of the data

- It is a dated copy, not the live register. When checked on 29 December 2026, its newest registration was from 5 August 2026. That is not the date when the copy was published, and a newer copy may exist.
- Some records are missing. It appears to have no Chhattisgarh companies, for example.
- A status is as old as the copy, so it may have changed since.
- All visitors share one API key, so heavy use can make lookups unavailable for a while. The half second between requests applies to each check, not to all visitors together. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.

For anything important, check with the [Ministry of Corporate Affairs](https://www.mca.gov.in/).

### Privacy

This describes the version with the lookup. The live site sends nothing you paste.

- Everything you paste is checked in your browser. Text that is not a valid CIN or LLPIN never leaves it.
- Up to 25 different valid numbers per check go to this app's backend on Vercel, and from there to data.gov.in. Both services may keep their own records of requests.
- The app itself does not store the numbers or write them to its logs. The page remembers the answers only until you close or reload it.

## Technologies Used

- **HTML, CSS and JavaScript** (ES modules), with no framework or build step
- **Node.js 24** for the backend function, the local development server and the built-in test runner
- **Vercel** for hosting

The project has no third-party packages.

## How to Run Locally

You need [Git](https://git-scm.com/) and [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/pratham26-sr/cin-checker.git
cd cin-checker
npm start
```

Then open http://localhost:3000. There is nothing to install.

Checking the format needs no setup. **To look up names as well,** you need an API key from [data.gov.in](https://www.data.gov.in/). Create a file named `.env` in the project folder with this line, then restart the app:

```
DATA_GOV_IN_API_KEY=your-key-here
```

Git ignores `.env`. Never commit the key or put it in the code. Without a key, the page still works and says that registration information could not be retrieved.

To run the automated tests, which use pretend register answers and need no key:

```bash
npm test
```

## Project Structure

```
cin-checker/
├── public/                 The website
│   ├── index.html          Page structure
│   ├── styles.css          Design
│   └── js/
│       ├── app.js          Connects the page to the code below
│       ├── list.js         Splits the text into lines, finds repeats, applies limits
│       ├── identifiers.js  CIN and LLPIN rules
│       ├── codes.js        State and company type codes
│       ├── lookup.js       Asks the backend about the register
│       └── results.js      Wording, summary and filter
├── api/
│   ├── lookup.js           Backend function: checks the request, returns the answers
│   └── hosting-check.js    Temporary connection test, to be removed
├── src/
│   └── register.js         Talks to data.gov.in: time limits, retry, stopping
├── scripts/
│   └── dev-server.js       Local development server
├── tests/                  Automated tests
├── docs/
│   ├── research.md         Where the rules come from, with sources
│   ├── requirements.md     What the app must do
│   └── architecture.md     Design decisions
├── CLAUDE.md               Project instructions for the AI assistant
├── package.json            Project settings and commands
└── vercel.json             Hosting region and time limits
```

## Deployment

The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.

**The register lookup is not deployed yet.** When it is, `api/lookup.js` will run as a backend function in Vercel's Mumbai region.

| Environment | Address | Lookup |
|---|---|---|
| Production | The live site, from the `main` branch | Not there. It needs the code on `main`, and its own `DATA_GOV_IN_API_KEY` in Vercel's Production settings. Without the key, the page would work, but every lookup would fail |
| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |

A new or changed key takes effect on the next deployment.

## Disclaimer

An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.
