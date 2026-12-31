# Project Setup Guidance

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 29 December 2026, 10:58:28 IST |
| Last updated | 29 December 2026, 14:35:06 IST |
| Messages | 16 from the user, 16 from ChatGPT |
| Conversation ID | `6b3344fc-2944-83e8-914f-c2b10744c53f` |

---

## 1. User · 29 December 2026, 10:58:49 IST

*[Image attached by the user: image.webp, 1920 × 1080. The picture itself is not in this file.]*

claude code setup for project, research is yet to made. tell what to do

<details>
<summary>ChatGPT's reasoning notes · 10:58:56</summary>

**Setting up the workspace**

I’m starting with organization, not coding. I’ll have Claude inspect the empty project, create folders and a `CLAUDE.md` with requirements, and preserve every AI conversation from the beginning.

</details>

<details>
<summary>ChatGPT's reasoning notes · 10:58:56</summary>



</details>

<details>
<summary>ChatGPT's reasoning notes · 10:58:56</summary>

**Reviewed FileSure assignment, CIN Checker deliverables, research plan, and Claude Code setup**

</details>

*Worked for 6s*

## 2. ChatGPT · 29 December 2026, 10:58:56 IST

Good. You're at the right starting point. Your `cin_checker` folder is open, and Claude Code is ready.

**Don't start coding yet.** We have three things to establish first:

1. Project context and instructions for Claude.
2. Research on CIN/LLPIN formats and validation rules.
3. Architecture and implementation plan.

Remember, this assignment is not just about building a working website. We also need to demonstrate that you can steer AI, understand its decisions, review its code, and build a proper software project.

Let's do this step by step.

# Step 1 — Set up the project workspace

Your folder is currently empty. That's fine.

We'll eventually have this structure:

```text
cin_checker/
│
├── ai-chats/
│   └── README.md
│
├── docs/
│   ├── research.md
│   ├── requirements.md
│   └── architecture.md
│
├── src/
│
├── public/
│
├── tests/
│
├── CLAUDE.md
├── README.md
└── .gitignore
```

Don't create everything manually. We'll ask Claude to establish the initial structure.

# Step 2 — Give Claude its project instructions

Open the Claude Code input at the bottom and paste this prompt.

<WritingBlock id="62831" variant="chat_message">We are starting a software project called CIN Checker.

I am building this project for the FileSure AI Builder Internship assignment.

## Project objective

Build a web application that accepts multiple CIN/LLPIN numbers (one per line) and validates them.

For each submitted identifier, the application should eventually report:

- Whether the identifier is valid.
- Exact validation errors, if invalid.
- Company/LLP name.
- Listed/unlisted status.
- State.
- Incorporation year.
- Company type.

The application must handle empty inputs, incorrect formats, long inputs, and multiple identifiers.

## Assignment deliverables

1. Publicly deployed working application.
2. Public GitHub repository.
3. Complete, unedited AI conversation logs inside an `ai-chats` directory.
4. Markdown documentation.
5. A 5–10 minute interview-style video explaining the project.

Deadline: 31 December 2026, 11:59 PM IST.

## My background

I am learning JavaScript and backend development. I am not an experienced software engineer.

I will use AI to help build this application, but I must understand the code, architecture, validation logic, and important technical decisions.

## Your role

Act as a senior software engineer and technical collaborator.

- Explain important technical decisions.
- Never assume I understand an unfamiliar concept.
- Avoid unnecessary complexity.
- Don't introduce technologies without explaining why.
- Prefer maintainable, modular code.
- Identify edge cases before implementation.
- Never invent CIN/LLPIN validation rules or company information.
- Clearly distinguish verified facts from assumptions.

## Working rules

We are currently in the initial setup and research phase.

DO NOT start implementing the application.

First, inspect the existing workspace and establish a clean project structure.

Create:
- CLAUDE.md containing the project context and working rules.
- docs/ directory for research, requirements and architecture.
- ai-chats/ directory for conversation records.
- src/, public/ and tests/ directories.
- A basic .gitignore.

Do not create application logic, UI, or placeholder implementations.

After setting up the structure, explain:
1. What you created.
2. Why each directory exists.
3. What we should do next.

Wait for my approval before proceeding to research.</WritingBlock>

# Step 3 — Understand what we're doing with research

Once Claude finishes the setup, we'll move to research.

This is an important part of the project. We cannot simply assume how a CIN or LLPIN is structured.

<box border radius="lg" gap={3} padding={3}>
  **Research checklist**

  <row align="center" gap={2}>
    <badge color="info">01</badge>
    **CIN structure**
  </row>
  Understand the different sections of a Corporate Identity Number, what each character represents, and its length.

  <divider color="subtle"/>
  <row align="center" gap={2}>
    <badge color="info">02</badge>
    **LLPIN structure**
  </row>
  Understand its format, length, and how it differs from CIN.

  <divider color="subtle"/>
  <row align="center" gap={2}>
    <badge color="info">03</badge>
    **Validation rules**
  </row>
  Identify which checks can be performed locally using JavaScript.

  <divider color="subtle"/>
  <row align="center" gap={2}>
    <badge color="info">04</badge>
    **Company information**
  </row>
  Investigate how to retrieve company name, listed status, state, incorporation year and company type.

  <divider color="subtle"/>
  <row align="center" gap={2}>
    <badge color="info">05</badge>
    **Data sources**
  </row>
  Investigate official MCA resources and whether reliable public data or APIs are available.
</box>

**Important distinction:** A CIN having the correct format doesn't automatically mean that it belongs to an existing registered company. We need to distinguish format validation from actual company existence verification.

# Step 4 — How we'll work with Claude

I want us to follow this workflow throughout the project.

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Research**

    Establish facts using authoritative sources. Record findings and references.
  </list-item>
  <list-item>
    **Requirements**

    Convert the assignment into specific functional and non-functional requirements.
  </list-item>
  <list-item>
    **Architecture**

    Decide frontend, backend, validation approach, data sources and application flow.
  </list-item>
  <list-item>
    **Implementation**

    Build one feature at a time. No giant prompts asking Claude to build everything.
  </list-item>
  <list-item>
    **Code review**

    Understand the generated code, identify mistakes and test edge cases.
  </list-item>
  <list-item>
    **Deployment**

    Deploy, test the public application and prepare documentation.
  </list-item>
  <list-item>
    **Submission**

    GitHub repository, AI chat records and interview video.
  </list-item>
</list>

# What I want you to do right now

<badge color="success">Current task</badge> 

1. Paste the Step 2 prompt into Claude Code.
2. Let it inspect and initialize the workspace.
3. Read its response.
4. Share its response or a screenshot with me.

**One important thing:** Keep the AI conversations unedited in `ai-chats`. We need to preserve the complete interactions for the assignment, not just successful prompts.

We'll work as a team: Claude helps us implement, I help you understand and review, and you make the technical decisions and learn to defend them.

Let's get the foundation right before writing a single line of application code.

<details>
<summary>Earlier conversations that ChatGPT referred to</summary>

- CIN Checker Assignment Summary

</details>

## 3. User · 29 December 2026, 11:04:10 IST

which model to use for this

## 4. ChatGPT · 29 December 2026, 11:04:11 IST

Use **Opus 5.6 – Medium** (the model currently selected in your screenshot).

For FileSure, I'd recommend:

| Task | Model |
|---|---|
| Project planning and architecture | Opus 5.6 |
| Research and technical decisions | Opus 5.6 |
| Complex implementation | Opus 5.6 |
| Debugging and code review | Opus 5.6 |
| Small edits and repetitive tasks | Sonnet (if available) |

**My recommendation:** Keep Opus 5.6 Medium as your default for now.

We're on a tight deadline, and correctness, reasoning and code quality matter more than saving a few seconds.

Also, don't enable automatic acceptance of edits. Review Claude's changes before accepting them.

## 5. User · 29 December 2026, 11:04:56 IST

*[Image attached by the user: image(1).webp, 1920 × 1080. The picture itself is not in this file.]*

which effort and which allow edits

## 6. ChatGPT · 29 December 2026, 11:04:58 IST

For this FileSure project, use these settings:

### 1. Effort
<badge color="success">Recommended: High</badge>

- Medium: Everyday tasks and straightforward edits.
- **High: Research, architecture, implementation and debugging.**
- Extra High: Complex problems where deeper reasoning is genuinely needed.

Keep **High** as your default. Use Extra High only when we encounter particularly difficult technical decisions.

### 2. Edit permission

<badge color="success">Recommended: Plan mode initially</badge>

| Mode | When to use |
|---|---|
| Manual | Asks before edits and most commands |
| Accept edits | Automatically edits files |
| **Plan** | Plans first, without making edits |
| Auto | Automatically decides what to execute |

