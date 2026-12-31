# CIN Checker Assignment Summary

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 28 December 2026, 23:34:59 IST |
| Last updated | 29 December 2026, 10:31:37 IST |
| Messages | 8 from the user, 8 from ChatGPT |
| Conversation ID | `6b32a4cb-2ca8-83ee-8746-8116fcdda144` |

---

## 1. User · 28 December 2026, 23:35:51 IST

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





got the project before date

*Worked for a couple of seconds*

## 2. ChatGPT · 28 December 2026, 23:35:52 IST

This is it! You've received the actual **FileSure AI Builder take-home assignment**. And we have the deadline: **31 December, 11:59 PM IST.**

First, congratulations on getting this opportunity. Now let's approach it seriously.

I've gone through the entire brief. Here's what I want you to understand.

## 1. What you're actually building

<box border radius="lg" gap={3} padding={3}>
  <row align="center" justify="between">
    **CIN Checker**
    <badge color="success">Take-home project</badge>
  </row>
  <AsyncImage query="modern professional SaaS company verification dashboard clean white navy blue interface corporate identity number checker" aspectRatio="16:9" width="100%"/>
  A professional web application where users paste multiple Indian company CINs and LLPINs and receive structured validation results.

  **Example input:**
  ```text
  L17110MH1973PLC019786
  AAA-1234
  INVALID123
  ```

  **Expected output:**

  - Validity status with exact error explanations.
  - Company or LLP identification.
  - Listed/unlisted status.
  - State.
  - Incorporation year.
  - Company classification.
</box>

## 2. How FileSure will evaluate you

| Assessment | Weight |
|---|---:|
| AI steering | 35 |
| System architecture | 20 |
| Functionality | 20 |
| Presentation | 15 |
| Design | 10 |

Notice something important: **55% of the evaluation is AI steering and architecture.**

They aren't expecting you to independently write every line of JavaScript.

They want to see whether you can:
- Give AI clear instructions.
- Understand the code AI generates.
- Identify incorrect assumptions.
- Test edge cases.
- Make architectural decisions.
- Correct AI when it gets things wrong.

This connects directly to what we've been practising with your To-Do application and Claude-generated code reviews.

## 3. Our approach

I suggest dividing this into five stages.

<list connector="solid" marker="number" gap={2}>
  <list-item>
    **Research and understand the formats**

    Understand the 21-character CIN structure, LLPIN structure, state codes, company classifications and validation rules.
  </list-item>
  <list-item>
    **Plan the architecture**

    Decide how input processing, validation, classification and result rendering will work.
  </list-item>
  <list-item>
    **Build the application using AI**

    Use Claude or ChatGPT as your coding assistant. We'll review the generated code rather than blindly accepting it.
  </list-item>
  <list-item>
    **Test and polish**

    Test valid inputs, invalid inputs, duplicate entries, empty input, unusual characters and large lists. Make the interface responsive.
  </list-item>
  <list-item>
    **Deploy and prepare submission**

    GitHub repository, live deployment, complete AI chat exports and interview demonstration video.
  </list-item>
</list>

## 4. Three things I want us to prioritise

1. **Correctness over appearance.** A beautiful checker that incorrectly validates CINs will fail.
2. **Understanding over speed.** You should be able to explain every important part of the application during the interview.
3. **Honest AI documentation.** Preserve your actual conversations, including mistakes, corrections and iterations. Don't manufacture a perfect-looking AI workflow.

## 5. Our deadline

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **Submission deadline**
    <badge color="warning">31 December</badge>
  </row>
  <title size="2xl" color="default" tabularNums>3 days</title>
  <text color="secondary" size="xs">Calendar days remaining as of 28 December.</text>
  <divider color="subtle"/>
  - 28 Dec: Research and architecture.
  - 29 Dec: Core functionality and testing.
  - 30 Dec: UI, edge cases and deployment.
  - 31 Dec: Final checks, video and submission.
</box>

---

**One thing I want to establish before we start:**

I don't want to simply build this application for you. I want us to build something that you can confidently defend in a 30-minute live interview, including making changes with AI.

You already have some experience with JavaScript DOM manipulation and reviewing AI-generated code. We'll build on that instead of treating you as someone who knows nothing.

