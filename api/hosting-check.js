// TEMPORARY: checks that Vercel's Mumbai servers can reach data.gov.in.
// It looks up one fixed company and ignores everything a visitor sends.
// Delete it after the hosting test. The real function will be api/lookup.js.

import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";

const TEST_CIN = "L17110MH1973PLC019786"; // Reliance Industries Limited
const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
const TIME_LIMIT_MS = 8000;

// Vercel calls this for GET requests to /api/hosting-check.
export async function GET() {
  // Work only on a preview, which needs a Vercel login. Anywhere else, pretend not to exist.
  if (process.env.VERCEL_ENV !== "preview") {
    return reply(404, { error: "Not found" });
  }

  const formatValid = checkIdentifier(TEST_CIN, currentYearInIndia()).valid;
  const startedAt = Date.now();
  const result = formatValid ? await lookUp(TEST_CIN) : noCompany("unavailable", "invalid_test_cin");

  // Only our own fixed reason is logged, never an error message or an address.
  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);

  return reply(200, {
    region: process.env.VERCEL_REGION ?? "unknown",
    cin: TEST_CIN,
    formatValid,
    outcome: result.outcome,
    reason: result.reason,
    companyName: result.companyName,
    companyStatus: result.companyStatus,
    durationMs: Date.now() - startedAt,
  });
}

async function lookUp(cin) {
  const apiKey = process.env.DATA_GOV_IN_API_KEY;
  if (!apiKey) return noCompany("unavailable", "key_missing");

  // This address contains the key, so it must never be logged or returned.
  const address = new URL(REGISTER_ADDRESS);
  address.search = new URLSearchParams({ "api-key": apiKey, format: "json", "filters[CIN]": cin, limit: "1" });

  try {
    const response = await fetch(address, {
      signal: AbortSignal.timeout(TIME_LIMIT_MS),
      redirect: "error", // never follow a redirect, which could send the key to another site
    });
    if (response.status === 429) return noCompany("rate_limited", "too_many_requests");
    if (!response.ok) return noCompany("unavailable", `http_${response.status}`);
    return readRecord(await response.json(), cin);
  } catch (error) {
    // The error's message could contain the address, so we use only its type.
    if (error?.name === "TimeoutError") return noCompany("unavailable", "timeout");
    if (error instanceof SyntaxError) return noCompany("unavailable", "unreadable_reply");
    return noCompany("unavailable", "connection_failed");
  }
}

function readRecord(body, cin) {
  if (body?.status !== "ok" || !Array.isArray(body.records)) return noCompany("unavailable", "unexpected_reply");
  if (body.records.length === 0) return noCompany("not_found", null);

  const record = body.records[0];
  if (record?.CIN !== cin) return noCompany("unavailable", "different_company");
  return {
    outcome: "found",
    reason: null,
    companyName: String(record.CompanyName ?? ""),
    companyStatus: String(record.CompanyStatus ?? ""),
  };
}

// The result when there is no company to show: what happened, then why.
function noCompany(outcome, reason) {
  return { outcome, reason, companyName: null, companyStatus: null };
}

function reply(status, body) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}