**Our workflow:**

1. **Plan mode:** Research, architecture and feature planning.
2. **Manual mode:** When we want to inspect and approve individual changes.
3. **Accept edits:** When implementing a well-defined feature and we're comfortable reviewing changes afterward.

Avoid Auto for this project.

### Your current settings

- Model: Opus 5.6
- Effort: High
- Mode: Plan

**Now switch to Plan + High and submit the setup prompt.** We don't need Claude modifying files before we've agreed on the initial plan.

## 7. User · 29 December 2026, 11:08:01 IST

# CIN Checker: project structure setup

## Context

CIN Checker is a web app for the FileSure AI Builder Internship assignment. It will validate multiple CIN/LLPIN numbers and report details for each. This step only creates a clean structure and records the project rules. It adds no application logic, UI, placeholder code or dependencies.



**What I found:** the workspace is empty and is not a git repository. Git 2.51, Node 24.16 and npm 11.13 are installed. The GitHub CLI is not, and we don't need it.



**Time:** today is 29 Dec 2026 and the deadline is 31 Dec, 11:59 PM IST, so scope must stay small.

## What I will create
```
cin_checker/
├── CLAUDE.md
├── .gitignore
├── docs/.gitkeep
├── ai-chats/.gitkeep
├── src/.gitkeep
├── public/.gitkeep
└── tests/.gitkeep

```

`.gitkeep` is an empty file. Git does not track empty folders, so this keeps them in the repository until real files arrive.

| Directory   | Purpose                                                     |
| :---------- | :---------------------------------------------------------- |
| `docs/`     | Research with sources, requirements, architecture decisions |
| `ai-chats/` | Complete, unedited AI conversation logs (a deliverable)     |
| `src/`      | Application code, including validation logic                |
| `public/`   | Files sent to the browser as they are (HTML, CSS, images)   |
| `tests/`    | Automated tests, mainly for validation rules                |

### `CLAUDE.md`

Claude Code reads this file at the start of every session. It will contain:

1. **Objective**: the input format, the seven items to report per identifier, and the inputs to handle (empty, wrong format, long, multiple).
2. **Deliverables and deadline**: all five, as you listed them.
3. **About the developer**: learning JavaScript and backend development, and must be able to explain the code and decisions.
4. **Claude's role**: explain decisions and unfamiliar concepts, avoid complexity, justify each technology, keep code modular, identify edge cases first.
5. **Accuracy rules**: never invent validation rules or company data. Cite a source for each rule in `docs/`. Label statements as verified or assumed. Show unavailable data as unavailable.
6. **Workflow**: current phase (setup, then research), no application code yet, and your approval before each new phase.
7. **Directory guide**: the table above.

The tech stack will be marked "not decided".

### `.gitignore`

- `node_modules/`, `dist/`, `build/`, `coverage/`
- `.env` and `.env.*`, but not `.env.example`
- `*.log`, `.DS_Store`, `Thumbs.db`
- `.claude/settings.local.json`

It will not ignore `ai-chats/` or `*.jsonl`, because the chat logs must be committed.

## Not in this step

- No `package.json`, framework choice or dependencies: these depend on the research.
- No `git init`, commit or GitHub repository: I'll suggest these next, and do them only when you ask.

## Verification

- List all files and confirm they match the tree above.
- Confirm no code files exist and `CLAUDE.md` covers every point in your brief.

Then I'll explain what was created, why each directory exists and what comes next, and **stop for your approval before research**.

## To settle after setup

1. **Where company names come from.** This is the biggest unknown. I expect a name cannot be worked out from the identifier alone, so it would need an external data source. Research must confirm this and find a legitimate source.
2. **CIN and LLPIN may not carry the same information.** Research must confirm which fields each one provides.
3. **Chat logs will be public.** Claude Code saves this conversation as a `.jsonl` file in your user folder, outside the project. It includes your email address and Windows username. The assignment asks for unedited logs, so decide whether you are comfortable publishing that before we push.
4. **OneDrive.** The project is in a synced folder, and `node_modules` can make syncing slow or lock files. Moving it to somewhere like `C:\dev\cin_checker` before installing packages would avoid this.

<details>
<summary>ChatGPT's reasoning notes · 11:08:03</summary>

**Reviewing the project plan**

The plan looks complete and aligned with the assignment. I’m checking one important issue before implementation: unedited transcripts may contain secrets or personal data, so I’d preserve originals privately and avoid publishing anything sensitive.

</details>

*Worked for a couple of seconds*

## 8. ChatGPT · 29 December 2026, 11:08:03 IST

This is a good plan. Claude has understood the assignment and, importantly, hasn't jumped into coding.

I'd approve it with **two things to keep in mind**.

### 1. My review

<badge color="success">Approved</badge> Structure and approach are sensible.

| Area | My assessment |
|---|---|
| Directory structure | Good |
| CLAUDE.md instructions | Good |
| .gitignore | Good |
| No premature dependencies | Correct |
| No premature framework selection | Correct |
| Research questions | Important and well identified |
| Deadline awareness | Good |

Two observations:

- **AI chat privacy:** Don't publish conversation logs until we've checked whether they contain email addresses, usernames, API keys or other sensitive information. The unedited-log requirement makes this worth discussing before submission.
- **OneDrive:** We can move the project to `C:\dev\cin_checker` before installing dependencies. No need to interrupt setup for this right now.

### 2. What to do now

Your current mode is Plan. Claude has presented its plan, so we can let it execute the bounded setup task.

Change:

- Model: Opus 5.6
- Effort: High
- Mode: **Accept edits**

Then tell Claude:

<WritingBlock id="73182" variant="chat_message">The plan looks good. Proceed with the project structure setup exactly as described.

Follow these constraints:
1. Create only the files and directories listed in the plan.
2. Do not initialize Git.
3. Do not install dependencies.
4. Do not create application code or placeholder implementations.
5. Verify the final directory structure and inspect CLAUDE.md and .gitignore.
6. Report the exact files created and any deviations.

Stop after verification. Do not begin research.</WritingBlock>

### 3. What happens after setup?

Our next major task will be research, not coding.

I particularly want us to investigate the **MCA data source and company information retrieval** before choosing a technology stack.

With the December 31 deadline, we cannot afford to build around an API that doesn't exist or a validation assumption that turns out to be wrong.

**Send me Claude's setup result once it finishes.** I'll review it before we move to research.

## 9. User · 29 December 2026, 11:09:27 IST

accept edits manually or auto?

## 10. ChatGPT · 29 December 2026, 11:09:28 IST

Choose **Accept edits** (the mode in your screenshot).

It allows Claude to make the planned file changes without asking for each one.

For this setup task, that's fine because the changes are limited to creating folders and two configuration/documentation files.

**Don't choose Auto.**

We'll inspect Claude's changes after completion. For actual application development, we'll use Manual when we want tighter control over individual changes.

## 11. User · 29 December 2026, 11:10:36 IST

The screenshot shows Claude asking you to **approve its proposed plan** before proceeding.



There are three options:

1. **Yes, and use auto mode** – Approve the plan and let Claude execute the changes automatically without asking for approval at every step.
2. **Yes, and manually approve edits** – Approve the plan, but review and manually approve individual edits.
3. **No, keep planning** – Reject the current plan and continue discussing or refining it.

## 12. ChatGPT · 29 December 2026, 11:10:36 IST

Choose **2. Yes, and manually approve edits.**

For this project, I want you to develop the habit of reviewing AI-generated changes.

- Claude proposes a file creation or edit.
- You inspect what it's doing.
- You approve it.
- We review the result together.

This setup is small, so it won't take long.

**Don't choose option 1 yet.** We'll use auto mode only for clearly defined, low-risk repetitive tasks later.

## 13. User · 29 December 2026, 11:14:30 IST

\
The screenshot shows two notifications from Claude:



1\. **Autocompact update:** Claude is changing the default context compaction threshold from 1 million to 400,000 tokens to reduce usage and cost while maintaining quality for most tasks.



Available options:

- Apply (all models)
- Apply (Opus 5.6 only)
- Keep 1M

2\. **Saved project rules:** Claude confirms that your instructions have been saved in **`CLAUDE.md`**.



3\. **Next command:** Claude is waiting to execute:
**`run git init and start the research`**



**Current status:** Project rules are saved, and Git initialization and research are the next steps.

*Worked for a couple of seconds*

## 14. ChatGPT · 29 December 2026, 11:14:33 IST

Good. We're making progress. Here's what I recommend.

### 1. Autocompact setting

Choose **Apply (Opus 5.6 only)**.