**Let's make this your strongest project so far.**

## 3. User · 28 December 2026, 23:42:04 IST

i will build using claude pro

## 4. ChatGPT · 28 December 2026, 23:42:04 IST

Perfect. We'll use **Claude Pro as the primary coding assistant** for the CIN Checker.

I'll take a different role: your **technical mentor and independent code reviewer**.

### How we'll work

| Claude Pro | Me |
|---|---|
| Generate code | Review generated code |
| Help build features | Explain the underlying JavaScript |
| Suggest architecture | Challenge architectural decisions |
| Debug errors | Help you understand why they occurred |
| Improve UI | Review usability and edge cases |

### Our rules for this project

1. Never blindly accept Claude's code, even if it works.
2. Don't ask Claude to build the entire application in one prompt.
3. Build feature by feature.
4. Understand important JavaScript concepts as they appear.
5. Test Claude's output independently.
6. Preserve the complete AI conversation history for submission.

### One important thing

Since AI steering carries 35 points, don't hide the mistakes Claude makes.

If Claude suggests something incorrect, challenge it. Ask for clarification, verify its claims and make it correct. That's exactly the skill FileSure wants to evaluate.

### Let's begin with the foundation.

Before opening Claude, I want you to research and understand the CIN and LLPIN formats.

**Your first task:** Find out how the 21 characters of a CIN are divided and what each section represents.

Don't ask Claude to build anything yet. We should understand the problem before asking AI to solve it.

We'll take it one step at a time.

## 5. User · 28 December 2026, 23:45:25 IST

its 11:45pm, i am sleepy

## 6. ChatGPT · 28 December 2026, 23:45:25 IST

Then close everything and sleep. Don't start the project tonight.

You have three days, and starting tired will only lead to rushed decisions and confusion.

Tomorrow we'll begin with:
1. Understanding the CIN and LLPIN formats.
2. Researching the validation rules.
3. Planning the application architecture.
4. Setting up Claude Pro for the project.

**One request:** Don't let the excitement of getting this assignment turn into pressure to sacrifice sleep.

Good night. We'll build this properly tomorrow. ❤️

## 7. User · 28 December 2026, 23:45:53 IST

should i build this whole day

## 8. ChatGPT · 28 December 2026, 23:45:54 IST

Yes, I would dedicate most of tomorrow to FileSure, but **not the entire day sitting in front of Claude.**

This opportunity deserves priority because:
- It's directly relevant to your backend/SDE career.
- The project is an actual assessment, not just a tutorial exercise.
- You have a chance to demonstrate how you work with AI.
- The deadline is December 31.

### My suggested schedule for tomorrow

| Time | Activity |
|---|---|
| 8:00–9:30 AM | CIN/LLPIN research |
| 9:30–10:00 AM | Break |
| 10:00–12:00 PM | Architecture and planning |
| 12:00–1:00 PM | Lunch |
| 1:00–3:30 PM | Build core functionality with Claude |
| 3:30–4:00 PM | Break |
| 4:00–6:00 PM | Code review and testing |
| 6:00 PM onwards | Gym, dinner and rest |

That's approximately 7 hours of focused work.

### What about DSA and JavaScript?

For these three days:
- FileSure gets priority.
- Keep DSA to 30–45 minutes if possible.
- Pause your regular JavaScript course temporarily.

Remember, FileSure itself will be a JavaScript learning experience.

**My biggest advice:** Don't measure tomorrow by how many lines of code Claude generates. Measure it by how much of the application you understand and how many decisions you can defend.

Now seriously, sleep. Tomorrow is project day. ❤️

## 9. User · 28 December 2026, 23:47:28 IST

should i buy claude pro now

<details>
<summary>ChatGPT's reasoning notes · 23:47:30</summary>

**Searched 3 websites**

</details>

*Worked for a couple of seconds*

## 10. ChatGPT · 28 December 2026, 23:47:29 IST

**Yes. I'd buy Claude Pro now**, provided the subscription cost is comfortable for you.

Here's why:

1. You have only three days to complete the FileSure assignment.
2. You've already decided to use Claude as your primary coding assistant.
3. You'll need multiple rounds of code generation, debugging, reviewing and UI improvements.
4. Claude Pro should give you more room to work than relying on the free tier's usage limits.

