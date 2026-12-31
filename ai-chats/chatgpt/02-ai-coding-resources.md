# AI Coding Resources

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 26 December 2026, 15:48:18 IST |
| Last updated | 26 December 2026, 19:04:26 IST |
| Messages | 10 from the user, 10 from ChatGPT |
| Conversation ID | `6b2f9469-cbdc-83ee-b12f-090b130eab82` |

---

## 1. User · 26 December 2026, 15:48:43 IST

**FileSure — today's 1-hour assignment**

New dedicated preparation block

| Duration | Activity                                                 |
| -------- | -------------------------------------------------------- |
| 15 min   | Understand what AI coding tools actually do              |
| 20 min   | Give Claude a small coding task and observe its approach |
| 15 min   | Ask ChatGPT to review the generated code                 |
| 10 min   | Identify mistakes, test and document what you learnt     |

Today's mini-task: Build a simple JavaScript To-Do application with AI assistance.



But follow these rules:

1. Ask AI to explain the architecture before generating code.
2. Understand every file and function.
3. Test the application yourself.
4. Intentionally introduce a bug and ask AI to help debug it.
5. Write down what you understood.

This is the kind of practical ability we want to develop before the FileSure take-home assignment.



surf the internet and tell me from where should i learn these things for today

<details>
<summary>ChatGPT's reasoning notes · 15:48:56</summary>

**Searched 7 websites**

</details>

*Worked for 13s*

## 2. ChatGPT · 26 December 2026, 15:48:45 IST

For today's FileSure assignment, I don't want you to spend an hour watching random AI tutorials. The goal is to learn **how to work with AI as a developer**, not how to become an expert in Claude or ChatGPT.

Since you're already learning JavaScript and DOM manipulation, we'll use a simple To-Do application to practise the complete development workflow:

**Understand → Plan → Generate → Read → Test → Debug → Review.**

I've organised the resources around your exact 60-minute assignment. You don't need to complete any long course.

## 1. Your learning resources

These are the resources I'd use today, in this order.

<box gap={3}>
  <row align=start gap={3}>
    <AsyncImage query="GitHub Copilot official documentation logo" aspectRatio="1:1" maxWidth="76px"/>
    <box flex="1" gap={1}>
      **1. How AI coding assistants work**

      <badge color="success">15 minutes</badge>

      <Link ref="turn599110search0" title="GitHub – About AI coding assistants"/>

      Understand:
      - What AI coding assistants do.
      - How they understand code context.
      - Code generation versus agentic coding.
      - Why developers must review generated changes.

      You don't need to learn GitHub Copilot itself. We're learning the underlying workflow.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="Anthropic Claude AI logo" aspectRatio="1:1" maxWidth="76px"/>
    <box flex="1" gap={1}>
      **2. Learn how to communicate with Claude**

      <badge color="success">10 minutes</badge>

      <Link ref="turn599110search2" title="Anthropic – Prompting best practices"/>

      Focus on:
      - Giving clear instructions.
      - Providing context and constraints.
      - Breaking tasks into stages.
      - Asking Claude to verify its work.

      Don't read the entire documentation. Just understand the general principles.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="MDN Web Docs logo" aspectRatio="1:1" maxWidth="76px"/>
    <box flex="1" gap={1}>
      **3. Refresh JavaScript concepts needed for the To-Do app**

      <badge color="success">Optional 5–10 minute reference</badge>

      - <Link ref="turn129442search18" title="DOM fundamentals"/>
      - <Link ref="turn599110search9" title="addEventListener()"/>
      - <Link ref="turn129442search10" title="localStorage"/>

      You already have DOM exposure, so don't watch another complete DOM tutorial. Just refer to these when Claude uses something unfamiliar.
    </box>
  </row>
  <divider color="subtle"/>
  <row align=start gap={3}>
    <AsyncImage query="Google Chrome DevTools logo" aspectRatio="1:1" maxWidth="76px"/>
    <box flex="1" gap={1}>
      **4. Learn basic debugging**

      <badge color="success">10 minutes</badge>

      <Link ref="turn129442search0" title="Chrome DevTools – Debug JavaScript"/>

      Understand:
      - Console errors.
      - console.log().
      - Breakpoints.
      - Inspecting variable values.

      This is especially useful when Claude gives you code that doesn't work.
    </box>
  </row>
</box>

## 2. Your actual 60-minute practical assignment

Here's how I'd execute it.

### First 15 minutes — Understand AI tools

Read the GitHub and Anthropic documentation above.

By the end, you should understand these distinctions:

| Concept | Meaning |
|---|---|
| AI assistant | Answers questions and suggests code |
| Coding agent | Can perform multi-step coding tasks using available tools |
| Context | Information about your project given to AI |
| Prompt | Instructions you give the AI |
| Code review | Checking generated code for correctness and quality |

An important distinction: Claude in a normal chat and Claude Code are not the same workflow. Their ability to inspect files, execute commands and modify your project depends on which interface you're using.

### Next 20 minutes — Build with Claude

Give Claude this prompt. Don't ask it to generate code immediately.

<WritingBlock id="62841" variant="standard">I want to build a simple To-Do application using HTML, CSS and vanilla JavaScript.

Before writing any code, act as a senior software engineer and explain:

1. What the application architecture should look like.
2. What files we need and why.
3. What each file will be responsible for.
4. What JavaScript concepts will be used.
5. How the application will work from the moment a user enters a task until it appears on the screen.

Keep the architecture beginner-friendly. Avoid frameworks and unnecessary complexity.

Do not generate code yet. Wait for my approval after explaining the architecture.</WritingBlock>

After understanding the architecture, ask Claude to implement it.

Features:
- Add a task.
- Display all tasks.
- Mark a task as completed.
- Delete a task.
- Save tasks in localStorage so they survive a page refresh.

**Important:** Ask Claude to generate the code in small stages, explaining each file and function. Don't blindly accept the entire implementation.

### Next 15 minutes — Ask ChatGPT to review Claude's code

Bring the generated code here, preferably all the files.

