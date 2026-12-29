// Validation and decoding rules, shared by the browser and the backend.
// Use only plain JavaScript here: no document, no process.env, no secrets.
// IDs such as CIN-1 refer to docs/requirements.md.

import { STATES, COMPANY_TYPES, TYPE_NOTES } from "./codes.js";

const CIN_LENGTH = 21;
const OLDEST_EXPECTED_YEAR = 1850; // our assumption, so it only causes a warning (CIN-15)

// The sections of a CIN. Positions count from 1, as in the error messages.
const CIN_SECTIONS = [
  { code: "CIN_LISTING", from: 1, to: 1, pattern: /^[LU]$/, label: "", rule: "L (listed) or U (unlisted)" },
  { code: "CIN_INDUSTRY", from: 2, to: 6, pattern: /^[0-9]{5}$/, label: "industry code", rule: "5 digits" },
  { code: "CIN_STATE", from: 7, to: 8, pattern: /^[A-Z]{2}$/, label: "state code", rule: "2 letters" },
  { code: "CIN_YEAR", from: 9, to: 12, pattern: /^[0-9]{4}$/, label: "year", rule: "4 digits" },
  { code: "CIN_TYPE", from: 13, to: 15, pattern: /^[A-Z]{3}$/, label: "company type", rule: "3 letters" },
  { code: "CIN_NUMBER", from: 16, to: 21, pattern: /^[0-9]{6}$/, label: "registration number", rule: "6 digits" },
];

const INVISIBLE = /[\p{Cc}\p{Cf}]/u; // control and formatting characters
const SPACE_OR_INVISIBLE = /[\s\p{Cc}\p{Cf}]/u;

// Checks one CIN. "valid" is only about the format, not whether the company exists.
// Anything that is not text (null, a number, a list...) is invalid with NOT_TEXT.
// It is never converted to text, because ["L17110..."] would then pass as a CIN.
// currentYear comes from our own code (see currentYearInIndia), never from the user.
// errors make a CIN invalid. warnings only ask the user to look closer (CIN-16).
export function checkCin(original, currentYear) {
  if (!Number.isInteger(currentYear)) {
    throw new TypeError("checkCin needs the current year as a whole number");
  }

  if (typeof original !== "string") {
    const error = { code: "NOT_TEXT", message: "This entry is not text, so it cannot be checked." };
    return { original, normalized: "", valid: false, errors: [error], warnings: [], decoded: null };
  }

  const normalized = normalize(original);
  const errors = findCinErrors(normalized);
  const valid = errors.length === 0;
  const decoded = valid ? decodeCin(normalized) : null;

  return {
    original,
    normalized,
    valid,
    errors,
    warnings: valid ? findCinWarnings(decoded, currentYear) : [],
    decoded,
  };
}

// The year in India at a given moment (CIN-17). Never uses the computer's own time zone,
// because a server on UTC reaches each new year 5½ hours after India does.
export function currentYearInIndia(now = new Date()) {
  const options = { timeZone: "Asia/Kolkata", year: "numeric" };
  return Number(new Intl.DateTimeFormat("en-US", options).format(now));
}

// Cleans up both ends (IN-4) and capitalises a-z (IN-5). Never changes the middle (IN-7).
// Returns "" for anything that is not text, so it never throws.
export function normalize(text) {
  if (typeof text !== "string") return "";

  let start = 0;
  let end = text.length;
  while (start < end && SPACE_OR_INVISIBLE.test(text[start])) start++;
  while (end > start && SPACE_OR_INVISIBLE.test(text[end - 1])) end--;

  // toUpperCase() on the whole text would also turn "ß" into "SS".
  return text.slice(start, end).replace(/[a-z]/g, (letter) => letter.toUpperCase());
}

function findCinErrors(cin) {
  // [...cin] splits by character, so an emoji counts as 1. cin.length would say 2.
  const characters = [...cin];
  const errors = [];

  if (characters.length !== CIN_LENGTH) {
    errors.push({
      code: "CIN_LENGTH",
      message: `A CIN has ${CIN_LENGTH} characters. This one has ${characters.length}.`,
    });
  }

  const characterError = findCharacterError(characters);
  if (characterError) errors.push(characterError);

  // With the wrong length, every later position has shifted, so checking
  // the sections would give misleading errors (CIN-10).
  if (characters.length !== CIN_LENGTH) return errors;

  for (const section of CIN_SECTIONS) {
    const found = characters.slice(section.from - 1, section.to).join("");
    if (!section.pattern.test(found)) {
      errors.push({ code: section.code, message: sectionMessage(section, found) });
    }
  }
  return errors;
}

function findCharacterError(characters) {
  const problems = [];
  characters.forEach((character, index) => {
    if (!/^[A-Z0-9]$/.test(character)) {
      problems.push(`${describe(character)} at position ${index + 1}`);
    }
  });
  if (problems.length === 0) return null;

  // Name the first 3 only, so a badly wrong line still gives a short message.
  const extra = problems.length - 3;
  const list = problems.slice(0, 3).join(", ") + (extra > 0 ? `, and ${extra} more` : "");
  return { code: "CIN_CHARACTERS", message: `A CIN has only letters and digits. Found ${list}.` };
}

function describe(character) {
  if (INVISIBLE.test(character)) return "an invisible character";
  if (/\s/.test(character)) return "a space";
  return `"${character}"`;
}

function sectionMessage({ from, to, label, rule }, found) {
  const place = from === to ? `Position ${from}` : `Positions ${from}–${to} (${label})`;
  let message = `${place} must be ${rule}. Found "${found}".`;

  if (rule.endsWith("digits")) {
    if (found.includes("O")) message += " Did you mean the number 0 instead of the letter O?";
    if (found.includes("I")) message += " Did you mean the number 1 instead of the letter I?";
  }
  return message;
}

// Only call this with a CIN that has no errors.
// null means "we cannot say", so the page never has to guess.
function decodeCin(cin) {
  const stateCode = cin.slice(6, 8);
  const yearCode = cin.slice(8, 12);
  const typeCode = cin.slice(12, 15);

  return {
    entity: "Company",
    listing: cin[0] === "L" ? "Listed" : "Unlisted",
    state: { code: stateCode, name: STATES[stateCode] ?? null },
    year: { code: yearCode, value: Number(yearCode) }, // even if it is in the future
    type: {
      code: typeCode,
      meaning: COMPANY_TYPES[typeCode] ?? null,
      note: TYPE_NOTES[typeCode] ?? null,
    },
  };
}

// Reads the decoded details and never changes them.
function findCinWarnings({ state, year, type }, currentYear) {
  const warnings = [];

  if (state.name === null) {
    warnings.push({
      code: "UNKNOWN_STATE_CODE",
      message: `State code "${state.code}" is not in our list. It may be new, so this does not make the CIN invalid.`,
    });
  }
  if (year.value > currentYear) {
    warnings.push({
      code: "FUTURE_YEAR",
      message: `The year ${year.code} is in the future. Check for a typing mistake.`,
    });
  }
  if (year.value < OLDEST_EXPECTED_YEAR) {
    warnings.push({
      code: "VERY_OLD_YEAR",
      message: `The year ${year.code} is unusually early. Check for a typing mistake.`,
    });
  }
  if (type.meaning === null) {
    warnings.push({
      code: "UNKNOWN_TYPE_CODE",
      message: `We do not have a confirmed meaning for company type "${type.code}". This does not make the CIN invalid.`,
    });
  }
  return warnings;
}