I think it's a reasonable one-month expense for this opportunity.

A few precautions:

- Buy the **monthly Pro plan**, not an annual commitment.
- Don't buy Max. Pro should be a sensible starting point.
- Use Sonnet for regular development and Opus for difficult architecture or debugging when needed.
- Check the actual INR price and taxes at checkout.
- Set a reminder to review/cancel before the next billing date if you only need it for this project.

Anthropic's latest models are available on paid plans. <Cite refs={["turn549552search3","turn549552search6"]}/>

Official website: <Link url="https://claude.ai/upgrade" title="Claude Pro subscription"/>

**My recommendation: Buy it, get some sleep, and start fresh tomorrow.** Don't spend tonight experimenting with AI tools!

<details>
<summary>Web pages listed with this answer (14)</summary>

- Higher usage limits and a SpaceX compute deal \ Anthropic <https://www.anthropic.com/news/higher-limits-spacex?_bhlid=5574cb0f97aec7e5cd8e524fa7aa47230bcac306>
- Higher usage limits and a SpaceX compute deal \ Anthropic <https://www.anthropic.com/news/higher-limits-spacex?s=prompt+injection>
- Claude Opus \ Anthropic <https://www.anthropic.com/claude/opus>
- Introducing Claude Opus 5.6 and Claude Sonnet 5.6 \ Anthropic <https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6?x=1>
- Claude Fable \ Anthropic <https://www.anthropic.com/claude/fable>
- Introducing Claude Opus 5.5 \ Anthropic <https://www.anthropic.com/claude-opus-5-5>
- Claude Sonnet \ Anthropic <https://www.anthropic.com/claude/sonnet>
- Introducing Claude Pro \ Anthropic <https://www.anthropic.com/news/claude-pro?trk=article-ssr-frontend-pulse_little-text-block>
- Introducing Claude Haiku 5.5 \ Anthropic <https://www.anthropic.com/claude-haiku-5-5?lid=1gUAjK2KSYNpOMc2m>
- Claude Sonnet \ Anthropic <https://www.anthropic.com/claude/sonnet?_bhlid=a3382520c29d578e8674abd8d33a3b1012de6cca>
- Introducing Claude Opus 5 \ Anthropic <https://www.anthropic.com/news/claude-opus-5?src_trk=em6714483831e7b6.91161670910169237>
- Claude Sonnet \ Anthropic <https://www.anthropic.com/claude/sonnet?eloqua_id=3874>
- Claude product matrix: when to use what <https://www-cdn.anthropic.com/files/4zrzovbb/website/34783bca828d7fa331f515ced26f1c9232151b2c.pdf#page=7>
- Copy of AWS_Claude Code on AWS (re:Invent 26 v1) <https://resources.anthropic.com/hubfs/Claude%20Code%20on%20AWS.pdf?hsLang=en#page=1>

</details>

## 11. User · 29 December 2026, 00:03:40 IST

done. claude pro bought

## 12. ChatGPT · 29 December 2026, 00:03:40 IST

Great! Now we have our primary AI coding partner ready. 😄

One thing: **don't start coding tonight.** You've made the decision; that's enough for today.

Tomorrow, we'll:
1. Research CIN and LLPIN formats.
2. Understand the validation rules ourselves.
3. Design the architecture.
4. Give Claude the first carefully structured prompt.
5. Build and review feature by feature.

And remember, Claude is the coding assistant, not the decision-maker. You own this project.

Let's make FileSure something you can confidently demonstrate in an interview.

Good night! ❤️

## 13. User · 29 December 2026, 00:04:38 IST

give me the whole workflow, like we have to give claude good prompts so that it can understand fast, and also ai-chats will be shared so it will be a good impact

<details>
<summary>ChatGPT's reasoning notes · 00:04:42</summary>

**Designing the workflow**

I’m organizing FileSure into phases: research, drafting, evidence collection, agreement, form completion, signatures, packaging, and submission. I’m keeping each AI prompt self-contained and preserving human verification for official requirements.

**Designed the workflow**

</details>

<details>
<summary>ChatGPT's reasoning notes · 00:04:50</summary>



