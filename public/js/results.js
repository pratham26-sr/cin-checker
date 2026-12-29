// Turns the entries from checkList() into the words shown on the page.
// This file never validates anything and never touches the page, so Node can test it.
// It returns plain text. The page must show it with textContent, never as HTML (SEC-6).
// IDs such as UX-6 refer to docs/requirements.md.

import { normalize } from "./identifiers.js";

const RESULTS_PER_STEP = 100; // UX-6
const MAX_SHOWN_CHARACTERS = 100; // IN-12

const DECODED = "Decoded from CIN"; // DATA-1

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
export function getDetails({ kind, valid, decoded }) {
  if (!valid) return [detail("Company or LLP", APPEARS_TO_BE[kind])];

  if (kind === "LLPIN") {
    const note = "An LLPIN does not contain this.";
    return [
      detail("Company or LLP", decoded.entity),
      detail("Listing", "Not applicable to LLPs"),
      detail("State", "Not available", null, note),
      detail("Year of incorporation", "Not available", null, note),
      detail("Company type", "LLP"),
    ];
  }

  const { entity, listing, state, year, type } = decoded;
  return [
    detail("Company or LLP", entity),
    detail("Listing", listing, DECODED),
    detail("State", state.name ?? notKnown(state.code), DECODED),
    detail("Year of incorporation", year.code, DECODED),
    detail("Company type", type.meaning ?? notKnown(type.code), DECODED, type.note),
  ];
}

function detail(label, value, source = null, note = null) {
  return { label, value, source, note };
}

function notKnown(code) {
  return `Not known (code ${code})`;
}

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