Use this review instruction:

<WritingBlock id="62842" variant="standard">Act as a senior JavaScript developer reviewing code written by an AI coding assistant.

Review the following To-Do application.

I want you to identify:

1. Logical mistakes.
2. Incorrect JavaScript practices.
3. Potential bugs and edge cases.
4. Security concerns, especially around user input and DOM manipulation.
5. Unnecessary complexity.
6. Whether localStorage is implemented correctly.
7. Whether the application architecture makes sense.

For every issue:
- Explain why it is an issue.
- Show the relevant code.
- Give me a hint before showing the correction.
- Explain how I can test whether the issue exists.

Do not rewrite the entire application. I want to learn to review code independently.</WritingBlock>

### Final 10 minutes — Break something and debug it

Intentionally introduce a bug.

For example:
- Make the delete button delete the wrong task.
- Break the localStorage loading logic.
- Make the Add button stop responding.

Then ask Claude:

<WritingBlock id="62843" variant="standard">I have intentionally introduced a bug into my To-Do application.

Here is the code and the unexpected behaviour.

Help me debug it like a mentor:
1. Identify the likely cause.
2. Explain how to reproduce the problem.
3. Help me locate the faulty logic.
4. Give me hints before revealing the fix.
5. Explain why the fix works.

Do not rewrite the entire file.</WritingBlock>

Finally, restore the correct implementation and write down what you learned.

## 3. What you must write in your learning notes

Create a file called `AI_CODING_LEARNINGS.md` in your project folder.

Write answers to these six questions:

1. What is the difference between an AI assistant and an AI coding agent?
2. How does giving project context improve AI-generated code?
3. Why should we understand architecture before generating code?
4. What mistakes did Claude make, if any?
5. How did you identify and debug the intentionally introduced bug?
6. What would you do differently if you were building this application without AI?

## 4. Your completion checklist

