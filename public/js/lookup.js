// Asks our backend to look up identifiers in the register. It never touches the page.
// The backend adds the API key, so nothing secret is here.

// Two time limits, because our backend does not stop when the page stops waiting (UX-10).
//
// After 35 seconds the page stops waiting (see app.js). The backend ends its lookups after 30, so
// this leaves 5 seconds for a slow connection.
export const WAIT_LIMIT_MS = 35_000;

// The request itself stays open for longer, because a late answer is still useful. After 60 seconds
// it is closed. Vercel stops the backend after 40 (vercel.json), so it has normally ended by then.
// The exceptions are in docs/architecture.md, section 4.
export const REQUEST_LIMIT_MS = 60_000;

// Gives one result for each identifier: { identifier, outcome, reason, record }.
// It never throws, and always ends. If anything goes wrong, the results say "unavailable".
// "request" is an AbortController, used here for the time limit. The page never cancels a lookup,
// because the backend would finish it anyway and its answers are still useful (UX-4).
export async function lookUpRegister(identifiers, request = new AbortController()) {
  const timer = setTimeout(() => request.abort(), REQUEST_LIMIT_MS);
  try {
    const response = await fetch("/api/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifiers }),
      signal: request.signal,
    });
    if (!response.ok) return identifiers.map(unavailable);

    // Matched by identifier, not by position. One that is missing from the reply is unavailable.
    const { results } = await response.json();
    const byIdentifier = new Map(results.map((result) => [result.identifier, result]));
    return identifiers.map((identifier) => byIdentifier.get(identifier) ?? unavailable(identifier));
  } catch {
    return identifiers.map(unavailable);
  } finally {
    clearTimeout(timer);
  }
}

// The result for an identifier when we have no answer.
export function unavailable(identifier) {
  return { identifier, outcome: "unavailable", reason: "error", record: null };
}