</details>

*Worked for 35s*

## 14. ChatGPT · 29 December 2026, 00:04:46 IST

I want us to approach this differently from a normal college project.

**We're not just building a CIN Checker using Claude. We're demonstrating that you can work like a software engineer who knows how to use AI effectively.**

The FileSure team will read your AI conversations. That means your prompts, follow-up questions, corrections, technical decisions and code reviews are part of your submission.

We should make the development process genuinely strong, not artificially make the chats look impressive.

I've designed the workflow around three objectives:

1. Build a correct, professional application.
2. Make Claude do useful engineering work through well-structured prompts.
3. Make sure you understand what Claude builds so you can defend it in the interview.

# 1. Overall project workflow

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">CIN Checker development pipeline</title>
  <list connector="solid" marker="number" gap={3}>
    <list-item>
      **Research**

      Understand CIN, LLPIN, their structures, validation rules and limitations.
      <badge color="success">Foundation</badge>
    </list-item>
    <list-item>
      **Requirements and architecture**

      Define features, application structure, data flow and error handling.
    </list-item>
    <list-item>
      **UI design**

      Decide the layout, input experience, result cards/table and responsive behaviour.
    </list-item>
    <list-item>
      **Implementation**

      Build the application feature by feature with Claude.
    </list-item>
    <list-item>
      **Code review and testing**

      Challenge Claude's implementation, test edge cases and correct mistakes.
    </list-item>
    <list-item>
      **Deployment**

      GitHub, Vercel/Netlify and public live link.
    </list-item>
    <list-item>
      **Submission preparation**

      AI chat exports, README, video demonstration and final checks.
    </list-item>
  </list>
</box>

# 2. How to organise Claude

I recommend creating a dedicated Claude Project named:

**FileSure – CIN Checker**

Give Claude the project instructions below. This gives it consistent context throughout development.

## 3. Master instructions for Claude

Paste this into your Claude Project Instructions.

<WritingBlock id="73182" variant="standard"># Project: FileSure CIN Checker

You are my senior full-stack engineer, technical architect and AI coding partner.

## Project objective

Build a professional, production-quality CIN and LLPIN checker for FileSure, an Indian company information platform.

Users should be able to paste multiple CINs and LLPINs, one per line, and receive structured results.

For each identifier, show:
- Valid or invalid status.
- Exact validation error, if invalid.
- Company or LLP.
- Listed or unlisted status (where applicable).
- State.
- Year of incorporation.
- Company classification/type (where reliably determinable).

## How I want you to work

1. Work in small, independently testable stages.
2. Never implement the entire application in one response.
3. Research the actual CIN and LLPIN specifications before writing validation logic.
4. Distinguish between format validation and verification against official MCA records.
5. Never invent state codes, company types, industry classifications or validation rules.
6. Use authoritative sources and provide source URLs for factual claims.
7. Clearly identify assumptions and limitations.
8. Explain important architectural decisions before implementation.
9. Write clean, maintainable JavaScript with sensible separation of responsibilities.
10. Avoid unnecessary libraries and overengineering.

## AI collaboration requirements

I am learning JavaScript and do not know every concept yet.

Whenever you introduce an important JavaScript concept:
- Explain what it does in simple language.
- Explain why we need it here.
- Give a small example where useful.
- Identify what I should understand before accepting the implementation.

Do not assume that I understand code simply because it runs.

## Code quality

For every feature:
- Explain the intended behaviour.
- Identify edge cases.
- Implement the feature.
- Explain the important parts of the implementation.
- Provide test cases.
- Identify possible bugs and security concerns.

Do not silently modify unrelated files.

Do not replace working code unnecessarily.

## Collaboration style

Act like a senior engineer mentoring a junior developer.

Challenge incorrect assumptions, point out weaknesses and tell me when a suggested approach is not suitable.

Do not agree with me just to be encouraging.

The goal is not just to finish the application. The goal is to build something I can explain, test, maintain and defend in a technical interview.</WritingBlock>

This is our baseline. Claude should now understand the project, your skill level and how you expect it to collaborate.

# 4. The actual prompts we'll use

Don't send all of these together. Use them stage by stage.