{@body const tasks = ["Read about AI coding assistants and agents","Understand Claude prompting basics","Get architecture from Claude before requesting code","Build the To-Do application","Understand every file and function","Run and manually test the application","Get an independent ChatGPT code review","Introduce and debug an intentional bug","Write AI_CODING_LEARNINGS.md"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Today's progress**
    <title color="success" size="xl" tabularNums>{done.length}/{tasks.length}</title>
  </row>
  <box background="surface-tertiary" height="7px" radius="full" clip>
    <box background="#16A34A" height="7px" radius="full" width={`${done.length/tasks.length*100}%`}/>
  </box>
  {#each tasks as task,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{task}</checkbox>
  {/each}
</box>

## My advice for today

One thing I want you to avoid: **Don't measure today's success by how beautiful your To-Do application looks.**

Measure it by whether you can:
- Explain the architecture without asking Claude.
- Explain what each function does.
- Identify at least one potential issue in generated code.
- Debug a problem rather than blindly copying a fix.

That's the skill FileSure is trying to develop.

**Let's do this practically:** Once you've read the first two resources, come back and tell me what you understood about AI coding assistants. I'll check your understanding before you move to Claude.

We'll treat this as your first proper AI-assisted software engineering exercise.

<details>
<summary>Web pages listed with this answer (35)</summary>

- About GitHub Copilot - GitHub Docs <https://docs.github.com/en/copilot/get-started/about-github-copilot>
- About GitHub Copilot - GitHub Docs <https://docs.github.com/en/copilot/get-started/about-github-copilot?utm_source=openai>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?_bhlid=2b247ef070c1b2cf955f26cda3012caf851da9e8>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?trk=article-ssr-frontend-pulse_x-social-details_comments-action_comment-text>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?939688b5_page=1&e45d281a_page=2&tblci=GiB95J47Z3VOFTGtDUSeg2N7NjBe0nTPX_Oc1sLUjWBT6iDwzEYo4r_frrra-rKFAQ>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?1e959936_page=2&46f68bc1_page=3&f80ce999_page=10&f80ce999_sort_Plus+ancien=asc&f80ce999_sort_date=desc>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?fcdaa149_sort_date=desc&referrer_id=a736df6c-699b-44ff-af7a-45c92f8cc888>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?trk=article-ssr-frontend-pulse_publishing-image-block>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?sc_channel=el&trk=fccf147c-636d-45bf-bf0a-7ab087d5691a>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?_bhlid=d2daec2e5ce5c2fe53ef0e41199b05d4908ac277>
- Prompting best practices - Claude Platform Docs <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices?46f68bc1_page=2&5a5b91bc_page=4&f80ce999_page=2&f80ce999_sort_date=desc>
- Best practices | ChatGPT Learn <https://learn.chatgpt.com/guides/best-practices?translationFallback=ja-JP>
- EventTarget: addEventListener() method - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener>
- Web Storage API - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API>
- Document: querySelector() method - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector>
- Document: createElement() method - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement>
- Element: querySelector() method - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Element/querySelector>
- Using the Web Storage API - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API>
- Web Storage API - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API?redirectlocale=en-US&redirectslug=Web%2FGuide%2FDOM%2FStorage>
- Window: localStorage property - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage>
- Document Object Model (DOM) - Web APIs | MDN <https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model.>
- Claude Code power user tips | Claude Help Center <https://support.claude.com/en/articles/14554000-claude-code-power-user-tips>
- GitHub Copilot · Your AI coding agent · GitHub · GitHub <https://github.com/features/copilot/?ref=riseofmachine>
- Debug JavaScript  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript?hl=en>
- JavaScript debugging reference  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript/reference>
- Run JavaScript in the Console  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/console/javascript/>
- Sources panel overview  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/sources>
- Pause your code with breakpoints  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript/breakpoints/>
- Pause your code with breakpoints  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript/breakpoints>
- Sources panel overview  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/sources?authuser=159>
- JavaScript debugging reference  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript/reference?authuser=86>
- Debug JavaScript  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript?authuser=2>
- Run JavaScript in the Console  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/console/javascript?authuser=102>
- Pause your code with breakpoints  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript/breakpoints?authuser=451499271>
- JavaScript debugging reference  |  Chrome DevTools  |  Chrome for Developers <https://developer.chrome.com/docs/devtools/javascript/reference?authuser=4>

</details>

## 3. User · 26 December 2026, 16:46:10 IST

chatgpt gave a very long review ouchhh

## 4. ChatGPT · 26 December 2026, 16:46:11 IST

😂 Welcome to code review! You asked for a senior developer and got an entire engineering audit.

But don't panic. **You're not supposed to fix everything ChatGPT points out.**

Let's make this manageable.

Here's what I want you to do:

1. Share ChatGPT's review here.
2. I'll divide the findings into:
   - <badge color="danger">Critical</badge> Bugs that need fixing.
   - <badge color="warning">Important</badge> Bad practices worth understanding.
   - <badge color="success">Optional</badge> Improvements you can learn later.
3. We'll pick only the **2–3 most educational issues**.
4. You'll attempt to understand and fix them yourself.

Remember, this is a one-hour learning assignment, not a production engineering audit. 😂

Send me the review. We'll tackle it one issue at a time.

## 5. User · 26 December 2026, 16:46:52 IST

<!-- Added by the export: shown as plain text, because GitHub would hide the HTML tags in this message. -->

````text
# **Senior JavaScript Code Review — To-Do Application**



Overall: Good beginner-level implementation

Needs improvements before production



First, an important observation: **the AI assistant has written reasonably structured code.** This isn't a bad implementation. In fact, several decisions are good software engineering practices.



However, there are some issues that I would expect a developer to catch during a proper code review.



I'll review it as if this were a pull request from another developer.

## **1. Architecture review**

Your application follows a simple architecture:

**User interaction**



Add task / Delete task / Complete task

**Event listeners**



Submit handler / Delegated click handler

**Application state**



let tasks = loadTasks()

**localStorage**



Persistence

**renderTasks()**



DOM updates

This is a reasonable architecture for a small vanilla JavaScript application.



The important design decision is that `tasks` is the source of truth.



You modify the array, save it, and regenerate the UI.



That's a good pattern.



**My assessment:** Don't introduce classes, Redux, complex state management, or a framework just to improve this application. That would be unnecessary complexity.

## **2. Logical mistakes and potential bugs**

### **Issue 1 —&#x20;**`loadTasks()`**&#x20;doesn't validate the stored data**

Important

**Relevant code — script.js, lines 10–17**
```javascript
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}
```

**What's wrong?**



The code assumes that whatever is stored in localStorage will always be a valid array.



But `JSON.parse()` only guarantees that the stored content is valid JSON. It doesn't guarantee that the result has the structure your application expects.



For example:

| localStorage value | Result                  |
| ------------------ | ----------------------- |
| `null`             | `[]` due to fallback    |
| `[]`               | Works                   |
| `{"name":"John"}`  | Object, not array       |
| `"hello"`          | String, not array       |
| `123`              | Number                  |
| `[null]`           | Array, but invalid task |

Imagine somebody modifies localStorage manually and stores:
```javascript
localStorage.setItem("tasks", '{"name":"John"}');
```

Now your application executes:
```javascript
tasks.forEach(...)
```

But `tasks` is an object.



You'll get:
```plaintext
TypeError: tasks.forEach is not a function
```

Your `try/catch` doesn't catch this because the JSON parsing itself succeeded. The error occurs later during rendering.



**Your hint before correction:**



What does `JSON.parse()` actually guarantee?



Does valid JSON necessarily mean valid application data?



Think about validating the type of the returned value before trusting it.



**Suggested correction:**
```javascript
function loadTasks() {
  try {
    const storedTasks = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    if (!Array.isArray(storedTasks)) {
      return [];
    }

    return storedTasks.filter((task) =>
      task &&
      typeof task.id === "number" &&
      typeof task.text === "string" &&
      typeof task.completed === "boolean"
    );

  } catch {
    return [];
  }
}
```

This is a basic validation improvement. A production implementation should also consider duplicate IDs and other constraints.



**How to test it:**



Open browser DevTools → Console.



Run:
```javascript
localStorage.setItem("tasks", '{"name":"John"}');
location.reload();
```

Expected result: the application should load without crashing.



Also test:
```javascript
localStorage.setItem("tasks", '[null]');
location.reload();
```

The application should not crash.

### **Issue 2 —&#x20;**`saveTasks()`**&#x20;can throw an exception**

Important

**Relevant code — lines 19–21**
```javascript
function saveTasks() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
  );
}
```

**What's wrong?**



The developer assumes localStorage will always be available.



But `localStorage.setItem()` can fail.



For example:

- Storage quota exceeded.
- Browser restrictions.
- Storage access unavailable in certain environments.

Now look at your update function:
```javascript
function update() {
  saveTasks();
  renderTasks();
}
```

Suppose saving fails.



JavaScript throws an exception at `saveTasks()`.



Execution stops.



Consequently, `renderTasks()` never executes.



This means the user might add a task, but the UI won't update.



**Your hint before correction:**



What happens when a function throws an exception?



Does JavaScript continue executing the next statement?



How could you prevent a storage failure from stopping the UI update?



**Suggested correction:**
```javascript
function saveTasks() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    );

    return true;

  } catch (error) {
    console.error("Unable to save tasks:", error);
    return false;
  }
}
```

And:
```javascript
function update() {
  renderTasks();
  saveTasks();
}
```

This allows the interface to update even if persistence fails.



However, you should also communicate to the user that their changes couldn't be saved.



**How to test it:**



Temporarily replace `saveTasks()` with:
```javascript
function saveTasks() {
  throw new Error("Storage failed");
}
```

Try adding a task.



Observe what happens.



Then implement your correction and repeat the test.

### **Issue 3 —&#x20;**`Date.now()`**&#x20;is being used as a unique ID**

**Relevant code — line 67**
```javascript
tasks.push({
  id: Date.now(),
  text: text,
  completed: false
});
```

**What's wrong?**



`Date.now()` returns the current timestamp in milliseconds.



For example:
```javascript
Date.now();

// 1798290000000 (example)
```

The developer is assuming that two tasks will never receive the same timestamp.



But two tasks created within the same millisecond can theoretically receive identical IDs.



Why does that matter?



Look at your deletion logic:
```javascript
tasks = tasks.filter(
  (task) => task.id !== id
);
```

If two tasks have identical IDs, deleting one will delete both.



The same ID problem can also affect completion updates.



**Your hint before correction:**



What property should a task ID have?



Should it depend on when the task was created, or should it be independently unique?



**Suggested correction:**



Modern browsers support:
```javascript
const id = crypto.randomUUID();
```

Then:
```javascript
tasks.push({
  id: crypto.randomUUID(),
  text: text,
  completed: false
});
```

Remember that IDs will now be strings.



You should also remove this conversion:
```javascript
const id = Number(li.dataset.id);
```

Instead:
```javascript
const id = li.dataset.id;
```

**How to test it:**



Create multiple tasks rapidly.



Inspect their IDs in the console:
```javascript
console.log(tasks);
```

Verify that every ID is unique.

### **Issue 4 —&#x20;**`task.find()`**&#x20;might return undefined**

**Relevant code — lines 82–85**
```javascript
} else if (event.target.matches("input[type='checkbox']")) {
  const task = tasks.find((task) => task.id === id);
  task.completed = event.target.checked;
  update();
}
```

**What's wrong?**



`Array.find()` does not guarantee that an object will be returned.



If no matching task exists, it returns:
```javascript
undefined
```

Then this line:
```javascript
task.completed = event.target.checked;
```

will throw:
```plaintext
TypeError: Cannot set properties of undefined
```

This could happen if the DOM contains a stale or invalid task ID.



It is unlikely during normal interaction, but robust code should handle it.



**Your hint before correction:**



What does `find()` return when it doesn't find a match?



How would you check whether the result exists before accessing its properties?



**Suggested correction:**
```javascript
const task = tasks.find(
  (task) => task.id === id
);

if (!task) return;

task.completed = event.target.checked;
update();
```

**How to test it:**



In DevTools, manually change a task's DOM attribute:
```javascript
document.querySelector("#task-list li").dataset.id = "invalid";
```

Try checking its checkbox.



Your code should fail gracefully rather than throwing an exception.

### **Issue 5 — Event delegation has a small weakness**

**Relevant code — lines 73–85**
```javascript
list.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (event.target.matches(".delete")) {
    // delete task
  } else if (event.target.matches("input[type='checkbox']")) {
    // complete task
  }
});
```

**What's wrong?**



The developer has correctly implemented event delegation.



Instead of attaching a separate event listener to every task, one listener is attached to the parent `<ul>`.



That's good.



However, look at:
```javascript
event.target.matches(".delete")
```

This assumes that the exact element clicked is the delete button.



Currently, your button contains only text, so it works.



But imagine you later modify the button:
```html
<button class="delete">
  <span>Delete</span>
</button>
```

If someone clicks the `span`, `event.target` will be the span, not the button.



Consequently:
```javascript
event.target.matches(".delete")
```

returns `false`.



Your delete functionality won't execute.



**Your hint before correction:**



You already know `closest()` because you're using it for the `<li>`.



Can you use the same method to find the nearest delete button?



**Suggested correction:**
```javascript
const deleteButton = event.target.closest(".delete");

if (deleteButton) {
  tasks = tasks.filter((task) => task.id !== id);
  update();
}
```

You should also consider using a `change` event for checkboxes rather than handling checkbox changes through the general `click` listener.



For example:
```javascript
list.addEventListener("change", (event) => {
  if (!event.target.matches("input[type='checkbox']")) {
    return;
  }

  // Update the corresponding task
});
```

Why?

- `click` describes a click interaction.
- `change` describes a change in the checkbox's value.

`change` better expresses your intention.



**How to test it:**



Temporarily put a `<span>` inside the delete button.



Click the text inside that span.



Check whether deletion works.

## **3. Security review**

This is particularly important because the application accepts user input and dynamically creates DOM elements.

### **Issue 6 — Is the application vulnerable to XSS?**

Good implementation

Look at this code:
```javascript
const text = document.createElement("span");
text.textContent = task.text;
```

This is actually a good security decision.



The developer uses:
```javascript
textContent
```

instead of:
```javascript
innerHTML
```

Why does this matter?



Suppose somebody enters:
```html
<img src=x onerror=alert('Hacked')>
```

If you insert it using:
```javascript
text.innerHTML = task.text;
```

The browser interprets the input as HTML.



That can result in cross-site scripting (XSS).



But with:
```javascript
text.textContent = task.text;
```

The browser treats the input as ordinary text.



It displays the HTML characters instead of interpreting them.



**Your hint:**



What is the difference between `innerHTML` and `textContent`?



Which one should you prefer when displaying untrusted user input?



**Correction:**



No correction is required here. Keep `textContent`.



There is another interesting detail:
```javascript
list.innerHTML = "";
```

This is also acceptable in this particular implementation because the assigned value is a hardcoded empty string.



The problem isn't using `innerHTML` in every situation. The problem is inserting untrusted data as HTML.



**How to test it:**



Add this as a task:
```html
<img src=x onerror=alert('Hacked')>
```

Expected result:

- The literal text should appear.
- No alert should execute.
- No image element should be created.

### **Issue 7 — localStorage is not a trusted data source**

This is related to Issue 1, but there's an important security distinction.



Your application stores:
```javascript
{
  id: 123,
  text: "Complete assignment",
  completed: false
}
```

The developer assumes that because this data was originally created by the application, it can be trusted when loaded again.



That assumption is incorrect.



Users can modify localStorage through DevTools.



Other scripts running on the same origin may also be able to access it.



For example:
```javascript
localStorage.setItem(
  "tasks",
  JSON.stringify([
    {
      id: 1,
      text: "<script>alert('XSS')</script>",
      completed: false
    }
  ])
);
```

This is another reason to validate loaded data and continue using `textContent`.



**Your hint:**



Does storing something in localStorage make it secure?



Can you trust data just because your application originally generated it?



**Correction:**

- Validate the structure when loading.
- Treat stored task text as untrusted.
- Continue using safe DOM APIs.
- Never store passwords, authentication tokens, or sensitive information in this application's localStorage.

**How to test it:**



Modify the task data manually through DevTools.



Reload the application.



Check whether the application handles the modified data without crashing or executing injected HTML.

## **4. localStorage implementation review**

Let's evaluate the complete storage implementation.

| Requirement                    | Assessment |         |      |
| ------------------------------ | ---------- | ------- | ---- |
| Uses `JSON.stringify()`        | <br>       | Correct | <br> |
| Uses `JSON.parse()`            | <br>       | Correct | <br> |
| Handles first visit            | <br>       | Correct | <br> |
| Handles invalid JSON syntax    | <br>       | Correct | <br> |
| Validates array structure      | <br>       | Missing | <br> |
| Validates individual tasks     | <br>       | Missing | <br> |
| Handles storage write failures | <br>       | Missing | <br> |
| Uses a centralized storage key | <br>       | Good    | <br> |

One additional concept worth understanding:



**localStorage is synchronous.**



When you execute:
```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

JavaScript waits for that storage operation to finish.



For this small application, that's perfectly fine.



You don't need IndexedDB or a database just to store a few tasks.



One potential future issue is multiple tabs.



If the user opens the application in two tabs and modifies tasks in both, each tab has its own in-memory `tasks` array. One tab can overwrite changes made by the other.



For a beginner project, this isn't a priority, but you should know about the browser's `storage` event.

## **5. HTML and accessibility review**

Your HTML is clean.



I particularly like:
```html
<form id="task-form">
```

Using a form means pressing Enter can submit a task naturally.



Also:
```html
<button type="submit">Add task</button>
```

Explicitly defining the button type is good practice.



There are three improvements worth considering.

### **A. Missing native validation attributes**

Current code:
```html
<input
  id="task-input"
  type="text"
  placeholder="What needs doing?"
  aria-label="New task"
  autocomplete="off"
>
```

Consider:
```html
<input
  id="task-input"
  type="text"
  placeholder="What needs doing?"
  aria-label="New task"
  autocomplete="off"
  required
  maxlength="200"
>
```

Why?

- `required` provides native empty-input validation.
- `maxlength` prevents excessively long tasks.

Your JavaScript's `trim()` check should remain because HTML validation alone doesn't reject whitespace-only input.

### **B. Checkbox accessibility**

Current code:
```javascript
checkbox.setAttribute("aria-label", "Mark as done");
```

Every checkbox has the same accessible name.



A screen-reader user may hear multiple identical checkboxes without knowing which task each belongs to.



Consider:
```javascript
checkbox.setAttribute(
  "aria-label",
  `Mark ${task.text} as done`
);
```

You can also use a properly associated `<label>` for better accessibility.

### **C. Delete button accessibility**

Current code:
```javascript
deleteButton.textContent = "Delete";
```

Consider providing a task-specific accessible name:
```javascript
deleteButton.setAttribute(
  "aria-label",
  `Delete ${task.text}`
);
```

These aren't major functional bugs, but they're meaningful improvements.

## **6. Unnecessary complexity and JavaScript practices**

I don't see major unnecessary complexity. But there are a few things worth understanding.

### **A. Rebuilding the entire list after every operation**

Current code:
```javascript
function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    // Create all elements again
  });
}
```

Every time you add, delete, or complete a task, the application deletes all existing list elements and creates them again.



Is this wrong?



**No.**



For a small To-Do application, this is perfectly reasonable.



Advantages:

- Simple implementation.
- UI always reflects the current state.
- Less complicated DOM manipulation.

Disadvantages:

- Recreates elements unnecessarily.
- Can become inefficient with thousands of tasks.
- Can discard DOM-specific state, such as focus.

My recommendation: keep this approach for now. Don't optimize prematurely.

### **B. Repeated object creation**

Current code:
```javascript
tasks.push({
  id: Date.now(),
  text: text,
  completed: false
});
```

This is perfectly valid.



You could write:
```javascript
tasks.push({
  id: crypto.randomUUID(),
  text,
  completed: false
});
```

JavaScript supports property shorthand when the property name and variable name are identical.



This is a style improvement, not a bug.

### **C. Global application state**
```javascript
let tasks = loadTasks();
```

This is acceptable for a small application.



You don't need to introduce classes or a state-management library.



As the application grows, you could separate responsibilities into:

- Storage functions.
- Task operations.
- DOM rendering.
- Event handling.

But the current separation is already a reasonable starting point.

## **7. CSS review**

I checked your `style.css` too.



Overall, it's simple and readable.



A few minor improvements:

| Area                      | Observation              |
| ------------------------- | ------------------------ |
| Flexbox                   | Correctly used           |
| `box-sizing`              | Good universal reset     |
| `overflow-wrap: anywhere` | Good for long task names |
| Responsive width          | Reasonable               |
| Focus indicators          | Could be improved        |
| Button hover              | Missing                  |
| Color contrast            | Worth checking           |

For example, add visible keyboard focus:
```css
button:focus-visible,
input:focus-visible {
  outline: 3px solid #6688dd;
  outline-offset: 2px;
}
```

This makes keyboard navigation more accessible.



These are improvements, not critical defects.

## **8. Final code review scorecard**

My assessment of the application:

| Category               | Assessment                     |
| ---------------------- | ------------------------------ |
| Overall architecture   | Good                           |
| JavaScript readability | Good                           |
| DOM manipulation       | Good                           |
| Event delegation       | Good, minor improvement needed |
| Input handling         | Good, can improve              |
| Security               | Good foundation                |
| localStorage           | Needs improvement              |
| Error handling         | Needs improvement              |
| Accessibility          | Needs improvement              |
| Scalability            | Suitable for a small app       |

**My verdict**

# **7.5/10**

A good beginner project with a sensible structure. The biggest weaknesses are data validation, storage failure handling, and defensive event handling.



It does not need a complete rewrite.

## **9. Your code-review assignment**

Now I want you to do something important.



Don't immediately ask the AI to fix everything.



I want you to develop the ability to identify bugs independently.



Here are five exercises. Try them in order.

**Practical testing checklist**

0/5 completed

**Test 1: Corrupt localStorage**



Store an object instead of an array in localStorage. Reload the application and explain what breaks.



Hint: Think about JSON.parse() versus Array.isArray().

**Test 2: Test XSS**



Add an HTML image payload as a task. Verify whether JavaScript executes.



Hint: Inspect textContent and innerHTML.

**Test 3: Test duplicate IDs**



Temporarily generate identical IDs for two tasks. Delete one and observe what happens.



Hint: Follow the filter() operation.

**Test 4: Test storage failure**



Make saveTasks() throw an error. Try adding a task.



Hint: Follow the execution order inside update().

**Test 5: Test event delegation**



Put a span inside the Delete button and click the span.



Hint: Compare matches() with closest().

## **10. Questions to check your understanding**

Before we move forward, answer these without looking at the corrections above.



**Q1.** What's the difference between `JSON.parse()` successfully executing and the resulting data being valid for your application?



**Q2.** Why is `textContent` safer than `innerHTML` when displaying user input?



**Q3.** In this code:
```javascript
const task = tasks.find(t => t.id === id);
```

What happens if no matching task exists?



**Q4.** Why did the developer use event delegation instead of adding a click listener to every Delete button?



**Q5.** Suppose `saveTasks()` fails, but `renderTasks()` succeeds. What happens to the task when the user refreshes the page?



**My recommendation:** Let's review this application interactively. Answer these five questions in your own words. I'll evaluate your understanding, correct misconceptions, and give you small debugging exercises where needed.



The goal isn't just to make this To-Do application work. It's to make you capable of reviewing code generated by Claude or ChatGPT without blindly trusting either of them.
````

## 6. ChatGPT · 26 December 2026, 16:46:53 IST

HAHAHA 😭 ChatGPT really went from a 15-minute review to a full production-readiness audit.

But I've read the review. Here's my decision as your JavaScript mentor:

**We are NOT fixing all seven issues today.** That would defeat the purpose of this assignment.

### What we're going to focus on

| Priority | Issue | What you'll learn |
|---|---|---|
| 1 | Invalid localStorage data | Data validation |
| 2 | Storage failure | Error handling |
| 3 | Duplicate IDs | Unique identifiers |
| 4 | `find()` returning undefined | Defensive programming |
| 5 | Event delegation | DOM events and `closest()` |

The XSS section is also worth understanding, but your existing use of `textContent` is already a good decision.

### First, let's test your understanding.

I don't want you to answer all five questions at once. We'll go one by one.

<badge color="success">Question 1 of 5</badge>

Consider:

```javascript
const data = JSON.parse('{"name":"John"}');
```

1. Did `JSON.parse()` succeed?
2. Is `data` an array?
3. What happens if we execute `data.forEach()`?

**Explain in your own words. Don't look at ChatGPT's review while answering.**

We'll build your code-review skills gradually. No rushing. 

And remember: the objective is to become the developer who can question AI-generated code, not the developer who simply asks AI to fix everything.

## 7. User · 26 December 2026, 16:50:04 IST

that i want you to know. i dont know all the concepts. like this json parse, localStorage, i dont know most of these things, infact i thought the code claude gave was good enough as it was working, how to prepare like that

*Worked for a couple of seconds*

## 8. ChatGPT · 26 December 2026, 16:50:07 IST

Okay. I think I've understood the actual problem now. And honestly, I need to change how I'm teaching you.

You're looking at a code review containing concepts like `JSON.parse()`, `localStorage`, XSS, event delegation, error handling, and data validation.

But you're still learning JavaScript fundamentals and DOM manipulation.

**You're being asked to review code using concepts you haven't been taught yet.**

That's not a fair expectation.

And I want you to understand something: you weren't wrong to think Claude's code was good.

The application worked. You tested its features, and they behaved as expected. That's a valid first level of testing.

But software engineering has another level: understanding what happens when things go wrong.

We need to develop that ability gradually.

## 1. How I want you to approach AI-assisted development

From now on, we'll follow this learning cycle:

<box border radius="lg" padding={3} gap={3}>
  <list connector="solid" marker="number" gap={3}>
    <list-item>
      **Understand the requirement**

      What are we trying to build? What should the application do?
    </list-item>
    <list-item>
      **Understand the concepts**

      Before generating code, learn the JavaScript concepts and browser APIs needed for the feature.
    </list-item>
    <list-item>
      **Ask AI to explain the architecture**

      Understand the files, responsibilities and flow.
    </list-item>
    <list-item>
      **Generate code with AI**

      Claude can write code, but you should understand what it writes.
    </list-item>
    <list-item>
      **Test the application**

      First test normal functionality, then explore what happens with unexpected inputs.
    </list-item>
    <list-item>
      **Review and debug**

      Ask ChatGPT to review the code. If it mentions an unfamiliar concept, learn that concept before attempting to fix anything.
    </list-item>
  </list>
</box>

The important change is step 2.

We won't assume you know something just because AI uses it in your code.

## 2. Let's take your To-Do application as an example

Look at the concepts in ChatGPT's review.

| Concept | What you need to understand |
|---|---|
| `JSON.parse()` | Converting JSON text into JavaScript data |
| `JSON.stringify()` | Converting JavaScript data into JSON text |
| `localStorage` | Saving data in the browser |
| `try/catch` | Handling errors |
| `Array.isArray()` | Checking whether something is an array |
| `find()` | Finding an element in an array |
| `filter()` | Selecting elements based on a condition |
| `crypto.randomUUID()` | Generating unique identifiers |
| `closest()` | Finding the nearest matching parent element |
| XSS | A type of security vulnerability involving injected content |

You don't need to master all of these today.

Some are JavaScript concepts, some are browser APIs, and some are broader software engineering concepts.

Let's understand two examples.

### Example A: What is localStorage?

Imagine you add three tasks:

```javascript
let tasks = [
    "Learn JavaScript",
    "Practice DSA",
    "Build FileSure"
];
```

Currently, these tasks exist in your JavaScript variable.

What happens if you refresh the browser?

The page reloads, JavaScript executes again, and the variable gets created again. Your previous tasks are gone unless you saved them somewhere.

That's where `localStorage` comes in.

It's a browser feature that lets you store data so it remains available after refreshing the page.

For example:

```javascript
localStorage.setItem("tasks", "Learn JavaScript");
```

This saves a value under the key `"tasks"`.

To retrieve it:

```javascript
const data = localStorage.getItem("tasks");
console.log(data);
```

That's the basic idea.

### Example B: Why JSON.parse() and JSON.stringify()?

JavaScript can work with arrays and objects, but localStorage stores strings.

Suppose you want to save this:

```javascript
const user = {
    name: "Pratham",
    age: 21
};
```

You convert it into a string:

```javascript
const data = JSON.stringify(user);
```

And when retrieving it:

```javascript
const userData = JSON.parse(data);
```

You get your JavaScript object back.

<box border radius="lg" padding={3} gap={2}>
  **Remember this relationship**

  <box background="surface-secondary" padding={3} radius="md" align="center">
    **JavaScript object**
    <text color="secondary" size="xs"> { name: "Pratham", age: 21 } </text>
  </box>
  <row justify="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </row>
  <box background="rgba(22,163,74,0.09)" padding={3} radius="md" align="center">
    **JSON.stringify()**
    <text color="secondary" size="xs">Converts to a string</text>
  </box>
  <row justify="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </row>
  <box background="surface-secondary" padding={3} radius="md" align="center">
    **localStorage**
    <text color="secondary" size="xs">Stores the string</text>
  </box>
  <row justify="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </row>
  <box background="rgba(22,163,74,0.09)" padding={3} radius="md" align="center">
    **JSON.parse()**
    <text color="secondary" size="xs">Converts the string back into JavaScript data</text>
  </box>
</box>

See? These aren't concepts you should magically know. They need to be taught.

## 3. How we'll prepare for FileSure

I want to divide your preparation into three levels.

**Level 1 — Become comfortable reading AI-generated code**

- JavaScript fundamentals.
- Functions, arrays and objects.
- DOM manipulation.
- Events and event delegation.
- Browser APIs like localStorage.
- Async JavaScript and Fetch API.

**Level 2 — Become comfortable reviewing code**

- Input validation.
- Error handling.
- Debugging using DevTools.
- Edge cases.
- Security basics.
- Understanding code architecture.

**Level 3 — Become comfortable building with AI**

- Breaking requirements into features.
- Writing effective prompts.
- Asking for architecture before implementation.
- Reviewing generated code.
- Testing and debugging.
- Making independent engineering decisions.

These levels will overlap. We don't need to finish an entire JavaScript course before building anything.

## 4. One important change to my mentoring approach

From now on, whenever you share Claude-generated code with me:

1. I'll first identify which concepts you already know.
2. I'll identify unfamiliar concepts.
3. I'll teach the unfamiliar concepts using small examples.
4. Then we'll examine how Claude used them.
5. Finally, you'll explain the code back to me.

I won't expect you to identify a bug involving an API you've never studied.

And I won't dump 20 corrections on you at once.

This also fits your existing JavaScript learning path: we'll build on your DOM knowledge rather than restarting everything. <MemoryCite />

---

## 5. What I want you to do right now

Forget the seven issues in ChatGPT's review for a moment.

I want to establish your current understanding.

Tell me honestly:

**When Claude generated your To-Do application, did you understand how the application stored tasks and retrieved them after refreshing the page, or did you simply see that it worked?**

There's no wrong answer.

We're not preparing you to look like someone who knows everything. We're preparing you to become someone who can learn unfamiliar technologies, understand code, and build software independently.

That's what will matter in your FileSure take-home assignment. ❤️

## 9. User · 26 December 2026, 18:59:31 IST

which relationship?

## 10. ChatGPT · 26 December 2026, 18:59:32 IST

I meant the relationship between **JavaScript objects, JSON, and localStorage**.

Think of it this way:

1. **JavaScript object:** The data format JavaScript understands and works with.
2. **JSON:** A text format used to represent data.
3. **localStorage:** A browser facility that stores data as strings.

They work together like this:

```javascript
// 1. Create a JavaScript object
const user = {
    name: "Pratham",
    age: 21
};

