# CIN Checker

Check many Indian company numbers (CINs) and LLP numbers (LLPINs) at once. Paste them one per line to see which are written correctly, exactly what is wrong with the others, and what each number tells you.

## Live Demo

### 👉 [cin-checker-inky.vercel.app](https://cin-checker-inky.vercel.app)

No sign-in needed. Press **Try an example**, then **Check**.

| Input | Result |
|---|---|
| `L17110MH1973PLC019786` | Valid format: Company, Listed, Maharashtra, 1973, Public limited company |
| `AAA-0565` | Valid format: LLP |
| `L17110MH1973PLC01978` | Invalid format: A CIN has 21 characters. This one has 20. |
| `AAA0565` | Invalid format: The hyphen is missing. Did you mean AAA-0565? |

> **"Valid format" means the number is written correctly.** It does not confirm that the company or LLP is registered or active. The app does not look anything up in a government register.

## Features

**Checking**

- Checks CINs and LLPINs together, up to 50,000 characters at a time
- Explains each mistake, including its position in a CIN, and suggests likely fixes, such as the number 0 instead of the letter O
- Reads the listing status, state, year of incorporation and company type from a valid CIN
- Warns about unknown state or company type codes and unlikely years, without marking the CIN invalid
- Says "Not known" or "Not available" instead of guessing. An LLPIN, for example, does not contain a state or year

**Working with long lists**

- Keeps the original line numbers and points out repeated entries
- Shows a summary and a "Needs attention" filter for errors and warnings
- Shows results 100 at a time
- Marks results as out of date when the text changes

**Using the page**

- Reveals invisible characters that are often copied along with a number
- Adapts to phones and laptops, and works with a keyboard
- All CIN and LLPIN validation happens locally in your browser. The identifiers you paste are not submitted to a backend or external API.

## Technologies Used

- **HTML, CSS and JavaScript** (ES modules), with no framework or build step
- **Node.js 24** for the local development server and the built-in test runner
- **Vercel** for hosting

The project has no third-party packages.

## How to Run Locally

You need [Git](https://git-scm.com/) and [Node.js 24](https://nodejs.org/).

```bash
git clone https://github.com/pratham26-sr/cin-checker.git
cd cin-checker
npm start
```

Then open http://localhost:3000. There is nothing to install and no configuration to add.

To run the automated tests:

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
│       └── results.js      Wording, summary and filter
├── scripts/
│   └── dev-server.js       Local development server
├── tests/                  Automated tests
├── docs/
│   ├── research.md         Where the rules come from, with sources
│   ├── requirements.md     What the app must do
│   └── architecture.md     Design decisions
├── CLAUDE.md               Project instructions for the AI assistant
└── package.json            Project settings and commands
```

There is no backend: everything runs in the browser. The documents in `docs/` also describe an optional register lookup, which is not part of this app. It was built on the `hosting-test` branch, but not released, because in two tests the government data service answered only the first 10 of 25 numbers.

## Deployment

The site is hosted on [Vercel](https://vercel.com/), which is connected to this repository and deploys the `main` branch. It serves the files in `public/` as they are, with no build step.

## Disclaimer

An independent project made for the FileSure AI Builder Internship. Not an official FileSure or Ministry of Corporate Affairs service.