Reason:
- It applies only to the model we're using for FileSure.
- It can help manage context and usage.
- We don't need to change settings for every model.

This is a preference, not a requirement for the project.

### 2. CLAUDE.md saved

<badge color="success">Good</badge>

This is important. Claude will use these project instructions in future sessions.

We'll verify its actual contents later.

### 3. Don't execute `git init and start the research` yet.

I want to keep these as separate phases.

First, tell Claude:

<WritingBlock id="58214" variant="chat_message">Before proceeding, please complete the setup verification.

1. Show the final directory tree.
2. Confirm CLAUDE.md contains all the agreed project rules.
3. Confirm .gitignore contains the agreed exclusions.
4. Confirm no application code, package.json or dependencies were created.
5. Confirm Git has not been initialized.

Do not run git init or start research yet.

Stop after reporting verification.</WritingBlock>

### 4. Our next steps

| Phase | Status |
|---|---|
| Project instructions | <badge color="success">Saved</badge> |
| Folder structure | Awaiting verification |
| Git initialization | Pending |
| CIN/LLPIN research | Pending |
| Requirements and architecture | Pending |
| Implementation | Not started |

**One important thing:** We have roughly two days until submission. We should prioritize discovering a reliable company-data source early. That is potentially the biggest technical risk in this assignment.

Send me Claude's verification report next.

## 15. User · 29 December 2026, 11:16:07 IST

All five checks pass. I changed nothing during this verification.

## 1. Final directory tree
```
cin_checker/
├── .gitignore
├── CLAUDE.md
├── ai-chats/
│   └── .gitkeep
├── docs/
│   └── .gitkeep
├── public/
│   └── .gitkeep
├── src/
│   └── .gitkeep
└── tests/
    └── .gitkeep

```

## 2. CLAUDE.md: confirmed

CLAUDE.md contains everything we agreed:

| Agreed content                                                           | Section             |
| ------------------------------------------------------------------------ | ------------------- |
| Input format, seven report items, inputs to handle                       | Objective           |
| Five deliverables and the deadline                                       | Deliverables        |
| Current phase, stack undecided, no application code yet                  | Current status      |
| Your background and need to understand the work                          | About the developer |
| All six role rules, such as explaining decisions and avoiding complexity | Claude's role       |
| No invented rules or data, sources required, verified vs. assumed        | Accuracy rules      |
| Your approval before each new phase                                      | Workflow            |
| Purpose of each directory                                                | Directory guide     |

I also added three small instructions that weren't in the approved plan:

- Never edit files in `ai-chats/`.
- Keep secrets in a `.env` file.
- Update the status section when the phase changes.

Tell me if you want any of them removed.

## 3. .gitignore: confirmed

.gitignore contains every agreed exclusion:

- **Packages and generated output:** `node_modules/`, `dist/`, `build/`, `coverage/`
- **Secrets and local settings:** `.env`, `.env.*` (with `.env.example` still allowed), `.claude/settings.local.json`
- **Logs and system files:** `*.log`, `.DS_Store`, `Thumbs.db`

`ai-chats/` is not excluded. However, the `*.log` rule applies in every folder, so save chat logs as `.jsonl`, `.md` or `.txt`. Git would silently skip a chat saved as `.log`.

## 4. No application code or dependencies: confirmed

There are no code files, `package.json`, `package-lock.json` or `node_modules`. The only files with content are `CLAUDE.md` and `.gitignore`.

## 5. Git not initialized: confirmed

There is no `.git` folder, and git reports that neither this folder nor any parent folder is a repository.



I've stopped here. Research and `git init` are both waiting for your approval.

## 16. ChatGPT · 29 December 2026, 11:16:08 IST

Excellent. The setup is clean, and Claude followed the instructions correctly.

<badge color="success">Setup phase complete</badge>

### 1. My review

I approve all three additional instructions:

- **Never edit `ai-chats/`:** Important for preserving original AI conversations.
- **Keep secrets in `.env`:** Good security practice.
- **Update project status:** Helps maintain continuity between Claude sessions.

One small observation: `.gitignore` correctly allows `.env.example`, which we'll use later to document required environment variables without exposing secrets.

### 2. What should we do next?

I recommend this order:

| Task | Decision |
|---|---|
| Project structure | Complete |
| Git initialization | Do next |
| CIN/LLPIN research | Immediately after |
| Requirements | After research |
| Architecture | After requirements |
| Coding | Only after architecture |

**Why initialize Git now?**

We want version history from the beginning. It will let us track changes and recover earlier versions if Claude makes a mistake.

### 3. Give Claude this instruction

<WritingBlock id="82461" variant="chat_message">The setup verification is approved.

The three additional instructions in CLAUDE.md are also approved. Keep them.

Now initialize a local Git repository in the current project directory.

Requirements:
1. Run git init.
2. Check git status.
3. Verify that CLAUDE.md, .gitignore and the project directories are visible to Git.
4. Do not create a commit yet.
5. Do not create a GitHub repository.
6. Do not start research or modify any existing files.

Report the result and stop.</WritingBlock>

Keep manual approval enabled.

### 4. What comes after Git?

We'll conduct focused research into:

1. Official CIN format and structure.
2. Official LLPIN format and structure.
3. MCA company master data and availability.
4. Whether company details can be retrieved legitimately.
5. What can be validated locally versus externally.

I want us to prioritize finding a reliable data source before deciding the technology stack.

**Our biggest objective:** Build something that genuinely works, rather than something that merely looks impressive.

Send me the Git initialization result.

## 17. User · 29 December 2026, 11:18:34 IST

The local Git repository is initialized, and Git can see every project file.

| Check                                             | Result                                                |
| ------------------------------------------------- | ----------------------------------------------------- |
| `git init`                                        | Created `.git/` in the project directory              |
| `git status`                                      | On branch `master`, no commits yet, 7 untracked files |
| `CLAUDE.md` and `.gitignore`                      | Both visible                                          |
| `ai-chats/`, `docs/`, `public/`, `src/`, `tests/` | All visible through their `.gitkeep` files            |
| Files wrongly ignored                             | None                                                  |
| Commits                                           | 0                                                     |
| GitHub repository or remote                       | None                                                  |
| Existing files                                    | Not modified                                          |

**"Untracked"** means Git can see a file but isn't recording its history yet. That is expected before a first commit: `git add` selects the files, then `git commit` saves a snapshot of them.



Two things to decide before the first commit:

1. **Branch name:** Git named the branch `master`, while GitHub uses `main` by default. I recommend renaming it with `git branch -m main`, which is simplest to do now.
2. **Your email address:** Git already has a name and email configured on this computer, and it records both in every commit. They will be visible to anyone once the repository is public. If you'd rather keep your email private, GitHub offers a "noreply" address you can use instead.

I've stopped here. The first commit and the research are waiting for your approval.

*Worked for a couple of seconds*

## 18. ChatGPT · 29 December 2026, 11:18:34 IST

Good. Git initialization is successful. We're ready to establish the first checkpoint of the project.

<badge color="success">Git initialized</badge>

### 1. Rename `master` to `main`

I agree with Claude. Rename it now:

```bash
git branch -m main
```

This is a local change and doesn't affect any files.

### 2. Check your Git email privacy

This is worth checking before your first commit.

Ask Claude to run:

```bash
git config user.name
git config user.email
```

If the email is your personal email and you intend to make the repository public, consider using your GitHub-provided noreply email.

You can find it under GitHub → Settings → Emails.

Don't share your email address here.

### 3. Make the first commit

After checking the email and renaming the branch, create the initial snapshot.

Give Claude:

<WritingBlock id="51942" variant="chat_message">Proceed with the following Git housekeeping:

1. Rename the current branch from master to main.
2. Show the configured Git username and email. Do not change them without my approval.
3. Wait for me to confirm the email configuration.
4. Once confirmed, stage the initial project files and create the first commit with message: "chore: initialize CIN Checker project structure".
5. Verify the commit and working tree status.

Do not create a GitHub repository or start research yet.</WritingBlock>

### 4. Then we start research

Our next phase is the most technically important one.

I want us to establish:
- What CIN and LLPIN actually encode.
- Which fields can be extracted from the identifiers.
- Which fields require an external database.
- Whether MCA provides an accessible, legitimate data source.
- Whether we can meet the assignment requirements without paid APIs.

**One rule:** No guessing, especially about MCA data and validation rules.

Let's finish the first commit, then dedicate our next session to research. <MemoryCite />

## 19. User · 29 December 2026, 11:20:47 IST

```bash
git config user.name
git config user.email
```

this is giving my name and email

## 20. ChatGPT · 29 December 2026, 11:20:48 IST

That's expected. Git uses these details to identify the author of every commit.