// 2. Convert object into a JSON string
const jsonData = JSON.stringify(user);

// 3. Save the string in localStorage
localStorage.setItem("user", jsonData);

// 4. Retrieve the string
const savedData = localStorage.getItem("user");

// 5. Convert it back into a JavaScript object
const userObject = JSON.parse(savedData);

console.log(userObject.name); // Pratham
```

**The relationship to remember:**

- `JSON.stringify()` → JavaScript data to JSON string.
- `localStorage.setItem()` → Stores that string.
- `localStorage.getItem()` → Retrieves that string.
- `JSON.parse()` → JSON string back to JavaScript data.

### Quick understanding check

If I write:

```javascript
const data = '{"name":"Pratham"}';
```

Is `data` a JavaScript object or a string?

Take a guess. 😊

## 11. User · 26 December 2026, 18:59:51 IST

string

## 12. ChatGPT · 26 December 2026, 18:59:52 IST

<badge color="success">Correct! 🎯</badge>

Exactly. `data` is a **string**, because it's enclosed in quotes.

Now look at this:

```javascript
const user = JSON.parse(data);
```

What is `user` now?

A. String  
B. JavaScript object  

And tell me why. 😊

## 13. User · 26 December 2026, 19:02:02 IST

Javascript object as json.parse() will convert the string into object

## 14. ChatGPT · 26 December 2026, 19:02:01 IST

<badge color="success">Exactly right! 🎯</badge>

You've understood the basic conversion.

```javascript
const data = '{"name":"Pratham"}'; // String

