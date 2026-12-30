// Looks up companies and LLPs in the data.gov.in register. Backend only, because it uses the API key.
// The key is part of every request address. So never log or return an address or an error's
// own text: we use only our own short reasons, such as "timeout" (SEC-3).
// IDs such as API-5 refer to docs/requirements.md.

import { setTimeout as wait } from "node:timers/promises";

const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";

export const LIMITS = {
  atOnce: 3, // API-3
  startGapMs: 500, // from one request's start time to the next, so about 2 start each second
  attemptMs: 8_000, // API-4
  retryDelayMs: 1_000, // API-5
  totalMs: 30_000, // API-7
};

// The most that the details of one company or LLP may take in our reply (SEC-9). Those of Reliance take
// 153 bytes. A larger record is refused whole: it is never cut, and no part of it is shown.
const MAX_RECORD_BYTES = 600;

// Problems that may pass by themselves. Being rate limited is not one of them (API-5).
const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);

// Old names and spellings found in the register (OUT-6).
const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5

// Looks up a list of different, valid, normalized identifiers. Gives one result for each,
// in the same order: { identifier, outcome, reason, record }.
// outcome is "found", "not_found" or "unavailable". It never throws because a lookup failed.
// today is a date such as "2026-12-30".
export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
  // Shared by every lookup in this submission.
  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, nextStartAt: 0, rateLimited: false };
  const results = [];
  let next = 0;

  // Each worker takes the next identifier as soon as it has finished one.
  // Three workers therefore mean never more than three requests at once.
  async function work() {
    while (next < identifiers.length) {
      const position = next++;
      const identifier = identifiers[position];
      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
    }
  }
  await Promise.all(Array.from({ length: limits.atOnce }, work));
  return results;
}

// The date in India at a given moment. India is 5½ hours ahead of UTC all year (CIN-17).
export function todayInIndia(now = new Date()) {
  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

async function lookUpOne(identifier, run) {
  const result = await tryOnce(identifier, run);
  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;

  await wait(run.limits.retryDelayMs);
  return tryOnce(identifier, run);
}

// Gives a request the next free start time, and waits for it. Start times are startGapMs apart, in the
// order in which they are asked for. Running only 3 at once is not enough: when answers are quick,
// about 8 requests start each second, and data.gov.in has refused such a burst (HTTP 429).
// This spreads out one submission only. It cannot see the requests of other visitors.
async function waitForTurn(run) {
  const startsAt = Math.max(Date.now(), run.nextStartAt);
  run.nextStartAt = startsAt + run.limits.startGapMs;

  // After a refusal, or at the total limit, nothing more is sent. So there is nothing to wait for.
  const waitUntil = Math.min(startsAt, run.endsAt);
  while (Date.now() < waitUntil && !run.rateLimited) {
    await wait(Math.max(1, waitUntil - Date.now())); // a timer can end a moment early, so check again
  }
}

async function tryOnce(identifier, run) {
  if (!run.apiKey) return unavailable("key_missing");
  await waitForTurn(run); // the retry waits for its turn too
  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
  const timeLeft = run.endsAt - Date.now();
  if (timeLeft <= 0) return unavailable("out_of_time");

  const address = new URL(REGISTER_ADDRESS);
  address.search = new URLSearchParams({
    "api-key": run.apiKey,
    format: "json",
    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
    limit: "2", // one is normal, and two would show that something is wrong
  });

  try {
    const response = await fetch(address, {
      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
      redirect: "error", // following a redirect could send the key to another site
    });
    if (response.status === 429) {
      run.rateLimited = true;
      return unavailable("rate_limited");
    }
    if (!response.ok) return unavailable(`http_${response.status}`);
    return readReply(await response.json(), identifier, run.today);
  } catch (error) {
    if (error?.name === "TimeoutError") return unavailable("timeout");
    if (error instanceof SyntaxError) return unavailable("unreadable_reply");
    return unavailable("connection_failed");
  }
}

function readReply(reply, identifier, today) {
  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };

  const [found] = reply.records;
  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8

  const record = readRecord(found, today);
  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("record_too_large");
  return { outcome: "found", reason: null, record };
}

// Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
// A detail that is blank or cannot be right becomes null.
function readRecord(found, today) {
  const listing = readText(found.Listingstatus);
  const givenDate = found.CompanyRegistrationdate_date;
  const date = readText(givenDate);
  const dateIsUsable = date !== null && isUsableDate(date, today);
  return {
    name: readText(found.CompanyName),
    status: readText(found.CompanyStatus),
    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
    state: readState(found.CompanyStateCode),
    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
  };
}

function readText(value) {
  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
}

function isBlank(value) {
  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
}

// The register writes states in lowercase, such as "tamil nadu".
function readState(value) {
  const name = readText(value)?.toLowerCase();
  if (!name) return null;
  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
}

// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
function isUsableDate(date, today) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;

  const parsed = new Date(`${date}T00:00:00Z`);
  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
  // Dates written like this can be compared as text, because the largest part comes first.
  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
}

function unavailable(reason) {
  return { outcome: "unavailable", reason, record: null };
}
