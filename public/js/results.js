// Turns the entries from checkList() into the words shown on the page.
// This file never validates anything and never touches the page, so Node can test it.
// It returns plain text. The page must show it with textContent, never as HTML (SEC-6).
// IDs such as UX-6 refer to docs/requirements.md.

import { normalize } from "./identifiers.js";
import { MAX_LOOKUPS } from "./list.js";

const RESULTS_PER_STEP = 100; // UX-6
const MAX_SHOWN_CHARACTERS = 100; // IN-12

const DECODED = "Decoded from CIN"; // DATA-1
const FROM_REGISTER = "From register";
const NOT_GIVEN = "The register does not give this.";

// What an entry that is not valid appears to be (section 8).
const APPEARS_TO_BE = {
  CIN: "Entered as a CIN (company)",
  LLPIN: "Entered as an LLPIN (LLP)",
  FOREIGN: "Foreign company number",
  UNKNOWN: "Not recognised",
};

// The label says "format" because we have not checked that the company or LLP exists.
export function getStatus(entry) {
  if (entry.valid) return { name: "valid", label: "Valid format" };
  if (entry.kind === "FOREIGN") return { name: "unsupported", label: "Not supported" };
  return { name: "invalid", label: "Invalid format" };
}

// The details to show for one entry, in order. Each has { label, value, source, note }.
// source and note are null when there is nothing to say.
// result is what the register lookup gave, if there is one. Its outcome is "waiting" until the reply.
export function getDetails(entry, result) {
  const { kind, valid, decoded } = entry;
  if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];

  const record = result?.outcome === "found" ? result.record : null;
  if (kind === "LLPIN") {
    const whyMissing = record ? NOT_GIVEN : "An LLPIN does not contain this.";
    const whyNoYear = record?.dateIsWrong ? "The register's date is not usable." : whyMissing;
    return [
      detail("Company or LLP", decoded.entity),
      detail("Listing", "Not applicable to LLPs"),
      registerDetail("State", record?.state, entry, result, whyMissing),
      registerDetail("Year of incorporation", record?.year, entry, result, whyNoYear),
      detail("Company type", "LLP"),
    ];
  }

  const { entity, listing, state, year, type } = decoded;
  const details = [
    detail("Company or LLP", entity),
    companyDetail("Listing", record?.listing, listing, `The CIN indicates the listing as ${listing}.`),
    companyDetail("State", record?.state, state.name ?? notKnown(state.code),
      `The CIN indicates the state as ${state.name ?? `code ${state.code}`}.`),
    companyDetail("Year of incorporation", record?.year, year.code, `The CIN indicates the year as ${year.code}.`),
    detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
  ];
  if (record) {
    if (record.dateIsWrong) details[3].note = "The register's date is not usable, so this year comes from the CIN."; // OUT-5
    // Not the same thing as the type: a Section 8 company can be class "Private" (OUT-4).
    details.push(registerDetail("Class in the register", record.companyClass, entry, result, NOT_GIVEN));
  }
  return details;
}

function detail(label, value, source = null, note = null) {
  return { label, value, source, note };
}

// A detail that both can give. The register's value comes first, and a note gives the CIN's
// value if it is different (OUT-3). Without a register value, the CIN's is used (OUT-2).
function companyDetail(label, inRegister, inCin, noteIfDifferent) {
  if (!inRegister) return detail(label, inCin, DECODED);
  return detail(label, String(inRegister), FROM_REGISTER, isSame(inRegister, inCin) ? null : noteIfDifferent);
}

// The register writes "and" where our state names have "&".
function isSame(inRegister, inCin) {
  const simplify = (value) => String(value).toLowerCase().replaceAll("&", "and");
  return simplify(inRegister) === simplify(inCin);
}

// A detail that only the register can give.
function registerDetail(label, value, entry, result, whyMissing = null) {
  if (value) return detail(label, String(value), FROM_REGISTER);
  return detail(label, isPastLimit(entry, result) ? "Not checked" : "Not available", null, whyMissing);
}

// Never looked up, because of the limit of 25. That is not the same as looked up without success (ST-2).
function isPastLimit(entry, result) {
  return !result && entry.lookup === "limit_reached";
}

// An entry past the limit can be waiting too, if an earlier check has already asked about it.
function isWaiting(entry, result) {
  return result ? result.outcome === "waiting" : !isPastLimit(entry, result);
}

function notKnown(code) {
  return `Not known (code ${code})`;
}

// ---------- The register ----------
// Kept apart from the format: a lookup never makes an entry valid or invalid (VAL-2).

// What the register says about one entry: { state, details, messages }, or null if the entry is not valid.
// state is "waiting", "found", "not_found", "unavailable" or "not_checked".
// details are the name and status, which are never left out once the answer is known (section 8).
export function getRegister(entry, result) {
  if (!entry.valid) return null;
  if (isWaiting(entry, result)) {
    return { state: "waiting", details: [], messages: ["Checking the register…"] };
  }

  const record = result?.outcome === "found" ? result.record : null;
  const details = [
    registerDetail("Name", record?.name, entry, result),
    registerDetail("Status", record?.status, entry, result),
  ];
  if (record) {
    const messages = hasMissingDetails(entry.kind, record)
      ? ["We found this record, but some details are missing from the register."]
      : [];
    return { state: "found", details, messages };
  }
  if (!result) {
    return { state: "not_checked", details, messages: [
      `Register not checked — lookup limit reached. We check up to ${MAX_LOOKUPS} identifiers at a time. Submit this one again separately to check it.`,
    ] };
  }
  if (result.outcome === "not_found") {
    const messages = ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."];
    if (entry.decoded.state?.code === "CT") messages.push("The copy appears to have no Chhattisgarh companies."); // DATA-8
    return { state: "not_found", details, messages };
  }
  if (result.reason === "record_too_large") { // waiting does not make it smaller, so never suggest that (ST-5)
    return { state: "unavailable", details, messages: [
      "The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue.",
    ] };
  }
  const reason = result.reason === "rate_limited" ? ", because the register is receiving too many requests" : "";
  return { state: "unavailable", details, messages: [
    `The format is valid, but registration information could not be retrieved right now${reason}. Try again in a few minutes.`,
  ] };
}

