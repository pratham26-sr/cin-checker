# Code Review

| | |
|---|---|
| Tool | ChatGPT, project "FileSure" |
| Started | 26 December 2026, 16:35:48 IST |
| Last updated | 26 December 2026, 16:46:39 IST |
| Messages | 1 from the user, 1 from ChatGPT |
| Conversation ID | `6b2f9f8c-33ac-83ee-819b-7bd1c04b5ccc` |

---

## 1. User · 26 December 2026, 16:36:23 IST

<!-- Added by the export: shown as plain text, because GitHub would hide the HTML tags in this message. -->

```text
Act as a senior JavaScript developer reviewing code written by an AI coding assistant.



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

Do not rewrite the entire application. I want to learn to review code independently.





\<index.html> below

\<!DOCTYPE html>\
\<html lang="en">\
\<head>\
&#x20; \<meta charset="UTF-8">\
&#x20; \<meta name="viewport" content="width=device-width, initial-scale=1">\
&#x20; \<title>To-Do List\</title>\
&#x20; \<link rel="stylesheet" href="style.css">\
\</head>\
\<body>\
&#x20; \<main class="app">\
&#x20;   \<h1>To-Do List\</h1>\
\
&#x20;   \<form id="task-form">\
&#x20;     \<input id="task-input" type="text" placeholder="What needs doing?" aria-label="New task" autocomplete="off">\
&#x20;     \<button type="submit">Add task\</button>\
&#x20;   \</form>\
\
&#x20;   \<ul id="task-list">\</ul>\
&#x20;   \<p id="empty-message">No tasks yet. Add your first one above.\</p>\
&#x20; \</main>\
\
&#x20; \<!-- At the end of body, so the elements above already exist -->\
&#x20; \<script src="script.js">\</script>\
\</body>\
\</html>
```

<details>
<summary>File attached by the user: script.js</summary>

```js
// ---------- Elements ----------
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

// ---------- Storage ----------
const STORAGE_KEY = "tasks";

function loadTasks() {
  try {
    // getItem returns null on the first visit, so fall back to []
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return []; // saved text was unreadable
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ---------- State ----------
let tasks = loadTasks();

// ---------- Render ----------
function renderTasks() {
  list.innerHTML = ""; // clear, then rebuild from the array

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.dataset.id = task.id; // remembers which task this row is
    if (task.completed) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark as done");

    const text = document.createElement("span");
    text.textContent = task.text; // never runs input as HTML

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";

    li.append(checkbox, text, deleteButton);
    list.append(li);
  });

  emptyMessage.hidden = tasks.length > 0;
}

// Every change ends the same way
function update() {
  saveTasks();
  renderTasks();
}

// ---------- Events ----------
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page reload

  const text = input.value.trim();
  if (text === "") return;

  tasks.push({ id: Date.now(), text: text, completed: false });
  input.value = "";
  update();
});

// Event delegation: one listener handles every row
list.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id); // dataset values are strings

  if (event.target.matches(".delete")) {
    tasks = tasks.filter((task) => task.id !== id);
    update();
  } else if (event.target.matches("input[type='checkbox']")) {
    const task = tasks.find((task) => task.id === id);
    task.completed = event.target.checked;
    update();
  }
});

// ---------- Start ----------
renderTasks();

```

</details>

<details>
<summary>File attached by the user: style.css</summary>

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 48px 16px;
  font-family: "Trebuchet MS", Verdana, sans-serif;
  background: #e8eef7;
  color: #16213a;
}

.app {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px;
  background: #fff;
  border-top: 8px solid #2446a8;
}

h1 { margin-top: 0; }

/* Flexbox: input takes the free space, button stays its own size */
form { display: flex; gap: 8px; }

input[type="text"] { flex: 1; min-width: 0; }

input[type="text"], button {
  font: inherit;
  padding: 10px 12px;
  border: 1px solid #9aa8c4;
  border-radius: 4px;
}