Since we're planning to make the GitHub repository public, let's protect your personal email.

### What I recommend

1. Open GitHub.
2. Go to **Settings → Emails**.
3. Find your GitHub-provided `noreply` email address.
4. Copy it.

Then ask Claude to configure it:

```bash
git config user.email "YOUR_NOREPLY_EMAIL"
```

This changes the email for this repository only if Claude runs the command with `--local` (or from this repository with local configuration).

**Keep your Git username as it is.**

After that, verify:

```bash
git config user.name
git config user.email
```

Once verified, tell me. We'll create the first commit.

## 21. User · 29 December 2026, 11:21:42 IST

why do we need to do this? i have made public repositories before with personal email

## 22. ChatGPT · 29 December 2026, 11:21:43 IST

You actually don't *need* to do this. It's optional.

Here's why I suggested it:

### What happens when you commit?

Git stores two identity fields with every commit:

- Author name
- Author email

When someone opens your public GitHub repository, they can inspect commit history and potentially see the email address associated with your commits.

### Is using your personal email dangerous?

Generally, no.

- Your email may become visible to anyone inspecting commit metadata.
- People could use it to send unsolicited emails or spam.
- It doesn't expose your GitHub password or give anyone access to your account.

### My recommendation

Since you've already made public repositories using your personal email, there's no technical reason to change it.

**Keep your existing Git configuration.**

Let's avoid unnecessary changes and proceed with the first commit.

Tell Claude to:

1. Rename `master` to `main`.
2. Stage all seven project files.
3. Create the initial commit:
   `chore: initialize CIN Checker project structure`
4. Verify the commit and working tree.

Then we'll begin research.

## 23. User · 29 December 2026, 11:22:42 IST

i renamed myself. give prompt after that

## 24. ChatGPT · 29 December 2026, 11:22:43 IST

Great. Since you've already renamed the branch to `main`, give Claude Code this prompt:

<WritingBlock id="63821" variant="chat_message">The branch has already been renamed to `main`, and I am keeping my existing Git username and email configuration.

Now create the initial Git commit.

1. Check that the current branch is `main`.
2. Check `git status`.
3. Stage all intended project files, including CLAUDE.md, .gitignore and all .gitkeep files.
4. Create a commit with this exact message:

   chore: initialize CIN Checker project structure

5. Verify the commit using `git log -1`.
6. Verify that the working tree is clean using `git status`.

Do not:
- Modify any existing files.
- Create a GitHub repository or remote.
- Install dependencies.
- Start research.

Report the results and stop. Wait for my approval before the research phase.</WritingBlock>

Keep **High effort + manual edit approval**.

Share Claude's result once the commit is complete.

## 25. User · 29 December 2026, 11:24:48 IST

The initial commit is created on `main`, and the working tree is clean.

| Check                     | Result                                                  |
| ------------------------- | ------------------------------------------------------- |
| Current branch            | `main`                                                  |
| Status before commit      | Only the 7 intended files, all untracked                |
| Staged and committed      | `CLAUDE.md`, `.gitignore` and all five `.gitkeep` files |
| Commit                    | `cdfe8ef`                                               |
| Message                   | `chore: initialize CIN Checker project structure`       |
| `git status` after commit | "nothing to commit, working tree clean"                 |
| Remotes                   | None                                                    |

- **Line-ending warning:** Git printed "LF will be replaced by CRLF" for `.gitignore` and `CLAUDE.md`. Windows and Linux mark the end of a line differently, and Git converts between the two. It's harmless, and the content of your files hasn't changed.
- **No AI credit in the commit:** I normally add a "Co-Authored-By: Claude" line to commit messages. I left it out because you asked for that exact message. Your AI use will still be documented through the logs in `ai-chats/`.

I've stopped here. The research phase is waiting for your approval.

*Worked for a couple of seconds*

## 26. ChatGPT · 29 December 2026, 11:24:49 IST

Excellent. Our first commit is complete.

<badge color="success">First commit created</badge>

**Commit:** `cdfe8ef`

Your project now has:
- A clean Git repository on `main`.
- All seven initial files committed.
- No accidental dependencies or application code.
- A clean working tree.

The LF/CRLF warning is harmless on Windows. We don't need to change anything because of it.

Also, leaving out Claude's co-author credit is fine. We'll preserve AI attribution through the required conversation logs.

## Next phase: Research

<badge color="info">Phase 2 — Ready to begin</badge>

Now we tackle the biggest uncertainty: **Where will the application get company information from?**

I want Claude to investigate this before we choose Node.js, a frontend framework, or any API.

### Give Claude this prompt

<WritingBlock id="84219" variant="chat_message">The initial Git commit is verified. I approve moving to the research phase.

We need to conduct focused technical research for CIN Checker.

IMPORTANT: Do not write application code, install dependencies, or choose a technology stack yet.

## Research objectives

### 1. CIN structure
Research the official structure of an Indian Corporate Identity Number (CIN).

Find:
- Character length.
- Meaning of each section.
- Company category/type encoding.
- Listing status encoding.
- State code.
- Incorporation year.
- Industry/activity code, if applicable.
- Official formatting and validation rules.

### 2. LLPIN structure
Research the official structure of an Indian Limited Liability Partnership Identification Number (LLPIN).

Find:
- Character length.
- Meaning of its components.
- Which information can be extracted.
- Which CIN fields do not apply to LLPIN.

### 3. MCA data sources — highest priority

Investigate how we can retrieve actual company information.

Find:
- Official MCA public resources.
- Whether company master data is publicly accessible.
- Whether an official API exists.
- Whether API access requires authentication, payment or registration.
- Whether bulk datasets are available.
- Whether third-party APIs provide this information.
- Their costs, limitations and reliability.

Do not assume that a website having company information means it provides a usable public API.

### 4. Validation versus verification

Clearly distinguish:
- Format validation.
- Structural validation.
- Actual company existence verification.
- Retrieval of company information.

Explain what is possible without an external data source.

### 5. Feasibility assessment

Given our deadline of 31 December 2026, identify the most practical implementation approach.

Consider:
- Reliability.
- Cost.
- Development time.
- Legal/access restrictions.
- Rate limits.
- Failure handling.

## Research standards

1. Prioritize official MCA and Government of India sources.
2. Use secondary sources only when official documentation is unavailable.
3. Provide direct source URLs and publication/update dates where available.
4. Never invent API endpoints, validation rules or data.
5. Label findings as VERIFIED, UNVERIFIED or ASSUMPTION.
6. Explicitly identify unanswered questions.
7. Distinguish what CIN and LLPIN can independently reveal from what requires database lookup.

## Deliverable

Create `docs/research.md`.

Organize it into:
1. Executive summary.
2. CIN structure.
3. LLPIN structure.
4. MCA data sources.
5. Validation versus verification.
6. Third-party alternatives.
7. Recommended approach.
8. Risks and unresolved questions.
9. Complete source references.

Keep the research focused. Our deadline is close, so avoid unrelated background information.

After completing the research:
- Summarize the important findings.
- Explain the recommended approach.
- Identify any assumptions.
- Do not modify CLAUDE.md.
- Do not implement anything.
- Do not commit the research file yet.

Stop and wait for my review.</WritingBlock>

### Settings

- Model: Opus 5.6
- Effort: High
- Approval: Manual

**One instruction for you:** Don't blindly accept Claude's research conclusions. In particular, if it claims an MCA API exists, we need to verify that the endpoint is real and accessible.

Once Claude produces `research.md`, share it with me. We'll review the findings before designing the application.

## 27. User · 29 December 2026, 11:27:09 IST

ok. right now we have not made a repository on github. when will we do that

## 28. ChatGPT · 29 December 2026, 11:27:10 IST

We'll create the GitHub repository **after completing the initial research review, before implementation begins.**

Here's the sequence I recommend:

| Step | Task | Status |
|---|---|---|
| 1 | Local project structure | <badge color="success">Done</badge> |
| 2 | Initialize Git and first commit | <badge color="success">Done</badge> |
| 3 | CIN/LLPIN and MCA research | <badge color="info">In progress</badge> |
| 4 | Review research and finalize requirements | Pending |
| 5 | Create public GitHub repository and push | Next |
| 6 | Architecture and implementation | Pending |
| 7 | Deployment and documentation | Pending |

### Why wait until after research?

We already have a local Git repository, so we're not losing version history.

Creating GitHub now versus after research makes little technical difference. But I'd prefer to have our initial research committed locally before publishing the repository.

### One important thing

The assignment requires complete AI conversation logs.

Before making the repository public, we'll:
- Check what Claude's `.jsonl` logs contain.
- Remove or protect sensitive information where permitted by the assignment.
- Preserve the original logs separately.

