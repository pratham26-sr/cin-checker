// Run with: npm test
// Tests the browser's side of the lookup. fetch() is replaced, so no request is sent.

import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { lookUpRegister, REQUEST_LIMIT_MS, WAIT_LIMIT_MS } from "../public/js/lookup.js";
import { LIMITS } from "../src/register.js";

const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const record = { name: "A COMPANY", status: "Active", listing: null, state: null, year: null };
const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });
const unavailable = (identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null });

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; });
const lookUp = (reply, request = new AbortController()) => {
  globalThis.fetch = reply;
  return lookUpRegister([CIN, LLPIN], request);
};

test("sends the identifiers to our own backend and nowhere else", async () => {
  let sent;
  await lookUp(async (...request) => { sent = request; return Response.json({ results: [] }); });
  const [address, { method, headers, body }] = sent;
  assert.deepEqual([address, method, headers], ["/api/lookup", "POST", { "Content-Type": "application/json" }]);
  assert.deepEqual(JSON.parse(body), { identifiers: [CIN, LLPIN] });
});

test("matches replies by identifier, not by position", async () => {
  const results = await lookUp(async () => Response.json({ results: [found(LLPIN), found(CIN)] }));
  assert.deepEqual(results, [found(CIN), found(LLPIN)]);
});

test("an identifier missing from the reply is unavailable", async () => {
  assert.deepEqual(await lookUp(async () => Response.json({ results: [found(CIN)] })), [found(CIN), unavailable(LLPIN)]);
});

describe("any failure gives \"unavailable\" for every identifier, and never throws", () => {
  const cases = {
    "no connection": async () => { throw new TypeError("Failed to fetch"); },
    "the backend refuses": async () => Response.json({ error: "no" }, { status: 400 }),
    "the backend is missing": async () => new Response("Not found", { status: 404 }),
    "the backend crashes": async () => new Response("", { status: 500 }),
    "a web page instead of data": async () => new Response("<html>"),
    "no list of results": async () => Response.json({}),
  };
  for (const [name, reply] of Object.entries(cases)) {
    test(name, async () => assert.deepEqual(await lookUp(reply), [unavailable(CIN), unavailable(LLPIN)]));
  }
});

// A request that never gets a reply, until it is cancelled.
const hang = (_, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(signal.reason)));

test("cancelling the request ends the wait", async () => {
  const request = new AbortController();
  const waiting = lookUp(hang, request);
  request.abort();
  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
});

// The page stops waiting after 35 seconds, which app.test.js checks. A late answer is still useful.
test("UX-10: a request without a reply is closed after 60 seconds, and not before", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const request = new AbortController();
  const waiting = lookUp(hang, request);
  t.mock.timers.tick(59_999);
  assert.equal(request.signal.aborted, false);
  t.mock.timers.tick(1);
  assert.deepEqual(await waiting, [unavailable(CIN), unavailable(LLPIN)]);
});

test("UX-10: the time limits in different files fit together", async () => {
  const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
  const backendLimitMs = vercel.functions["api/lookup.js"].maxDuration * 1_000;

  assert.equal(WAIT_LIMIT_MS, 35_000);
  assert.ok(LIMITS.totalMs + 5_000 <= WAIT_LIMIT_MS); // normally, the reply arrives while the page is waiting
  assert.ok(LIMITS.totalMs + 5_000 <= backendLimitMs); // and Vercel never cuts it off
  // When the page may ask again, the backend has normally stopped, even if the request took 15 seconds to arrive.
  assert.ok(backendLimitMs + 15_000 <= REQUEST_LIMIT_MS);
});

test("T39: no file sent to the browser mentions the key or data.gov.in's API", async () => {
  const folder = new URL("../public/", import.meta.url);
  const files = (await readdir(folder, { recursive: true, withFileTypes: true })).filter((file) => file.isFile());
  assert.ok(files.length >= 7);
  for (const file of files) {
    const text = await readFile(`${file.parentPath}/${file.name}`, "utf8");
    assert.doesNotMatch(text, /DATA_GOV|api-key|api\.data\.gov\.in/, file.name);
  }
});