// Details that LLPs do not have never count as missing (ST-3).
function hasMissingDetails(kind, { name, status, listing, state, year, companyClass }) {
  const expected = kind === "LLPIN" ? [name, status, state, year] : [name, status, listing, state, year, companyClass];
  return expected.some((value) => !value);
}

// Such as "Register: 2 found, 1 not found." Give this ALL the entries, like summarize().
// results is a Map from identifier to lookup result.
export function summarizeRegister(entries, results) {
  const states = entries.map((entry) => getRegister(entry, results.get(entry.normalized))?.state);
  const count = (state) => states.filter((other) => other === state).length;

  const waiting = count("waiting");
  if (waiting > 0) return `Checking the register for ${formatNumber(waiting)} ${waiting === 1 ? "entry" : "entries"}…`;

  const labels = { found: "found", not_found: "not found", unavailable: "unavailable", not_checked: "not checked" };
  const parts = Object.entries(labels)
    .filter(([state]) => count(state) > 0)
    .map(([state, label]) => `${formatNumber(count(state))} ${label}`);
  if (parts.length === 0) return ""; // nothing valid, so nothing was looked up

  const reassurance = count("unavailable") > 0 ? " The format results above are not affected." : "";
  return `Register: ${parts.join(", ")}.${reassurance}`;
}

// ---------- Showing entries ----------

// The entry as the user typed it, without blank characters at the ends, and shortened
// if it is very long (IN-12). entry.original itself is never changed.
export function getShownText({ original, normalized }) {
  // normalize() removes only the ends and keeps the length of the rest. So we need
  // only find where the text starts. Its own rule decides what counts as blank.
  let start = 0;
  while (start < original.length && normalize(original[start]) === "") start++;
  const text = original.slice(start, start + normalized.length);

  const characters = [...text]; // by character, so an emoji is never cut in half
  if (characters.length <= MAX_SHOWN_CHARACTERS) return text;
  return `${characters.slice(0, MAX_SHOWN_CHARACTERS).join("")}…`;
}

// Characters that look like nothing or like an ordinary space: control and formatting
// characters, unusual spaces, and others such as U+2800. An ordinary space is not included.
const INVISIBLE = /((?! )[\p{Cc}\p{Cf}\p{Z}\p{Default_Ignorable_Code_Point}\u2800])/u;

// Splits text into parts for the page. An invisible character becomes its code, so that the
// user can see it (UX-9). This is only for display: the text that is checked never changes.
export function splitInvisible(text) {
  // The brackets in INVISIBLE make split() keep the characters it splits at.
  return text.split(INVISIBLE).filter((part) => part !== "").map((part) => {
    if (!INVISIBLE.test(part)) return { text: part, invisible: false };
    const code = part.codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
    return { text: `U+${code}`, invisible: true };
  });
}

export function needsAttention(entry) {
  return !entry.valid || entry.warnings.length > 0;
}

// Always give this ALL the entries, not only those on the page (UX-7).
export function filterEntries(entries, onlyNeedsAttention) {
  return onlyNeedsAttention ? entries.filter(needsAttention) : entries;
}

// The next group to add to the page, after those already there (UX-6).
export function getNextEntries(entries, alreadyShown) {
  return entries.slice(alreadyShown, alreadyShown + RESULTS_PER_STEP);
}

// Such as "4 entries: 2 with a valid format, 2 with an invalid format. 1 repeat." (ST-4)
// Always give this ALL the entries. Repeats and warnings overlap with the other counts,
// so they come after the full stop.
export function summarize(entries) {
  const count = (matches) => entries.filter(matches).length;
  const valid = count((entry) => getStatus(entry).name === "valid");
  const invalid = count((entry) => getStatus(entry).name === "invalid");
  const unsupported = count((entry) => getStatus(entry).name === "unsupported");
  const repeats = count((entry) => entry.sameAsLine !== null);
  const warned = count((entry) => entry.warnings.length > 0);

  const statuses = [];
  if (valid > 0) statuses.push(`${formatNumber(valid)} with a valid format`);
  if (invalid > 0) statuses.push(`${formatNumber(invalid)} with an invalid format`);
  if (unsupported > 0) statuses.push(`${formatNumber(unsupported)} not supported`);

  let summary = `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}: ${statuses.join(", ")}.`;
  if (repeats > 0) summary += ` ${formatNumber(repeats)} ${repeats === 1 ? "repeat" : "repeats"}.`;
  if (warned > 0) summary += ` ${formatNumber(warned)} with a warning.`;
  return summary;
}

function formatNumber(number) {
  return number.toLocaleString("en-US");
}