**My target: Create GitHub on December 29, after research review.** Don't postpone it until the last day.

## 29. User · 29 December 2026, 14:19:15 IST

I've finished the research and written it up in docs/research.md. It isn't committed, and I haven't changed `CLAUDE.md` or written any application code.

## Important findings

1. **A CIN describes itself, but an LLPIN doesn't.** A CIN contains listing status, state, year and company type. An LLPIN is only a reference number, such as `AAA-0001`.
2. **Neither contains the name or proves the entity exists.** Both need a register lookup.
3. **I found no official MCA API for looking up companies.** Recent guides say MCA's own search page now needs a login.
4. **The government's data.gov.in platform does have an API** for a copy of the MCA register, covering companies and LLPs. It needs a key, which is reported to be free.
5. **Published code lists are incomplete.** In about 1,800 real company records, Odisha's code changed from `OR` to `OD` around 2023, and new codes such as `UW` appeared in 2026. An unknown code should give a warning, not "invalid".
6. **FileSure sells its own MCA data API**, at ₹5 per lookup plus GST. It's worth mentioning in your video as a possible upgrade.

## Recommended approach

1. **Validate offline first.** This always works and gives the exact errors.
2. **Then look up valid identifiers** on data.gov.in through a small backend. The backend keeps the API key secret, because anyone can read code that runs in a browser.
3. **If the lookup fails,** still show everything the CIN reveals.

The register copy is a few months old, so the app must say "not found in this copy", never "does not exist".

## Assumptions and limits

- **Official pages:** MCA and data.gov.in blocked automated reading, so I couldn't read either site's pages directly. The report labels what is verified and what isn't.
- **Real records:** these came from a third-party copy of the government data. I'm assuming it is accurate.
- **data.gov.in API:** I confirmed it is running, but haven't made a successful lookup because that needs a key. Its rate limits are unknown.
- **Other candidates' work:** my searches showed what look like other submissions for this assignment. Some search summaries quoted them, but I didn't open them or use them as sources.

## What I need from you

1. **Register at [data.gov.in](https://www.data.gov.in/) today and generate an API key.** This is the biggest risk to the deadline, because names and LLP details depend on it. Don't paste the key into this chat, since these logs will be public. We'll put it in a `.env` file.
2. **Review the research,** especially the proposed validation rules in section 5 and the approach in section 7.

I've stopped here and will wait for your review.

<details>
<summary>ChatGPT's reasoning notes · 14:19:21</summary>



</details>

<details>
<summary>ChatGPT's reasoning notes · 14:19:32</summary>

**Reviewed FileSure assignment requirements and MCA data decisions**

</details>

*Worked for 22s*

## 30. ChatGPT · 29 December 2026, 14:19:27 IST

This is an important milestone. Claude has found a potentially workable solution to the biggest problem in CIN Checker: retrieving actual company information.

My initial assessment is **the proposed architecture is sensible, but we should not approve implementation just yet.**

There are three particularly important findings.

## 1. My assessment of the research

| Finding | Assessment |
|---|---|
| CIN contains extractable information | <badge color="success">Promising</badge> |
| LLPIN needs a register lookup | <badge color="success">Correct approach</badge> |
| data.gov.in provides MCA data | <badge color="warning">Needs verification</badge> |
| No official MCA API found | <badge color="warning">Not conclusive</badge> |
| Unknown state codes should warn | <badge color="success">Good design</badge> |
| FileSure API as a paid alternative | <badge color="info">Worth documenting</badge> |

One important distinction: not finding an official MCA API through automated research does not prove that no official API exists.

Likewise, finding a data.gov.in dataset does not automatically establish that its API provides all the fields we need.

## 2. The architecture I support

<box border radius="lg" padding={3} gap={2}>
  <box background="rgba(22,163,74,0.09)" radius="md" padding={3} align="center">
    **User input**

    CIN / LLPIN — multiple lines
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} align="center">
    **Frontend validation**

    Empty input, format, length, structure
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(59,130,246,0.09)" radius="md" padding={3} align="center">
    **Backend**

    Receives structurally valid identifiers
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box border radius="md" padding={3} align="center">
    **Government register lookup**

    data.gov.in API
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(22,163,74,0.09)" radius="md" padding={3} align="center">
    **Combined results**

    Extracted CIN information + retrieved company information + clear lookup status
  </box>
</box>

I particularly like the decision to keep offline validation separate from external verification.

That gives us a useful application even when the API is unavailable.

## 3. Important finding from my independent research

I checked the official government sources as well. There is one significant issue Claude needs to investigate before we commit to the data.gov.in approach.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **<Entity value="data.gov.in" category="software" disambig="Government of India Open Government Data platform"/>**
    <badge color="success">Official source</badge>
  </row>
  <Link ref="turn657731search0" title="Company Master Data — official catalog"/>

  The catalog confirms:
  - Ministry of Corporate Affairs is the contributor.
  - Company Master Data is available.
  - A Catalog API is listed.
  - The catalog advertises CIN, company name, status, class, category, registration date and registered state.
  <Cite refs={["turn657731search0","turn657731search3"]}/>
  <divider color="subtle"/>
  <badge color="warning">Critical data freshness issue</badge>
  **The underlying resource says its data is only up to 3 November 2023.**

  Although the catalog metadata says it was updated on 13 October 2026, that does not mean the underlying company records are current.
  <Cite refs={["turn657731search4","turn657731search15"]}/>
</box>

This matters enormously.

If we use that dataset, a company incorporated in 2025 or 2026 might not appear. We must not label it invalid simply because it isn't found.

There is also an official MCA help document describing company and LLP master-data lookup services. <Cite refs={["turn657731search42","turn657731search47"]}/>

And the current MCA Corporate Data Management portal exposes separate Company Master Details and LLP Master Details sections. <Cite refs={["turn657731search6"]}/>

**My conclusion:** We have evidence of official government data and lookup facilities, but we have not yet established a working, sufficiently current API for both CIN and LLPIN.

---

## 4. What I want changed in the research

Before implementation, I want five questions resolved:

1. **Dataset freshness:** Is the data.gov.in API returning the same November 2023 snapshot, or is there a newer resource?
2. **LLPIN coverage:** Is there a separate official dataset/API for LLP master data? Don't assume the company dataset covers LLPs.
3. **API access:** Can we successfully retrieve a record using an API key? What are the rate limits?
4. **Missing records:** How will we distinguish a genuinely unlisted record from a record missing in an outdated dataset?
5. **Field mapping:** Which source fields provide company type, listed status, state and incorporation year? Which are extracted from CIN versus retrieved?

## 5. What you should do now

**First: Register on data.gov.in.**

<Link url="https://www.data.gov.in/" title="Register on data.gov.in"/>

Try to obtain the API key. Keep it private; don't paste it into Claude's public conversation logs or here.

**Second: Ask Claude to investigate the freshness and LLPIN coverage issue.**

<WritingBlock id="39517" variant="chat_message">I have reviewed your research. Before approving the architecture, I need a supplementary investigation.

I independently found the official data.gov.in Company Master Data catalog and noticed an important discrepancy.

The catalog metadata says updated 13 October 2026, but the underlying resource notes that its data is only up to 3 November 2023.

Investigate the following:

1. Does the data.gov.in API return records newer than November 2023, or is this the same historical snapshot?
2. Is there a separate official LLP Master Data dataset and API?
3. What exact fields are returned by both resources?
4. Can we retrieve an individual record using the API key?
5. What happens when a CIN/LLPIN is absent from the dataset?
6. Are there documented API rate limits?
7. Compare data.gov.in with the current MCA Corporate Data Management portal.

Use official sources wherever possible.

Do not invent API endpoints or claim successful API access without testing it.

Update docs/research.md with a clearly separated supplementary findings section.

Do not implement application code or change the technology stack.

Stop after reporting your findings.</WritingBlock>

## 6. One thing I need from you

Please upload `docs/research.md` here.

I have your summary, but I haven't been able to inspect the actual document. I want to review the precise validation rules in section 5 and the recommended approach in section 7 before approving them.

**Our priority now:** Establish that the data source works for both CIN and LLPIN. Then we can finalize requirements, create the public GitHub repository and start building.

We have until 31 December. We need to be deliberate, but we also need to start implementation soon. <MemoryCite />

<details>
<summary>Earlier conversations that ChatGPT referred to</summary>

- CIN Checker Assignment Summary
- Project Setup Guidance

</details>

<details>
<summary>Web pages listed with this answer (20)</summary>

- Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/catalog/company-master-data>
- Catalog | Open Government Data (OGD) Platform India <https://data.gov.in/catalogs/?ministries=Ministry+of+Corporate+Affairs>
- Ministry of Corporate Affairs |Open Government Data (OGD) Platform India <https://data.gov.in/ministrydepartment/Ministry%20of%20Corporate%20Affairs>
- Registrars of Companies (RoC)-wise Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/resource/registrars-companies-roc-wise-company-master-data>
- CIN |Open Government Data (OGD) Platform India <https://data.gov.in/keywords/CIN>
- Company Master Data | Open Government Data (OGD) Platform India <https://data.gov.in/datasets_webservices/datasets/603037492>
- Company Master Data | Open Government Data (OGD) Platform India <https://delhi.data.gov.in/catalog/company-master-data>
- MCA21 Application - Online Help <https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=51>
- Find LLPIN <https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html>
- Find CIN <https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html>
- MCA21 Application - Online Help <https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf#page=24>
- Requester – Entity Locker API Specification <https://entity.digilocker.gov.in/assets/img/Requester%20-%20Entity%20Locker%20API%20Specification_28_11_24.pdf#page=17>
- CDM MCA | Corporate Data Management Portal – Ministry of Corporate Affairs, India <https://mcacdm.nic.in/company-master-details>
- Ministry of Corporate Affairs — Public Datasets & APIs | DataKhoj <https://datakhoj.in/ministries/ministry-of-corporate-affairs>
- Company Master Data — Resources & APIs | DataKhoj <https://datakhoj.in/catalog/company-master-data/ec58dab7-d891-4abb-936e-d5d274a6ce9b>
- Submit - Global Open Data Index: Survey <https://global.survey.okfn.org/submission/8a540b5c-7594-4911-a2a7-a40c6e950eab.html>
- Find CIN <https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html>
- Check Company/LLP Name <https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html>
- common-name/RESEARCH_MCA.md at feat/phase-6-deploy · Procoder1234556/common-name · GitHub <https://github.com/Procoder1234556/common-name/blob/feat/phase-6-deploy/RESEARCH_MCA.md>
- India company registry: MCA21 search and UBO access <https://www.asyaofficial.com/company-registries/india>

</details>

## 31. User · 29 December 2026, 14:27:08 IST