### Phase 1 — Research CIN and LLPIN

This is the most important first step. A wrong validation rule will make the entire application unreliable.

<WritingBlock id="73183" variant="standard">We are beginning the research phase of the FileSure CIN Checker.

Before writing any code, research the Indian Corporate Identity Number (CIN) and Limited Liability Partnership Identification Number (LLPIN) formats.

I want you to investigate:

1. The exact structure of a 21-character CIN.
2. The meaning of every character or character group.
3. Listed and unlisted indicators.
4. Industry/activity codes and their interpretation.
5. State codes and their official meanings.
6. Incorporation year representation.
7. Company classification codes and what can reliably be inferred from them.
8. LLPIN structure and validation rules.
9. Common invalid formats and edge cases.
10. Which details can be decoded from the identifier and which require an external MCA database lookup.

Research using authoritative sources, preferably MCA or government documentation.

For every important rule:
- Provide the source URL.
- Explain the rule in simple language.
- Distinguish confirmed facts from assumptions.
- Highlight any ambiguity or limitations.

Do not write application code yet.

At the end, provide a structured technical specification that we can independently review before implementation.</WritingBlock>

**What you do after Claude responds:**

- Open the cited sources.
- Check whether the claims are supported.
- Challenge anything uncertain.
- Ask me questions about the format so I understand it too.

Don't accept an answer just because Claude provides source links.

### Phase 2 — Architecture and requirements

Once research is verified:

<WritingBlock id="73184" variant="standard">Based on the verified CIN and LLPIN specifications, let's design the application architecture.

Do not write code yet.

First propose:

1. Functional requirements.
2. Non-functional requirements.
3. Input processing flow.
4. Validation and decoding architecture.
5. Separation between validation logic and UI.
6. Error-handling strategy.
7. How multiple identifiers will be processed.
8. How results will be represented internally.
9. How we will handle duplicates, whitespace, blank lines and invalid characters.
10. Limitations of format-only validation versus official MCA verification.

Consider whether a frontend-only application is sufficient for this assignment. Do not introduce a backend, database or API unless there is a concrete reason.

Show the proposed folder structure and explain the responsibility of each file.

Explain the trade-offs of your recommendations.

Wait for my approval before implementation.</WritingBlock>

An important architectural decision here: we shouldn't automatically introduce Node.js, Express, PostgreSQL or Redis just because you're learning backend development.

This assignment may be better solved with a clean frontend-only JavaScript application. We should choose architecture based on the problem, not your learning roadmap.

### Phase 3 — UI/UX design

<WritingBlock id="73185" variant="standard">Now let's design the user interface for the FileSure CIN Checker.

The target audience includes chartered accountants, lawyers, business owners and professionals.

Design it as a feature that could be launched on filesure.in.

Requirements:

- Professional, trustworthy SaaS appearance.
- Clear heading and short explanation.
- Large multiline input area.
- Helpful example identifiers.
- Prominent Check CINs button.
- Loading state.
- Empty state.
- Validation results that are easy to scan.
- Clear valid/invalid status indicators.
- Exact error explanations.
- Summary of total, valid and invalid identifiers.
- Responsive mobile layout.
- Accessible colours, typography and controls.
- Useful handling of very long input lists.

Avoid generic dashboard clutter, excessive gradients, unnecessary animations and oversized decorative elements.

First describe the proposed design and layout. Explain your design decisions.

Do not implement it until I approve the design.</WritingBlock>

### Phase 4 — Implementation

This is where we start building.

Don't ask Claude to create everything at once.

<WritingBlock id="73186" variant="standard">We have approved the research, architecture and UI plan.

Let's begin implementation.

Work only on the first logical feature: the input-processing and identifier-validation foundation.

Before coding:
1. Explain the feature.
2. Identify its inputs and outputs.
3. List its important edge cases.
4. Explain the files that need to be created or modified.

Then implement only this feature.

After implementation:
- Explain the important JavaScript concepts used.
- Show example inputs and expected outputs.
- Provide test cases.
- Explain what could go wrong.
- Tell me how to test it manually.

Do not implement the remaining features yet.

Wait for my review before proceeding.</WritingBlock>

Repeat the same approach for subsequent features:

