// The backend function behind POST /api/lookup. Vercel runs it when the page sends a request.
// Anyone can call this address without using our page, so it checks everything again (SEC-5).
//
// Request: { "identifiers": ["L17110MH1973PLC019786", "AAA-0565"] }
// Reply:   { "results": [{ identifier, outcome, reason, record }, ...] }
//          outcome: "found", "not_found" or "unavailable"
//          reason:  null, or for "unavailable": "rate_limited", "record_too_large" or "error"
//          record:  null, or for "found": the details from src/register.js
// Match these results to entries by "identifier", not by their order.
//
// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
// has the outcome "invalid" or "not_supported", and two more details:
//          position: its place in the request, counting from 1
//          errors:   exactly what is wrong, as [{ code, message }, ...]

import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
import { MAX_LOOKUPS } from "../public/js/list.js";
import { lookUpAll } from "../src/register.js";

// Limits for one request (IN-18). Our page needs far less: 25 CINs are about 600 bytes.
const MAX_REQUEST_BYTES = 2_000;
const MAX_ENTRIES = 2 * MAX_LOOKUPS; // 25 valid numbers, and as many mistakes or repeats

// Limits for the reply (SEC-9), because explaining a mistake can take 30 times as much text as the
// mistake itself. With them, a reply never has more than 30,000 bytes. The calculation is in
// docs/architecture.md, section 5.
const MAX_ERROR_BYTES = 5_000; // for all entries together. Enough to explain 25 ordinary mistakes in full
const MAX_REPEATED_CHARACTERS = 100; // of an entry that is not valid

export async function POST(request) {
  // A form on another website cannot send JSON without permission, and we never give it.
  if (!/^application\/json\b/i.test(request.headers.get("content-type") ?? "")) {
    return refuse(415, "Send the request as JSON.");
  }
  const text = await readText(request);
  if (text === null) {
    return refuse(413, `This request is too large. The limit is ${MAX_REQUEST_BYTES.toLocaleString("en-US")} bytes.`);
  }

  const list = readList(text);
  if (list.length > MAX_ENTRIES) return refuse(400, `Send at most ${MAX_ENTRIES} entries at a time.`);

  // An entry longer than 100 characters is not valid either (IN-12), and never stops the others.
  const currentYear = currentYearInIndia();
  const entries = list.map((entry) => checkIdentifier(entry, currentYear));
  const valid = entries.filter((entry) => entry.valid);
  const identifiers = [...new Set(valid.map((entry) => entry.normalized))]; // each one only once
  if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
    return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
  }

  const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
  logProblems(lookups);
  return reply(200, { results: [...lookups.map(hideTechnicalReason), ...describeRejected(entries)] });
}

// Returns the text of the request, or null if it is too large. Most requests say how large they
// are, so those are refused without reading them.
async function readText(request) {
  if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) return null;
  const text = await request.text();
  return Buffer.byteLength(text) > MAX_REQUEST_BYTES ? null : text;
}

// Returns the list in the request, or an empty list if there is none.
function readList(text) {
  try {
    const list = JSON.parse(text)?.identifiers;
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// Gives a result for each entry that is not valid.
function describeRejected(entries) {
  let room = MAX_ERROR_BYTES;

  // When there is no room left, an error has only its code, such as "CIN_STATE", and no message.
  function describeError(error) {
    room -= Buffer.byteLength(JSON.stringify(error));
    return room >= 0 ? error : { code: error.code };
  }

  return entries
    .map((entry, index) => ({ ...entry, position: index + 1 }))
    .filter((entry) => !entry.valid)
    .map(({ kind, original, position, errors }) => ({
      identifier: shorten(original),
      position,
      outcome: kind === "FOREIGN" ? "not_supported" : "invalid", // a foreign number is not "invalid" (ID-2)
      reason: null,
      record: null,
      errors: errors.map(describeError),
    }));
}

// Repeats what was sent, so that the sender can recognise it, but never a very long text.
// "position" says exactly which entry it was.
function shorten(entry) {
  const text = typeof entry === "string" ? entry : JSON.stringify(entry);
  const characters = [...text]; // by character, so an emoji is never cut in half
  if (characters.length <= MAX_REPEATED_CHARACTERS) return entry;
  return `${characters.slice(0, MAX_REPEATED_CHARACTERS).join("")}…`;
}

// Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
function logProblems(results) {
  const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);
  if (reasons.length === 0) return;

  const counts = [...new Set(reasons)].map((reason) => `${reason}: ${reasons.filter((other) => other === reason).length}`);
  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
}

// The page explains these two reasons: waiting helps with the first, but not with the second (ST-5).
const REASONS_FOR_VISITORS = new Set(["rate_limited", "record_too_large"]);

// Every other reason becomes "error". The log has the real one.
function hideTechnicalReason(result) {
  if (result.outcome !== "unavailable" || REASONS_FOR_VISITORS.has(result.reason)) return result;
  return { ...result, reason: "error" };
}

function refuse(status, message) {
  return reply(status, { error: message });
}

function reply(status, body) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