button { cursor: pointer; background: #fff; color: #16213a; }

form button {
  background: #2446a8;
  border-color: #2446a8;
  color: #fff;
}

ul { list-style: none; padding: 0; }

/* Ruled lines, like a notebook */
li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #c9d6ee;
}

li span { flex: 1; overflow-wrap: anywhere; }

li.completed span {
  text-decoration: line-through;
  color: #6b7690;
}

#empty-message { color: #6b7690; }

```

</details>

<details>
<summary>ChatGPT's reasoning notes · 16:36:29</summary>

**Reviewing the task app**

I’m checking data validation, storage failures, ID collisions, stale elements, and event delegation. The main risks are malformed persisted data, exceptions preventing rendering, and nested-button clicks not being handled reliably.

**Reviewed the task app**

</details>

<details>
<summary>ChatGPT's reasoning notes · 16:37:13</summary>

**Reviewed task app storage and event handling**

</details>

*Worked for 49s*

## 2. ChatGPT · 26 December 2026, 16:36:39 IST

# Senior JavaScript Code Review — To-Do Application

<badge color="success">Overall: Good beginner-level implementation</badge> <badge color="warning">Needs improvements before production</badge>

First, an important observation: **the AI assistant has written reasonably structured code.** This isn't a bad implementation. In fact, several decisions are good software engineering practices.

However, there are some issues that I would expect a developer to catch during a proper code review.

I'll review it as if this were a pull request from another developer.

## 1. Architecture review

Your application follows a simple architecture:

<box border radius="lg" padding={3} gap={3}>
  <box background="rgba(59,130,246,0.10)" radius="md" padding={3} align="center">
    **User interaction**

    <text color="secondary" size="xs">Add task / Delete task / Complete task</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(59,130,246,0.10)" radius="md" padding={3} align="center">
    **Event listeners**

    <text color="secondary" size="xs">Submit handler / Delegated click handler</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="rgba(59,130,246,0.10)" radius="md" padding={3} align="center">
    **Application state**

    <text color="secondary" size="xs">let tasks = loadTasks()</text>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <grid columns={2} gap={2}>
    <grid-item>
      <box background="rgba(34,197,94,0.10)" padding={3} radius="md" align="center">
        **localStorage**

        <text color="secondary" size="xs">Persistence</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(34,197,94,0.10)" padding={3} radius="md" align="center">
        **renderTasks()**

        <text color="secondary" size="xs">DOM updates</text>
      </box>
    </grid-item>
  </grid>
</box>

This is a reasonable architecture for a small vanilla JavaScript application.

The important design decision is that `tasks` is the source of truth.

You modify the array, save it, and regenerate the UI.

That's a good pattern.

**My assessment:** Don't introduce classes, Redux, complex state management, or a framework just to improve this application. That would be unnecessary complexity.

---

## 2. Logical mistakes and potential bugs

### Issue 1 — `loadTasks()` doesn't validate the stored data

<badge color="danger">Important</badge>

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

| localStorage value | Result |
|---|---|
| `null` | `[]` due to fallback |
| `[]` | Works |
| `{"name":"John"}` | Object, not array |
| `"hello"` | String, not array |
| `123` | Number |
| `[null]` | Array, but invalid task |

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

```text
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

---

### Issue 2 — `saveTasks()` can throw an exception

<badge color="danger">Important</badge>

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

---

### Issue 3 — `Date.now()` is being used as a unique ID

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

---

### Issue 4 — `task.find()` might return undefined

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