- CIN decoding.
- LLPIN decoding.
- Batch processing.
- Result rendering.
- Summary statistics.
- Error handling.
- Responsive UI and polish.

### Phase 5 — Independent code review

This is particularly important because of your current JavaScript learning level.

<WritingBlock id="73187" variant="standard">Act as an independent senior JavaScript engineer conducting a production-readiness review of the current FileSure CIN Checker.

Do not assume the existing implementation is correct just because it works for basic examples.

Review:

1. Logical errors.
2. Incorrect CIN/LLPIN validation rules.
3. Incorrect decoded results.
4. JavaScript best practices.
5. Input handling and edge cases.
6. Security concerns.
7. Performance with large input lists.
8. Separation of responsibilities.
9. Accessibility and responsive behaviour.
10. Error handling and user experience.

For every issue:
- Explain the problem.
- Give a reproducible example.
- Explain its impact.
- Suggest the smallest appropriate correction.
- Provide a test to confirm the fix.

Do not rewrite the entire application.

Prioritise issues by severity.

Be especially careful not to confuse syntactically valid identifiers with identifiers verified against actual MCA records.</WritingBlock>

### Phase 6 — Final testing

<WritingBlock id="73188" variant="standard">Prepare a comprehensive testing plan for the completed CIN Checker.

Include:

- Valid CINs.
- Invalid CIN lengths.
- Incorrect state codes.
- Invalid incorporation years.
- Unsupported company classification codes.
- Incorrect listing indicators.
- Valid and invalid LLPINs.
- Empty input.
- Whitespace and blank lines.
- Duplicate identifiers.
- Lowercase input.
- Special characters.
- Very large batches.
- Mixed CIN and LLPIN inputs.

For each test, specify:
1. Input.
2. Expected result.
3. Reason for that expectation.

Do not invent real company identities. Clearly distinguish structural test fixtures from real MCA-verified identifiers.

Identify any missing tests in the existing application.</WritingBlock>

# 5. How to make your AI conversations impressive

This deserves special attention because AI steering is worth 35 points.

The FileSure team explicitly wants to see how you work with AI, including mistakes.

Here's the kind of conversation we want to have naturally.

<box border radius="lg" padding={3} gap={3}>
  **Example: Good AI steering**

  <box background="surface-secondary" radius="md" padding={3} gap={1}>
    <text color="secondary" size="xs" weight="semibold">YOU</text>
    Claude, you've assumed that a structurally valid CIN means the company exists. Are these actually the same thing? Please explain the difference and check whether our current validation logic makes this mistake.
  </box>
  <box background="surface" border radius="md" padding={3} gap={1}>
    <text color="secondary" size="xs" weight="semibold">CLAUDE</text>
    No. Structural validation only checks whether an identifier follows the expected format. Confirming that the identifier belongs to an actual registered company requires checking an authoritative registry.
  </box>
  <box background="surface-secondary" radius="md" padding={3} gap={1}>
    <text color="secondary" size="xs" weight="semibold">YOU</text>
    Good. Change the result terminology so users don't mistake format validity for MCA verification. Also explain which part of the application needs to change.
  </box>
  <badge color="success">Good engineering judgement</badge>
</box>

This demonstrates:
- You question AI assumptions.
- You understand the business problem.
- You identify misleading behaviour.
- You ask for a targeted correction.

## Six types of prompts you should learn to use

| Prompt type | Purpose |
|---|---|
| Research | Establish correct technical facts |
| Architecture | Make design decisions before coding |
| Implementation | Build one feature at a time |
| Explanation | Understand unfamiliar JavaScript |
| Challenge | Question Claude's assumptions |
| Review | Find bugs and weaknesses |

**Important:** Don't manufacture conversations like the example above. Use these as patterns when you encounter those situations naturally.

## 6. How to organise the GitHub repository

Our final repository should look something like this:

```text
filesure-cin-checker/
│
├── ai-chats/
│   ├── 01-research.md
│   ├── 02-architecture.md
│   ├── 03-ui-design.md
│   ├── 04-implementation.md
│   ├── 05-code-review.md
│   └── 06-testing-and-deployment.md
│
├── src/
│   ├── js/
│   ├── css/
│   └── ...
│
├── index.html
├── README.md
└── .gitignore
```

