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

// ---------- Any kind of entry ----------

const MAX_LINE_LENGTH = 100;

// \p{Pd} is every kind of dash, including the plain hyphen. U+2212 is the minus sign.
const LLPIN = /^[A-Z]{3}-[0-9]{4}$/;
const LLPIN_WRONG_SEPARATOR = /^([A-Z]{3})(\s*[\p{Pd}\u2212]?\s*)([0-9]{4})$/u;
const LLPIN_PARTS = /^(.*?)(\s*[\p{Pd}\u2212][\s\p{Pd}\u2212]*)(.*)$/su;
const ANY_DASH = /[\p{Pd}\u2212]/u;

// How we decide what an entry is (ID-1). The FIRST match wins, so the order matters.
const RECOGNITION_RULES = [
  { type: "TOO_LONG", matches: (text, length) => length > MAX_LINE_LENGTH },
  { type: "MULTIPLE", matches: (text) => /[,;]/.test(text) || countCompleteIdentifiers(text) > 1 },
  { type: "LLPIN", matches: (text) => LLPIN.test(text) },
  { type: "CIN", matches: (text, length) => length === CIN_LENGTH },
  { type: "LLPIN", matches: (text, length) => LLPIN_WRONG_SEPARATOR.test(text) || (length <= 10 && ANY_DASH.test(text)) },
  { type: "CIN", matches: (text, length) => /^[LU][0-9]/.test(text) || looksLikeCin(text, length) },
  { type: "FOREIGN", matches: (text) => /^F[0-9]{5}$/.test(text) },
];

// Checks one entry of any kind. Gives the same result as checkCin, plus "kind":
// "CIN", "LLPIN", "FOREIGN" or "UNKNOWN" (ID-3).
export function checkIdentifier(original, currentYear) {
  if (!Number.isInteger(currentYear)) {
    throw new TypeError("checkIdentifier needs the current year as a whole number");
  }
  // checkCin already reports NOT_TEXT, so that rule stays in one place.
  if (typeof original !== "string") return { kind: "UNKNOWN", ...checkCin(original, currentYear) };

  const normalized = normalize(original);
  const length = [...normalized].length;
  const rule = RECOGNITION_RULES.find(({ matches }) => matches(normalized, length));

  const reject = (kind, code, message) => (
    { kind, original, normalized, valid: false, errors: [{ code, message }], warnings: [], decoded: null }
  );

  switch (rule?.type) {
    case "CIN":
      return { kind: "CIN", ...checkCin(original, currentYear) };
    case "LLPIN": {
      const error = findLlpinError(normalized);
      if (error) return reject("LLPIN", error.code, error.message);
      // An LLPIN contains no state, year or listing status, so we decode only this (LLP-4).
      return { kind: "LLPIN", original, normalized, valid: true, errors: [], warnings: [], decoded: { entity: "LLP" } };
    }
    case "TOO_LONG":
      return reject("UNKNOWN", "TOO_LONG",
        `This line has ${length.toLocaleString("en-US")} characters, which is too long for a CIN or LLPIN.`);
    case "MULTIPLE":
      return reject("UNKNOWN", "MULTIPLE_ON_LINE", "Enter one identifier per line, without commas or semicolons.");
    case "FOREIGN":
      return reject("FOREIGN", "FOREIGN_NOT_SUPPORTED",
        "This looks like a foreign company number, which this tool does not support.");
    default:
      return reject("UNKNOWN", "NOT_RECOGNISED",
        "This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234).");
  }
}

function countCompleteIdentifiers(text) {
  const isComplete = (part) => LLPIN.test(part) || findCinErrors(part).length === 0;
  return text.split(/\s+/).filter(isComplete).length;
}

function looksLikeCin(text, length) {
  return length >= 18 && length <= 24 && /[A-Z]/.test(text) && /[0-9]/.test(text);
}

// Suggests a correction but never applies it (LLP-2, LLP-3, LLP-6).
function findLlpinError(text) {
  if (LLPIN.test(text)) return null;

  const almost = text.match(LLPIN_WRONG_SEPARATOR);
  if (!almost) return { code: "LLPIN_FORMAT", message: llpinFormatMessage(text) };

  const [, letters, separator, digits] = almost;
  let problem = `An LLPIN needs a plain hyphen (-). Found "${separator}".`;
  if (separator === "") problem = "The hyphen is missing.";
  if (/\s/.test(separator)) problem = `An LLPIN has a plain hyphen (-) and no spaces. Found "${text}".`;
  return { code: "LLPIN_HYPHEN", message: `${problem} Did you mean ${letters}-${digits}?` };
}

// Names every wrong part and shows what was entered (LLP-7).
// The text always contains a dash here, because of the recognition rules.
function llpinFormatMessage(text) {
  const [, first, separator, last] = text.match(LLPIN_PARTS);
  const problems = ["An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234."];

  if (!/^[A-Z]{3}$/.test(first)) problems.push(`The first part must be 3 letters. ${foundText(first)}`);
  if (separator !== "-") problems.push(`The middle must be one plain hyphen (-). ${foundText(separator)}`);
  if (!/^[0-9]{4}$/.test(last)) {
    problems.push(`The last part must be 4 digits. ${foundText(last)}`);
    if (last.includes("O")) problems.push("Did you mean the number 0 instead of the letter O?");
    if (last.includes("I")) problems.push("Did you mean the number 1 instead of the letter I?");
  }
  return problems.join(" ");
}

function foundText(part) {
  if (part === "") return "Found nothing.";
  const visible = [...part].filter((character) => !INVISIBLE.test(character)).join("");
  return `Found "${visible}"${visible === part ? "" : " with an invisible character"}.`;
}