const user = JSON.parse(data);   // JavaScript object

console.log(user.name);          // Pratham
```

One small distinction to remember: JSON can represent arrays, strings, numbers, booleans and `null` too. So `JSON.parse()` converts JSON text into the corresponding JavaScript value, not necessarily an object.

### Next question

What do you think this code does?

```javascript
const user = {
    name: "Pratham",
    age: 21
};

const data = JSON.stringify(user);

console.log(typeof data);
```

What will the output be, and why?

We're building your understanding one concept at a time. 😊

## 15. User · 26 December 2026, 19:03:18 IST

string

## 16. ChatGPT · 26 December 2026, 19:03:19 IST

<badge color="success">Correct! 🎯</badge>

`JSON.stringify()` converts the JavaScript object into a JSON string.

So:

```javascript
console.log(typeof data);
```

Output:

```text
string
```

You've now understood the two most important conversions:

| Method | Conversion |
|---|---|
| `JSON.stringify()` | JavaScript value → JSON string |
| `JSON.parse()` | JSON string → JavaScript value |

### Let's connect this to your To-Do application.

Suppose Claude wrote:

```javascript
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
```

**Question:** Why do we use `JSON.stringify(tasks)` instead of directly writing `tasks` into localStorage?

Think about what localStorage stores. 😊

## 17. User · 26 December 2026, 19:03:38 IST

localstorage cannot store object

## 18. ChatGPT · 26 December 2026, 19:03:39 IST

<badge color="success">Correct! 🎯</badge>

More precisely, localStorage stores **strings**, not JavaScript objects directly.

If you try:

```javascript
const user = { name: "Pratham" };