These are suggested organisational names, not a reason to split or rewrite actual conversations. Export every conversation you use, including ChatGPT conversations, and preserve your own messages in full.

For the AI chat requirement:

1. Use a chat export extension to export the actual conversations.
2. Save the original Markdown exports.
3. Check that your prompts and Claude's complete responses are present.
4. Include the share links in your README.
5. Push the `ai-chats` folder to GitHub.
6. Don't edit, shorten or fabricate the exported conversations.

If you use multiple chats, keep track of every one from the beginning.

# 7. Final deployment and submission

After implementation, ask Claude to help prepare the documentation.

<WritingBlock id="73189" variant="standard">Review the completed FileSure CIN Checker and help me prepare its GitHub README.

Include:

1. Project overview.
2. Features.
3. Technologies used.
4. Application architecture.
5. How CIN and LLPIN decoding works.
6. Validation limitations.
7. How to run the application locally.
8. Example usage.
9. Testing approach.
10. Deployment information.
11. Known limitations.

Do not claim features that are not implemented.

Do not claim MCA database verification if the application only performs structural validation.

Keep the README professional, concise and suitable for a technical reviewer.</WritingBlock>

Then:

- Deploy on Vercel or Netlify.
- Check the live page in desktop and mobile layouts.
- Test it without signing in.
- Check the public GitHub repository.
- Verify all AI chat exports.
- Record your demonstration video.

## 8. Your five-minute interview demonstration

Don't write a script. The brief explicitly says not to.

Instead, prepare these talking points:

| Time | What to demonstrate |
|---|---|
| 0–1 min | What the application does |
| 1–2 min | Enter CINs and LLPINs, show results |
| 2–3 min | Explain input-to-result flow |
| 3–4 min | Show an actual AI mistake and your correction |
| 4–5 min | Explain architectural decisions and limitations |

Show a genuine mistake from your development process. For example, a wrong assumption about validation or an edge case Claude initially missed, if one actually occurs.

# 9. How we'll manage the actual development days

Since the deadline is December 31, we need to avoid spending too much time researching or perfecting prompts.

<box border radius="lg" padding={3} gap={3}>
  **December 29 — Understand and build**
  <badge color="success">Highest priority</badge>
  - Research CIN/LLPIN.
  - Verify the technical specification.
  - Finalise architecture.
  - Design UI.
  - Build core validation and decoding.

  <divider color="subtle"/>
  **December 30 — Complete and test**
  - Complete all features.
  - Review Claude's code.
  - Test edge cases.
  - Fix bugs.
  - Polish responsive design.
  - Deploy the application.

  <divider color="subtle"/>
  **December 31 — Submission**
  - Final live-site testing.
  - Verify GitHub repository.
  - Check AI chat Markdown exports.
  - Record demonstration video.
  - Submit everything before 11:59 PM IST.
</box>

# 10. My rules for you throughout this project

I want you to follow these five rules.

**Rule 1: Never say "Claude, build the entire project."**

That gives you a large amount of code that you might not understand.

**Rule 2: Ask Claude to explain unfamiliar concepts.**

For example, if it introduces `Array.map()`, `JSON.stringify()`, `localStorage`, `async/await` or regular expressions, ask what they do and why they're needed.

**Rule 3: Send me the code for independent review.**

Claude is your implementation assistant. I'll independently check its decisions, code quality and correctness.

**Rule 4: Test everything.**

Don't trust a green success message. Verify actual outputs against expected results.

**Rule 5: Preserve the development history.**

Your AI conversations are part of the deliverable. Don't wait until the last day to export them.

---

# 11. What I want you to do first tomorrow

Don't immediately open Claude and start asking it to build the UI.

Follow this sequence:

1. Create the Claude Project.
2. Add the master instructions.
3. Send the CIN/LLPIN research prompt.
4. Read Claude's research.
5. Independently verify its important claims.
6. Bring its findings here.

I'll help you audit the research before we move to architecture.

**One final thing I want you to remember:**

You are not competing against people who can write more JavaScript than you.

FileSure has explicitly told you that they expect AI usage. They're evaluating how well you direct that AI and how much engineering judgement you demonstrate.

