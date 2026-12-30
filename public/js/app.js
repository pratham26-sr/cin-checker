// Connects the page: reads the text box, checks it, and shows the results.
// The rules are in identifiers.js and list.js. The wording is in results.js.
// lookup.js asks our backend about the register, after the format results are on the page.
// Everything is added with textContent, so pasted text can never run as HTML (SEC-6).

import { currentYearInIndia } from "./identifiers.js";
import { checkList } from "./list.js";
import { lookUpRegister, unavailable, WAIT_LIMIT_MS } from "./lookup.js";
import {
  filterEntries,
  getDetails,
  getNextEntries,
  getRegister,
  getShownText,
  getStatus,
  needsAttention,
  splitInvisible,
  summarize,
  summarizeRegister,
} from "./results.js";

const EXAMPLE = ["L17110MH1973PLC019786", "AAA-0565", "L17110MH1973PLC01978", "U74999DL2099PTC123456"].join("\n");
const UNEXPECTED_PROBLEM = "Something went wrong on our side. Your text is still here. Please try again.";
const STATUS_SYMBOLS = { valid: "✓", invalid: "✕", unsupported: "–" }; // never colour alone (UX-5)
const WAITING = { outcome: "waiting" }; // in place of an answer, while an identifier is being looked up

const find = (id) => document.getElementById(id);
const textBox = find("identifiers");
const inputError = find("input-error");
const checkButton = find("check-button");
const exampleButton = find("example-button");
const results = find("results");
const resultsHeading = find("results-heading");
const attentionFilter = find("filter-attention");
const resultList = find("result-list");
const moreButton = find("more-button");

let allEntries = []; // everything from the last check
let matchingEntries = []; // the entries that pass the filter
let shownCount = 0; // how many of those are on the page
let checkedText = null; // the exact text that gave the results on the page
let isDrawing = false; // true from pressing Check until the results are on screen

// identifier → WAITING, or the answer from the register. It covers everything asked about since the
// page was opened, whatever is in the text box now. The page does not ask about these again (UX-4).
const registerResults = new Map();

// Identifiers in a request that has not ended yet. The page may have stopped waiting for some of
// them, but our backend may still be working on them, so they are not sent again (UX-10).
const inOpenRequests = new Set();

textBox.addEventListener("input", safely(handleTextChange));
checkButton.addEventListener("click", safely(checkOnce));
exampleButton.addEventListener("click", safely(fillExample));
moreButton.addEventListener("click", safely(showMore));
find("filter-all").addEventListener("change", safely(applyFilter));
attentionFilter.addEventListener("change", safely(applyFilter));

// Wraps a function so that an unexpected error becomes a plain message.
// Results are hidden too, because they may be only half drawn.
function safely(action) {
  return async () => {
    try {
      await action();
    } catch (error) {
      console.error(`CIN Checker: ${error?.message}`); // the message only, not the stack trace
      showInputError(UNEXPECTED_PROBLEM);
    }
  };
}

// ---------- Checking ----------

// Pressing the button again does nothing until the first press has finished.
async function checkOnce() {
  if (isBusy()) return;
  isDrawing = true;
  updateCheckButton();
  try {
    check();
    await nextPaint();
  } finally {
    isDrawing = false;
    updateCheckButton();
  }
}

// Changed text can be checked straight away. Only text that still waits for the register cannot.
function isBusy() {
  const isWaiting = (entry) => registerResults.get(entry.normalized) === WAITING;
  return isDrawing || (textBox.value === checkedText && allEntries.some(isWaiting));
}

function updateCheckButton() {
  const busy = isBusy();
  checkButton.disabled = busy;
  checkButton.textContent = busy ? "Checking…" : "Check";
}