\# CIN Checker: research\
\
Research date: 29 December 2026. All links were accessed on this date.\
\
\## How to read this document\
\
\| Label | Meaning |\
\|---|---|\
\| \*\*VERIFIED\*\* | Seen directly in a legal text, a live system response, a provider's own page, or real register records |\
\| \*\*UNVERIFIED\*\* | Reported by secondary sources, or by search extracts of pages we could not open |\
\| \*\*ASSUMPTION\*\* | Our own reasoning, not yet confirmed |\
\
\*\*Limits of this research\*\*\
\
\- \`mca.gov.in\` and \`www.data.gov.in\` refused automated page access (HTTP 403). We did not try to bypass this, so no page on either site was read directly.\
\- \*\*The register sample.\*\* To check rules against real data, we retrieved 1,940 records: 1,792 companies, 146 LLPs and 2 foreign companies. They came from a public third-party mirror of the government dataset [S1]. Its records for FileSure and Swiggy use the same CINs that FileSure publishes [S2]. The sample was chosen by company name, so it is not random. It can prove that a code exists, but not that a code doesn't.\
\
\## 1. Executive summary\
\
1\. \*\*A CIN describes itself; an LLPIN does not.\*\* A CIN contains listing status, industry, state, year and company type. An LLPIN is only a reference number.\
2\. \*\*Neither contains a name, or proves that the entity exists.\*\* Both need a database lookup.\
3\. \*\*We found no official MCA API for company lookups.\*\* MCA's own search page now reportedly requires a login.\
4\. \*\*There is an official government API\*\*, on data.gov.in, for a monthly copy of the MCA register. It needs an API key, reported to be free. It covers companies and LLPs.\
5\. \*\*MCA has reportedly never published a CIN specification.\*\* Published state and type code lists are incomplete, and some contradict each other. An unknown code should therefore produce a \*\*warning, not an error\*\*.\
6\. \*\*Recommendation:\*\* validate offline first, then look up the register through the data.gov.in API from a small backend. If the lookup fails, still show everything the CIN reveals.\
\
\*\*Needed first:\*\* a data.gov.in API key. We have not yet made an authenticated call to that API.\
\
\## 2. CIN structure\
\
The Companies Act 2013, section 7(3), requires the Registrar to allot each company a corporate identity number as its "distinct identity" [S3]. The text we saw does not describe a format. One legal-tools site states that MCA "has not published a public specification of the CIN" [S4]. We found no official specification either.\
\
\### 2.1 Layout\
\
\*\*VERIFIED\*\* against the sample: all 1,792 company records fit this layout. Secondary sources agree on it [S4][S5][S6].\
\
Example: \`L17110MH1973PLC019786\` (Reliance Industries Limited)\
\
\| Position | Length | Content | Example | Meaning |\
\|---|---|---|---|---|\
\| 1 | 1 | Listing status | \`L\` | Listed |\
\| 2–6 | 5 digits | Industry (NIC) code | \`17110\` | Industry activity |\
\| 7–8 | 2 letters | State or registrar code | \`MH\` | Maharashtra |\
\| 9–12 | 4 digits | Year of incorporation | \`1973\` | 1973 |\
\| 13–15 | 3 letters | Company type | \`PLC\` | Public limited |\
\| 16–21 | 6 digits | Registration number | \`019786\` | Issued by the registrar |\
\
Total length: \*\*21 characters\*\*. As a pattern: \`^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$\`\
\
No source describes a check digit (a final digit calculated from the others to catch typing mistakes). A mistyped CIN can therefore still look valid.\
\
\### 2.2 Listing status\
\
\`L\` means listed and \`U\` means unlisted. \*\*VERIFIED:\*\* this matched the register's own listing field in all 1,792 company records, though only 15 of those were listed.\
\
\### 2.3 State code\
\
\*\*VERIFIED\*\* in the sample, by comparing each code with the state in the same record:\
\
\| Code | State / UT | Code | State / UT | Code | State / UT |\
\|---|---|---|---|---|---|\
\| AN | Andaman & Nicobar | HR | Haryana | NL | Nagaland |\
\| AP | Andhra Pradesh | JH | Jharkhand | OR, \*\*OD\*\* | Odisha |\
\| AR | Arunachal Pradesh | JK | Jammu & Kashmir | PB | Punjab |\
\| AS | Assam | KA | Karnataka | PY | Puducherry |\
\| BR | Bihar | KL | Kerala | RJ | Rajasthan |\
\| CH | Chandigarh | LD | Lakshadweep | TG, \*\*TS\*\* | Telangana |\
\| DD | Daman & Diu | LH | Ladakh | TN, \*\*TZ\*\* | Tamil Nadu |\
\| DL, \*\*DC\*\* | Delhi | MH, \*\*PN, MR, ME\*\* | Maharashtra | TR | Tripura |\
\| DN | Dadra & Nagar Haveli | ML | Meghalaya | UP, \*\*UW\*\* | Uttar Pradesh |\
\| GA | Goa | MN | Manipur | UR, \*\*UT\*\* | Uttarakhand |\
\| GJ | Gujarat | MP | Madhya Pradesh | WB, \*\*WR\*\* | West Bengal |\
\| HP | Himachal Pradesh | MZ | Mizoram | | |\
\
Three findings affect the design:\
\
\- \*\*Some codes changed around 2023.\*\* In the sample, \`OR\`, \`TG\` and \`UR\` appear only up to 2022 or 2023, and \`OD\`, \`TS\` and \`UT\` only from 2023. Both old and new codes must be accepted.\
\- \*\*Some codes stand for a registrar office, not a state.\*\* \`PN\` (Pune) and \`TZ\` (Coimbatore) are long-standing. \`DC\`, \`UW\`, \`MR\`, \`ME\` and \`WR\` appear only in 2026 records. A secondary source counted seven such codes (these five plus \`PN\` and \`TZ\`) in 26% of new CINs in October 2026 [S7]. \*\*The percentage is UNVERIFIED.\*\*\
\- \*\*Some published lists are out of date.\*\* One checked in October 2026 omits \`OD\`, \`TS\`, \`UT\` and the registrar codes [S4].\
\
\*\*Unresolved:\*\* Chhattisgarh is \`CT\` in one list [S4] and \`CG\` in another [S6]. Sikkim is \`SK\` in both. Neither state's companies appeared in our sample.\
\
\### 2.4 Company type code\
\
\| Code | Meaning | Status |\
\|---|---|---|\
\| PTC | Private limited company | VERIFIED |\
\| PLC | Public limited company | VERIFIED |\
\| OPC | One Person Company | VERIFIED |\
\| NPL | Not-for-profit (Section 8) company | Code VERIFIED; meaning from [S5][S8] |\
\| GOI | Union government company | VERIFIED |\
\| SGC | State government company | VERIFIED |\
\| FTC | Private subsidiary of a foreign company | VERIFIED |\
\| GAP | Guarantee and association company, public | VERIFIED |\
\| GAT | Guarantee and association company, private | VERIFIED |\
\| ULT | Private company, unlimited liability | VERIFIED (1 record) |\
\| ULL | Public company, unlimited liability | UNVERIFIED [S5][S8] |\
\| FLC | Financial lease company, public | UNVERIFIED; sources conflict [S5][S8][S9] |\
\| PLN | Not in any list we read. All 3 examples are public "Nidhi" companies | Code VERIFIED; meaning ASSUMPTION |\
\
\`PLN\` shows that published type lists are incomplete too.\
\
The type code does not always match the register. A few \`PTC\` companies are recorded as public, and one \`PLC\` as private. When register data is available, it should take priority.\
\
\### 2.5 Year\
\
The year matched the registration date in all but two of the 1,792 company records. One of the two has an obvious placeholder date (\`1111-11-11\`). The other is a real difference: the CIN says 2006 and the register says 2008. The oldest CIN year in the sample is 1905.\
\
\### 2.6 Industry code\
\
The five digits are described as a National Industrial Classification (NIC) code [S5]. The assignment does not ask for industry, so we recommend checking only that it is five digits. The register shows no NIC code for Reliance ("NA").\
\
\### 2.7 A CIN can change\
\
\*\*UNVERIFIED:\*\* secondary sources say a CIN changes when a company lists or delists, moves state, changes its main activity or converts to another type [S5][S8]. An old CIN could therefore be well formed but missing from the current register.\
\
\## 3. LLPIN structure\
\
The LLP Rules 2009, rule 3(2), require LLPs to quote their LLPIN on forms (\*\*UNVERIFIED\*\*, seen only in a search extract). We found no official format definition.\
\
\*\*Format: three letters, a hyphen, four digits\*\*, for example \`AAA-0001\`. As a pattern: \`^[A-Z]{3}-[0-9]{4}$\`\
\
\*\*VERIFIED:\*\* all 146 LLPs in the sample fit. That is 7 letters and digits, or 8 characters with the hyphen, which explains why sources quote both lengths [S2][S5].\
\
The parts have no documented meaning. Secondary sources agree that an LLPIN does not show state, year or industry [S9][S10].\
\
\### What each identifier reveals\
\
\| Required field | From the CIN alone | From the LLPIN alone | In the register: company | In the register: LLP |\
\|---|---|---|---|---|\
\| Format validity | Yes | Yes | n/a | n/a |\
\| Name | \*\*No\*\* | \*\*No\*\* | Yes | Yes |\
\| Listed/unlisted | Yes | No | Yes | Empty: show "Not applicable" |\
\| State | Yes, if the code is known | No | Yes | Yes |\
\| Incorporation year | Yes | No | Yes, full date | Yes, full date |\
\| Company type | Yes, if the code is known | Only that it is an LLP | Yes | Empty: show "LLP" |\
\
\*\*VERIFIED\*\* for LLPs: all 146 had a state and a registration date, and none had a listing status, class or category.\
\
\## 4. MCA data sources\
\
\| Source | Official? | Access | Usable by our app? |\
\|---|---|---|---|\
\| MCA portal, "View Company/LLP Master Data" | Yes | Reported to need a login | No |\
\| MCA lookup API | n/a | None found | No |\
\| MCA data portal export (\`mcacdm.nic.in\`) | Yes | CSV after a captcha, reportedly no login | No, manual only |\
\| \*\*data.gov.in API\*\* | \*\*Yes\*\* | \*\*API key\*\* | \*\*Yes\*\* |\
\| data.gov.in bulk file | Yes | Download | Possible, but 3.7 million rows |\
\
\### 4.1 MCA portal\
\
\*\*UNVERIFIED:\*\* older guides say the search is public with a captcha. Two recent guides say it now needs a login: one verified in November 2026 [S11], and one checked on 19 December 2026 [S12]. Either way, the page is built for people. Automating it would mean bypassing a login or captcha, which we should not do.\
\
\### 4.2 data.gov.in API (recommended)\
\
The dataset is "Registrars of Companies (RoC)-wise Company Master Data", published on the Government of India's open data platform [S13].\
\
\| Question | Finding | Status |\
\|---|---|---|\
\| Is the API running? | Yes. Without a key it returned HTTP 400, "Authorization field missing" | VERIFIED |\
\| Endpoint | \`https\://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a\` | Host VERIFIED; dataset ID from [S14] |\
\| Search by CIN | \`filters[CIN]=\<value>\`, exact match only | UNVERIFIED [S14] |\
\| Key | Register at data.gov.in, then "My Account" | UNVERIFIED [S14] |\
\| Cost | Reported free | UNVERIFIED |\
\| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |\
\| Size | 3,738,720 records, last updated 13 October 2026 | VERIFIED through the mirror [S1] |\
\| Includes LLPs? | Yes, with the LLPIN stored in the CIN field | VERIFIED through the mirror [S1] |\
\| Licence | Government Open Data License – India. Commercial and other use allowed, with attribution | UNVERIFIED [S15] |\
\
Reported fields we need [S14]\: \`CIN\`, \`CompanyName\`, \`Listingstatus\`, \`CompanyStateCode\`, \`CompanyRegistrationdate_date\`, \`CompanyClass\`, \`CompanyCategory\`, \`CompanySubCategory\`, \`CompanyStatus\`.\
\
\*\*Main limitation: it is not live.\*\* The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. \*\*"Not found" must never be shown as "does not exist".\*\*\
\
The data also contains old names and errors, such as "orissa", "chattisgarh" and the date \`1111-11-11\`. State names need tidying before display.\
\
\## 5. Validation versus verification\
\
\| Level | Question | Example failure | External data? |\
\|---|---|---|---|\
\| 1. Format | Right length and right kind of character in each position? | 20 characters; a letter in the year | No |\
\| 2. Structure | Do the parts make sense? | Year 2089; unknown state code | No |\
\| 3. Existence | Does the register contain it? | Well formed, but no record | \*\*Yes\*\* |\
\| 4. Retrieval | What does the register say about it? | Name, state, date | \*\*Yes\*\* |\
\
\*\*Without external data\*\* we can do levels 1 and 2. For a CIN, we can also show listing status, state, year and type.\
\
\*\*Without external data we cannot\*\* show any name, confirm that any entity exists, or show an LLP's state or year.\
\
\`U99999MH2020PTC999999\` shows the difference. It passes levels 1 and 2, but the register mirror has no such record.\
\
\### Proposed validation rules\
\
\| Check | Result if it fails | Basis |\
\|---|---|---|\
\| Not empty | Skip blank lines; error if there is no input at all | Assignment |\
\| CIN is 21 characters | Error | 2.1 |\
\| Position 1 is \`L\` or \`U\` | Error | 2.2 |\
\| Positions 2–6, 9–12 and 16–21 are digits | Error, naming the part | 2.1 |\
\| Positions 7–8 and 13–15 are letters | Error, naming the part | 2.1 |\
\| Year is not in the future | Error | ASSUMPTION (logical) |\
\| State code is known | \*\*Warning\*\* | 2.3 |\
\| Type code is known | \*\*Warning\*\* | 2.4 |\
\| LLPIN is \`AAA-1234\` | Error | 3 |\
\
Edge cases to settle in the requirements: lowercase input, spaces around or inside an identifier, an LLPIN without its hyphen, duplicates, very long lines, a limit on identifiers per request, and lookalikes such as the letter \`O\` for zero. Foreign company numbers such as \`F06315\` also exist and are outside the assignment.\
\
\## 6. Third-party alternatives\
\
Prices are the providers' own claims, seen on 29 December 2026.\
\
\| Provider | Cost | Notes |\
\|---|---|---|\
\| \*\*FileSure API\*\* [S2] | ₹5 per lookup plus 18% GST | Companies and LLPs, "refreshed daily". Free test keys work only for a fixed list of samples |\
\| Business Graph [S16] | 20 free calls a day, then US$0.10 | Claims CIN and LLPIN support |\
\| Surepass [S17] | Not published | Access through a sales team |\
\| Sandbox [S18] | 14-day trial; no prices readable | Company data not on its current product list |\
\| Apify tools [S19][S20] | About US$1.50–50 per 1,000 records | Mostly resell the data.gov.in dataset; prices sometimes conflict |\
\| Public mirror [S1] | Free, no key, 100 requests per 15 minutes | One person's project with no guarantee. Useful for research, not as a dependency |\
\
\*\*FileSure set this assignment and sells an MCA data API.\*\* Its data is fresher than data.gov.in, so it is a natural upgrade to mention in the video. Its terms promise no uptime or accuracy guarantee. You could ask FileSure whether candidates may have access, but the project should not depend on the answer.\
\
\## 7. Recommended approach\
\
\*\*Validate offline first, then enrich from data.gov.in through a small backend.\*\*\
\
\`\`\`\
Browser  ->  our backend  ->  1. validate and decode (always works)\
&#x20;                             2\. look up valid identifiers (data.gov.in)\
&#x20;                         <-  combined result for each identifier\
\`\`\`\
\
\*\*Why a backend is needed:\*\* the API needs a secret key. Anything in browser code can be read by anyone, so the key must stay on a server.\
\
\| Consideration | Assessment |\
\|---|---|\
\| Reliability | Validation never depends on the network. Lookups may fail, so each needs a time limit |\
\| Cost | Nothing expected |\
\| Development time | Fits the deadline: one input, one page, no database or accounts |\
\| Legal | Open licence with attribution. No scraping and no captcha bypass |\
\| Rate limits | Unknown, so look up valid identifiers only, remove duplicates, run a few at a time and cap the batch size |\
\
\### Results shown to the user\
\
\| Situation | What we show |\
\|---|---|\
\| Format errors | "Invalid", with each exact error. No lookup |\
\| Valid and found | "Valid format, found in register", with all fields |\
\| Valid, not found | "Valid format, not found in the register copy dated …", with details decoded from the CIN |\
\| Lookup failed | "Valid format, register unavailable", with details decoded from the CIN |\
\
Each value should show whether it came from the \*\*register\*\* or was \*\*decoded from the CIN\*\*. If the two disagree, prefer the register. The exception is an impossible register date, where the CIN year should be used.\
\
\### Rejected options\
\
\- \*\*Validation only:\*\* cannot provide names, or any LLP details.\
\- \*\*Scraping MCA or company-listing websites:\*\* fragile, with legal and access risks.\
\- \*\*Hosting the full dataset ourselves:\*\* 3.7 million rows need a database and import process, too much for the time left.\
\- \*\*A paid API as the main source:\*\* adds cost, and a public demo could drain the balance.\
\
\## 8. Risks and unresolved questions\
\
\| Risk | Impact | Response |\
\|---|---|---|\
\| \*\*data.gov.in key is delayed or refused\*\* | No names or LLP details | Register today; test it before building the lookup |\
\| API is slow or down during review | Missing names | Time limit, clear message, decoded details still shown |\
\| API blocks our hosting provider's servers | Works locally, fails when deployed | Deploy a small test early |\
\| Data is months old | New companies "not found" | Careful wording, show the data date |\
\| New state or type codes appear | Real CINs questioned | Warn, never reject |\
\| Deadline is 31 December | Incomplete submission | Keep scope small; leave time for the video, documentation and logs |\
\
\*\*Unanswered questions\*\*\
\
1\. Does our own data.gov.in key work, and do the live field names match section 4.2?\
2\. What are the rate limits?\
3\. Can one request search several CINs? If not, each identifier needs its own request.\
4\. Is Chhattisgarh \`CT\`, \`CG\` or both? Is Sikkim \`SK\`?\
5\. What do \`PLN\` and \`FLC\` officially mean?\
6\. Which notification introduced the 2026 registrar codes? Secondary sources disagree.\
\
Questions 1–4 can be answered in minutes once we have a key.\
\
\*\*Assumptions\*\*\
\
\- The mirror accurately reflects the data.gov.in dataset.\
\- CINs with a future year are invalid.\
\- The API's free access and licence are as secondary sources describe.\
\- Traffic will be low, as this is a demonstration.\
\
\## 9. Source references\
\
"n/a" means no date was visible.\
\
\| Ref | Source | Type | Date |\
\|---|---|---|---|\
\| S1 | [India Company Master API]\(https\://india-company-master-api.vercel.app/meta) and its [code]\(https\://github.com/shrinivas-sn/india-company-master-api) | Third-party mirror of government data | Data: 13 Oct 2026 |\
\| S2 | FileSure API: [home]\(https\://api.filesure.in/), [pricing]\(https\://api.filesure.in/pricing.html), [data]\(https\://api.filesure.in/data.html), [terms]\(https\://api.filesure.in/legal/terms.html) | Provider | Data page: 10 Aug 2026; terms: 3 Jun 2026 |\
\| S3 | [Companies Act 2013, section 7]\(https\://www.advocatekhoj.com/library/bareacts/companies2013/7.php) (read as a search extract). [Official PDF]\(https\://www.mca.gov.in/Ministry/pdf/CompaniesAct2013.pdf) not accessible to us | Reproduced law | In force 1 Apr 2014 |\
\| S4 | [OFIN Legal: CIN & LLPIN lookup]\(https\://ofinlegal.com/tools-calculators/cin-llpin-lookup/) | Secondary | 20 Oct 2026 |\
\| S5 | [IncorpX: CIN format explained]\(https\://www.incorpx.io/blog/cin-number-format-meaning-explained) | Secondary | 27 Oct 2026 |\
\| S6 | [CS Pratik: state codes and CIN format]\(https\://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) (partly read through a summary) | Secondary | n/a |\
\| S7 | [DEV Community: companies registered in October 2026]\(https\://dev.to/datadaemon/how-many-companies-were-registered-in-india-in-october-2026-17622-new-companies-by-state-type-2h9b) | Secondary, by a data seller | 30 Oct 2026, updated 27 Dec 2026 |\
\| S8 | [TaxGuru: understanding CIN]\(https\://taxguru.in/company-law/understanding-corporate-identification-number-cin.html) | Secondary | 2 Mar 2025 |\
\| S9 | [CorpIntel: LLPIN, CIN and FCRN]\(https\://corpintel.io/blog/llpin-cin-fcrn-identifier-differences) | Secondary | 8 Apr 2026, updated 14 Oct 2026 |\
\| S10 | [IncorpX: LLPIN]\(https\://www.incorpx.io/blog/llpin-llp-identification-number) | Secondary | 25 Dec 2026 |\
\| S11 | [Corp Law Updates: MCA master data guide]\(https\://www.corplawupdates.in/updates/mca-master-data-company-check-guide) | Secondary | 25 Nov 2026 |\
\| S12 | [Vaaya: MCA master data]\(https\://vaaya.ai/blog/mca-master-data) | Secondary, by a data seller | 8 Dec 2026, updated 19 Dec 2026 |\
\| S13 | [data.gov.in: RoC-wise Company Master Data]\(https\://www.data.gov.in/resource/registrars-companies-roc-wise-company-master-data) (page not accessible to us; seen as a search extract) | \*\*Official\*\* | n/a |\
\| S14 | [mca-company-lookup-poc]\(https\://github.com/retiredbatmanforsale/mca-company-lookup-poc) | Developer example | n/a |\
\| S15 | [Government Open Data License – India]\(https\://www.data.gov.in/government-open-data-license-india) (page not accessible to us; terms seen in search extracts) | \*\*Official\*\* | Feb 2017 |\
\| S16 | [SalaryBox: Business Graph API]\(https\://salarybox.in/blog/company-data-api-for-india-add-gst-and-mca-lookups-to-your-app-for-free/) | Provider | 24 Dec 2026 |\
\| S17 | [Surepass: MCA Data API]\(https\://surepass.io/faq/what-is-the-mca-data-api/) | Provider | n/a |\
\| S18 | Sandbox: [subscription]\(https\://developer.sandbox.co.in/docs/subscription), [pricing]\(https\://sandbox.co.in/pricing) | Provider | n/a |\
\| S19 | [Apify: civicdataforge]\(https\://apify.com/civicdataforge/india-company-registry) | Provider | Price from 29 Dec 2026 |\
\| S20 | [Apify: nexgendata]\(https\://apify.com/nexgendata/ogd-india-companies-registry) | Provider | n/a |\

<details>
<summary>ChatGPT's reasoning notes · 14:27:11</summary>

**Reviewing validation claims**

I’m checking the document’s factual and implementation assumptions, especially CIN/LLPIN regexes, government-data references, future-year validation, and the proposed workflow. I’ll distinguish confirmed rules from recommendations needing official-source verification.

**Reviewed validation claims**

</details>

<details>
<summary>ChatGPT's reasoning notes · 14:27:12</summary>

**Searched 12 websites**

</details>

*Worked for 4s*

## 32. ChatGPT · 29 December 2026, 14:27:12 IST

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