You don't need to pretend to be a senior developer. You need to demonstrate that you are a thoughtful junior developer who can use AI responsibly.

Let's make that evident in both the application and the actual conversations. <MemoryCite />

## 15. User · 29 December 2026, 10:31:27 IST

cool, make a plan from 10:30am, im starting now, maybe i have to go to bank, ill tell you when i will go

## 16. ChatGPT · 29 December 2026, 10:31:27 IST

Let's go! Today is **Day 1 of FileSure**. Our objective is to finish research, architecture and a substantial part of the working application.

Since you might have to visit the bank, we'll keep the afternoon flexible.

# Today's plan — December 29

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Day 1: Research + Development**
    <badge color="success">In progress</badge>
  </row>
  <title size="2xl" color="default">10:30 AM – 10:00 PM</title>
  <text color="secondary" size="xs">Flexible schedule with breaks and a bank-visit buffer.</text>
  <divider color="subtle"/>
  <list connector="solid" marker="number" gap={3}>
    <list-item>
      **10:30 – 11:00 AM**

      <text weight="semibold" color="success" size="sm">Setup</text>

      - Create Claude Project.
      - Add master instructions.
      - Create GitHub repository.
      - Create local project folder.
    </list-item>
    <list-item>
      **11:00 AM – 12:30 PM**

      <text weight="semibold" color="success" size="sm">Research</text>

      - CIN structure.
      - LLPIN structure.
      - State codes.
      - Company classification.
      - Validation limitations.

      Verify Claude's research.
    </list-item>
    <list-item>
      **12:30 – 1:00 PM**

      Break and lunch preparation.
    </list-item>
    <list-item>
      **1:00 – 2:00 PM**

      Architecture and requirements.

      - Data flow.
      - File structure.
      - Validation functions.
      - Error handling.
    </list-item>
    <list-item>
      **2:00 – 3:00 PM**

      Lunch / bank visit buffer.
    </list-item>
    <list-item>
      **3:00 – 5:00 PM**

      UI design and initial implementation.

      - Page layout.
      - Input processing.
      - Basic validation.
    </list-item>
    <list-item>
      **5:00 – 5:30 PM**

      Break.
    </list-item>
    <list-item>
      **5:30 – 7:30 PM**

      Core implementation.

      - CIN decoding.
      - LLPIN handling.
      - Result rendering.
    </list-item>
    <list-item>
      **7:30 – 8:30 PM**

      Dinner / gym depending on your schedule.
    </list-item>
    <list-item>
      **8:30 – 10:00 PM**

      Testing, code review and GitHub commits.
    </list-item>
  </list>
</box>

## Today's completion targets

By tonight, ideally we should have:

- [ ] Research document with verified CIN/LLPIN rules.
- [ ] Approved architecture.
- [ ] Initial professional UI.
- [ ] Working input-processing functionality.
- [ ] At least one working validation path.
- [ ] GitHub repository with initial commits.
- [ ] AI conversations exported or tracked for export.

Don't worry if we don't finish every item. Correctness comes first.

## How we'll coordinate

Whenever you finish a stage, bring me:
- Claude's response.
- Relevant code or files.
- Anything you didn't understand.
- Any questionable decisions Claude made.

I'll review before we move forward.

{@body const [bank,setBank] = DIL.useState("unknown")}
{@body const [start,setStart] = DIL.useState("10:30 AM")}
<box border radius="lg" padding={3} gap={2}>
  **Quick check-in**

  Are you going to the bank today?
  <radio-group direction="col" value={bank} onChange={setBank}>
    <radio value="unknown">Not sure yet</radio>
    <radio value="yes">Yes, I'll go</radio>
    <radio value="no">No, staying home</radio>
  </radio-group>
  <button block disabled={bank==="unknown"} onClick={()=>GenUI.issueNewTurn(bank==="yes"?"I need to visit the bank today. Keep the schedule flexible; I'll tell you when I leave.": "I'm not going to the bank today. Let's follow the planned schedule.")}>Update today's plan</button>
</box>

**First task: Create your Claude Project and add the master instructions.**

Let's not rush. We're building something worth presenting in an interview. 💪