function check() {
  // The year is worked out on every check, because a page can stay open past New Year.
  const text = textBox.value;
  const { error, entries, identifiersToLookUp } = checkList(text, currentYearInIndia());
  if (error) {
    showInputError(error.message);
    return;
  }

  clearInputError();
  // Answers are kept while the page is open, so correcting one line does not look up
  // the others again. Failed lookups are forgotten, so they get another try.
  registerResults.forEach(({ outcome }, identifier) => {
    if (outcome === "unavailable") registerResults.delete(identifier);
  });
  allEntries = entries;
  showSummary();
  find("filter-all").checked = true;
  applyFilter();

  checkedText = text; // only now, because everything above has worked
  setOutdated(false);
  results.hidden = false;
  resultsHeading.scrollIntoView(); // on a phone, the results start below the screen
  resultsHeading.focus({ preventScroll: true });

  // Not awaited, so the format results never wait for the register (REL-2).
  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
}

function nextPaint() {
  return new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
}

// The user's text is never changed or removed (UX-3).
function showInputError(message) {
  clearResults();
  inputError.textContent = message;
  inputError.hidden = false;
  textBox.setAttribute("aria-invalid", "true");
  textBox.focus();
}

function clearInputError() {
  inputError.hidden = true;
  inputError.textContent = "";
  textBox.removeAttribute("aria-invalid");
}

// Old results stay while the user corrects the text, because they list the mistakes to fix.
// The browser fires "input" for typing, pasting, cutting and undoing, but not for our own changes.
function handleTextChange() {
  clearInputError();
  if (!results.hidden) setOutdated(textBox.value !== checkedText);
  updateCheckButton();
}

function setOutdated(isOutdated) {
  find("outdated-notice").hidden = !isOutdated;
  resultsHeading.textContent = isOutdated ? "Previous results" : "Results";
}

// Lookups that are still running carry on, and their answers are remembered.
function clearResults() {
  allEntries = []; // so a late answer has nothing to fill in, and cannot bring old results back
  setOutdated(false);
  results.hidden = true;
  resultList.replaceChildren();
  updateCheckButton();
}

function fillExample() {
  const wouldLoseText = textBox.value.trim() !== "" && textBox.value !== EXAMPLE;
  if (wouldLoseText && !window.confirm("Replace your text with the example?")) return;
  textBox.value = EXAMPLE;
  clearInputError();
  clearResults();
  textBox.focus();
}

// ---------- The register ----------

// Asks only about identifiers that nobody has asked about yet. The others already have an answer, or
// are in a request that is still open, and this check will share its answer. So the page never has two
// open requests for the same identifier, and two replies can never disagree about it (UX-4).
// After a lost connection the browser may still repeat a request by itself. We cannot prevent that.
async function startLookup(identifiers) {
  const unanswered = identifiers.filter((identifier) => !registerResults.has(identifier));
  for (const identifier of unanswered) registerResults.set(identifier, WAITING);

  const needed = unanswered.filter((identifier) => !inOpenRequests.has(identifier));
  if (needed.length === 0) return;
  for (const identifier of needed) inOpenRequests.add(identifier);

  // After the time limit the page stops waiting, so the user can go on. The request stays open.
  const timer = setTimeout(() => saveAnswers(needed.map(unavailable)), WAIT_LIMIT_MS);
  const answers = await lookUpRegister(needed); // never throws, and always ends
  clearTimeout(timer);
  for (const identifier of needed) inOpenRequests.delete(identifier);
  saveAnswers(answers);
}

function saveAnswers(answers) {
  for (const answer of answers) registerResults.set(answer.identifier, answer);
  updateCheckButton(); // before drawing, so that a problem there cannot leave the button off
  showAnswers(answers.map((answer) => answer.identifier));
}

// Fills in the entries on the page that were waiting for these answers. There may be none, because
// the user may have checked something else since. Entries drawn later will use registerResults.
function showAnswers(identifiers) {
  const isAnswered = (entry) => identifiers.includes(entry.normalized);
  if (!allEntries.some(isAnswered)) return;

  showRegisterSummary();
  matchingEntries.slice(0, shownCount).forEach((entry, position) => {
    if (isAnswered(entry)) fillEntry(resultList.children[position], entry);
  });
}

function showRegisterSummary() {
  find("register-summary").textContent = summarizeRegister(allEntries, registerResults);
}

// ---------- Showing results ----------

function showSummary() {
  const formatNumber = (number) => number.toLocaleString("en-US");
  find("summary").textContent = summarize(allEntries);
  showRegisterSummary();
  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
  find("filter-attention-text").textContent =
    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
}