```text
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

---

### Issue 5 — Event delegation has a small weakness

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

---

## 3. Security review

This is particularly important because the application accepts user input and dynamically creates DOM elements.

### Issue 6 — Is the application vulnerable to XSS?

<badge color="success">Good implementation</badge>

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

---

### Issue 7 — localStorage is not a trusted data source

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

---

## 4. localStorage implementation review

Let's evaluate the complete storage implementation.

| Requirement | Assessment |
|---|---|
| Uses `JSON.stringify()` | <badge color="success">Correct</badge> |
| Uses `JSON.parse()` | <badge color="success">Correct</badge> |
| Handles first visit | <badge color="success">Correct</badge> |
| Handles invalid JSON syntax | <badge color="success">Correct</badge> |
| Validates array structure | <badge color="danger">Missing</badge> |
| Validates individual tasks | <badge color="danger">Missing</badge> |
| Handles storage write failures | <badge color="danger">Missing</badge> |
| Uses a centralized storage key | <badge color="success">Good</badge> |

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

---

## 5. HTML and accessibility review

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

### A. Missing native validation attributes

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

### B. Checkbox accessibility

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

### C. Delete button accessibility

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

---

## 6. Unnecessary complexity and JavaScript practices

I don't see major unnecessary complexity. But there are a few things worth understanding.

### A. Rebuilding the entire list after every operation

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

### B. Repeated object creation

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

### C. Global application state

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

---

## 7. CSS review

I checked your `style.css` too.

Overall, it's simple and readable.

A few minor improvements:

| Area | Observation |
|---|---|
| Flexbox | Correctly used |
| `box-sizing` | Good universal reset |
| `overflow-wrap: anywhere` | Good for long task names |
| Responsive width | Reasonable |
| Focus indicators | Could be improved |
| Button hover | Missing |
| Color contrast | Worth checking |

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

---

## 8. Final code review scorecard

My assessment of the application:

| Category | Assessment |
|---|---|
| Overall architecture | Good |
| JavaScript readability | Good |
| DOM manipulation | Good |
| Event delegation | Good, minor improvement needed |
| Input handling | Good, can improve |
| Security | Good foundation |
| localStorage | Needs improvement |
| Error handling | Needs improvement |
| Accessibility | Needs improvement |
| Scalability | Suitable for a small app |

<box border radius="lg" padding={3} gap={2}>
  **My verdict**

  <title size="2xl" color="success" tabularNums>7.5/10</title>
  A good beginner project with a sensible structure. The biggest weaknesses are data validation, storage failure handling, and defensive event handling.

  It does not need a complete rewrite.
</box>

## 9. Your code-review assignment

Now I want you to do something important.

Don't immediately ask the AI to fix everything.

I want you to develop the ability to identify bugs independently.

Here are five exercises. Try them in order.

{@body const exercises = [{name:"Corrupt localStorage",task:"Store an object instead of an array in localStorage. Reload the application and explain what breaks.",hint:"Think about JSON.parse() versus Array.isArray()."},{name:"Test XSS",task:"Add an HTML image payload as a task. Verify whether JavaScript executes.",hint:"Inspect textContent and innerHTML."},{name:"Test duplicate IDs",task:"Temporarily generate identical IDs for two tasks. Delete one and observe what happens.",hint:"Follow the filter() operation."},{name:"Test storage failure",task:"Make saveTasks() throw an error. Try adding a task.",hint:"Follow the execution order inside update()."},{name:"Test event delegation",task:"Put a span inside the Delete button and click the span.",hint:"Compare matches() with closest()."}]}
{@body const [completed,setCompleted] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row align="center" justify="between">
    **Practical testing checklist**
    <badge color={completed.length===5?"success":"info"}>{completed.length}/5 completed</badge>
  </row>
  <box background="surface-tertiary" radius="full" height="7px" clip>
    <box background="#16A34A" height="7px" radius="full" width={`${completed.length*20}%`}/>
  </box>
  {#each exercises as ex,i}
    <checkbox key={i} checked={completed.includes(i)} onChange={v=>setCompleted(old=>v?[...old,i]:old.filter(x=>x!==i))}>
      **Test {i+1}: {ex.name}**

      {ex.task}

      <text color="secondary" size="xs">Hint: {ex.hint}</text>
    </checkbox>
  {/each}
</box>

## 10. Questions to check your understanding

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

---

**My recommendation:** Let's review this application interactively. Answer these five questions in your own words. I'll evaluate your understanding, correct misconceptions, and give you small debugging exercises where needed.

The goal isn't just to make this To-Do application work. It's to make you capable of reviewing code generated by Claude or ChatGPT without blindly trusting either of them.