localStorage.setItem("user", user);
```

JavaScript converts the object to a string, but you'll get:

```text
[object Object]
```

That's not the data representation we want.

Instead:

```javascript
localStorage.setItem("user", JSON.stringify(user));
```

Now the data is stored correctly as JSON text.

**Look at what you've learned:**

- Objects and strings are different data types.
- JSON represents structured data as text.
- `stringify()` converts data into JSON text.
- `parse()` converts JSON text back into JavaScript values.
- localStorage persists strings in the browser.

### Next concept: Let's understand `try...catch`.

You saw this in Claude's code:

```javascript
try {
    const data = JSON.parse(savedData);
} catch (error) {
    console.log("Something went wrong");
}
```

Before I explain it, one question:

**What do you think happens if `JSON.parse()` receives an invalid JSON string?**

For example:

```javascript
JSON.parse("hello");
```

Does JavaScript:

A. Return `undefined`

B. Throw an error

C. Convert `"hello"` into an object

Take a guess. 😊

## 19. User · 26 December 2026, 19:04:15 IST

now enough of this. give me an overview what did i do today for Filesure

## 20. ChatGPT · 26 December 2026, 19:04:17 IST

Today, you completed your first dedicated **FileSure AI-assisted development preparation session**.

And importantly, you learned something beyond simply building a To-Do application: how to approach code written by AI.

## FileSure — Today's Progress (26 December 2026)

<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Today's assignment**
    <badge color="success">Practical completed</badge>
  </row>
  <title size="2xl" color="success">AI-assisted To-Do application</title>
  You used Claude to build a simple JavaScript application and ChatGPT to review the generated code.
  <divider color="subtle"/>
  **What you accomplished**
  <list marker="number" gap={2}>
    <list-item>Learned about AI coding assistants and prompting.</list-item>
    <list-item>Asked Claude to explain the application architecture before generating code.</list-item>
    <list-item>Generated a To-Do application using HTML, CSS and JavaScript.</list-item>
    <list-item>Tested the generated application.</list-item>
    <list-item>Obtained a detailed senior-level code review from ChatGPT.</list-item>
    <list-item>Recognised the gap between code that works and code that handles unexpected situations.</list-item>
    <list-item>Started learning unfamiliar JavaScript concepts rather than blindly accepting AI-generated corrections.</list-item>
  </list>
</box>

## What you learned technically

We spent time understanding one important concept in particular:

**JavaScript objects ↔ JSON strings ↔ localStorage**

You can now explain:

| Concept | Your understanding |
|---|---|
| `JSON.stringify()` | Converts JavaScript data into JSON text |
| `JSON.parse()` | Converts JSON text into JavaScript values |
| `localStorage` | Stores strings in the browser |
| `typeof` | Checks the data type of a value |

You also encountered concepts that need further study:

- `try...catch`
- Data validation
- `Array.isArray()`
- `find()` and `filter()`
- Unique IDs
- Event delegation
- XSS and basic security

We haven't mastered these yet, and that's perfectly fine.

## What today's exercise taught us

There was one particularly important realisation today:

**Working application ≠ reliable application.**

Claude generated code that worked under normal conditions. ChatGPT identified situations where it might fail.

You also realised that you need foundational knowledge to understand and evaluate those reviews.

That's an important discovery before your FileSure take-home assignment.

## What remains to be done

I wouldn't call today's assignment completely finished until you've done these:

- [ ] Introduce one intentional bug and debug it.
- [ ] Complete the `AI_CODING_LEARNINGS.md` notes.
- [ ] Learn the remaining unfamiliar concepts gradually.

No need to finish all the code-review corrections today.

## My assessment

<badge color="success">Good progress</badge>

Today wasn't about writing impressive JavaScript. It was about discovering how AI-assisted development actually works.

Your next preparation sessions should progressively develop three abilities:

1. **JavaScript knowledge:** Understand the code AI generates.
2. **Software engineering:** Understand architecture, testing, debugging and code quality.
3. **AI collaboration:** Give instructions, review output and independently verify results.

**One thing I want you to remember:** Claude can write code for you, ChatGPT can review it, but you need to develop the judgment to decide whether their work is correct.

That's the developer we're preparing you to become. ❤️