// Filters every entry, then starts again from the first 100 matches (UX-7).
function applyFilter() {
  matchingEntries = filterEntries(allEntries, attentionFilter.checked);
  shownCount = 0;
  resultList.replaceChildren();
  find("nothing-to-show").hidden = matchingEntries.length > 0;
  showNextEntries();
}

// Builds the next group away from the page, then adds it in one step (UX-6).
function showNextEntries() {
  const group = document.createDocumentFragment();
  const entries = getNextEntries(matchingEntries, shownCount);
  for (const entry of entries) group.append(drawEntry(entry));
  resultList.append(group);
  shownCount += entries.length;

  const [shown, total] = [shownCount, matchingEntries.length].map((number) => number.toLocaleString("en-US"));
  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";

  const next = getNextEntries(matchingEntries, shownCount).length;
  moreButton.hidden = next === 0;
  moreButton.textContent = `Show ${next} more`;
}

// Moves the keyboard position to the first new result, because the button may disappear.
function showMore() {
  const firstNew = shownCount;
  showNextEntries();
  resultList.children[firstNew].focus({ preventScroll: true });
}

function drawEntry(entry) {
  const item = createElement("li", `result result-${getStatus(entry).name}`);
  item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
  fillEntry(item, entry);
  return item;
}

// Also used to fill an entry again when the register replies. The <li> itself stays,
// so the keyboard position is not lost.
function fillEntry(item, entry) {
  const result = registerResults.get(entry.normalized);
  item.replaceChildren();

  const head = createElement("div", "result-head");
  head.append(createElement("span", "result-line", `Line ${entry.line}`));
  // <bdi> keeps right-to-left text from affecting the text around it.
  const shownText = createElement("bdi", "result-text");
  appendVisible(shownText, getShownText(entry));
  head.append(shownText);
  if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
  head.append(drawStatus(getStatus(entry)));
  item.append(head);
  if (shownText.querySelector(".invisible-character")) {
    item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
  }

  if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));

  const register = getRegister(entry, result);
  if (register) item.append(drawRegister(register));

  const details = getDetails(entry, result);
  item.append(drawDetails(details), ...drawSources(details));
  if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
}

function drawRegister({ state, details, messages }) {
  const box = createElement("div", `register register-${state}`);
  if (details.length > 0) box.append(drawDetails(details), ...drawSources(details));
  for (const message of messages) box.append(createElement("p", "", message));
  return box;
}

function drawStatus({ name, label }) {
  const status = createElement("span", "result-status");
  const symbol = createElement("span", "result-symbol", STATUS_SYMBOLS[name]);
  symbol.ariaHidden = "true"; // screen readers read the label instead
  status.append(symbol, label);
  return status;
}

function drawMessages(messages, className, prefix = "") {
  const list = createElement("ul", className);
  for (const { message } of messages) {
    const line = createElement("li", "", prefix);
    appendVisible(line, message); // a message can quote what the user typed
    list.append(line);
  }
  return list;
}

// Adds text to an element, with a marked code in place of each invisible character (UX-9).
function appendVisible(element, text) {
  for (const part of splitInvisible(text)) {
    element.append(part.invisible ? createElement("span", "invisible-character", part.text) : part.text);
  }
}

function drawDetails(details) {
  const list = createElement("dl", "result-details");
  for (const { label, value, note } of details) {
    const row = document.createElement("div");
    const description = createElement("dd", "", value);
    if (note) description.append(createElement("small", "", note));
    row.append(createElement("dt", "", label), description);
    list.append(row);
  }
  return list;
}

// Says once where the details came from, such as "Decoded from CIN: listing, state" (DATA-1).
function drawSources(details) {
  const sources = new Set(details.map((detail) => detail.source).filter((source) => source !== null));
  return [...sources].map((source) => {
    const labels = details.filter((detail) => detail.source === source).map((detail) => detail.label.toLowerCase());
    return createElement("p", "result-source", `${source}: ${labels.join(", ")}`);
  });
}

function createElement(tag, className, text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}
