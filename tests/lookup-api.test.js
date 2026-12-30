// Run with: npm test
// Tests the backend function as Vercel would call it. data.gov.in is never contacted, and the key is made up.

import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import * as backend from "../api/lookup.js";
import { LIMITS } from "../src/register.js";
import { onPretendClock } from "./pretend-clock.js";

const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const KEY = "MADE-UP-KEY-123";
const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);

const realFetch = globalThis.fetch;
const realKey = process.env.DATA_GOV_IN_API_KEY;
const realError = console.error;
const realGap = LIMITS.startGapMs;
let requested;
let logs;

beforeEach(() => {
  process.env.DATA_GOV_IN_API_KEY = KEY;
  LIMITS.startGapMs = 0; // or every test with 25 lookups would take 12 seconds. Two tests use the real gap
  logs = [];
  console.error = (...parts) => logs.push(parts.join(" "));
  fakeRegister((identifier) => found(identifier));
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
  LIMITS.startGapMs = realGap;
  if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
  else process.env.DATA_GOV_IN_API_KEY = realKey;
});

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
const found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "A COMPANY", CompanyStatus: "Active", Registered_Office_Address: "PRIVATE ADDRESS" }] });

function fakeRegister(answer) {
  requested = [];
  globalThis.fetch = async (address) => {
    const identifier = new URL(address).searchParams.get("filters[CIN]");
    requested.push(identifier);
    return answer(identifier);
  };
}

// Sends text exactly as given, and checks on every reply that nothing private is in it.
async function sendText(body, type = "application/json", headers = {}) {
  const request = new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type, ...headers }, body });
  const response = await backend.POST(request);
  const text = await response.text();
  assert.doesNotMatch(text + logs.join(), /MADE-UP|api\.data\.gov\.in|PRIVATE/);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("access-control-allow-origin"), null); // other websites cannot read it
  return { status: response.status, body: JSON.parse(text) };
}
const send = (identifiers) => sendText(JSON.stringify({ identifiers }));

describe("accepted requests", () => {
  test("a company and an LLP", async () => {
    const { status, body } = await send([CIN, LLPIN]);
    assert.equal(status, 200);
    assert.deepEqual(body.results.map(({ identifier, outcome }) => [identifier, outcome]), [[CIN, "found"], [LLPIN, "found"]]);
    assert.deepEqual(Object.keys(body.results[0]), ["identifier", "outcome", "reason", "record"]);
    assert.deepEqual(Object.keys(body.results[0].record), ["name", "status", "listing", "state", "year", "dateIsWrong", "companyClass"]);
    assert.deepEqual(logs, []);
  });

  test("T4: repeats are looked up once, after tidying", async () => {
    const { body } = await send([CIN, ` ${CIN.toLowerCase()} `, CIN]);
    assert.deepEqual(requested, [CIN]);
    assert.equal(body.results.length, 1);
  });

  test("T38: 25 different identifiers, even with repeats, and never more than 3 at once", async () => {
    let running = 0;
    let most = 0;
    fakeRegister(async (identifier) => {
      most = Math.max(most, ++running);
      await new Promise((done) => setTimeout(done, 2));
      running--;
      return found(identifier);
    });
    const list = cins(25);
    assert.equal((await send([...list, list[0]])).status, 200);
    assert.equal(requested.length, 25);
    assert.equal(most, 3);
  });

  test("with the real limits, requests to the register start half a second apart", async () => {
    LIMITS.startGapMs = realGap;
    const began = performance.now();
    const startTimes = [];
    fakeRegister((identifier) => {
      startTimes.push(performance.now() - began);
      return found(identifier);
    });
    assert.equal((await send(cins(3))).status, 200);
    assert.equal(startTimes.length, 3);
    // 5 milliseconds are for the rounding of the clocks.
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 - 5, `request ${index + 1} started after ${time} ms`));
  });

  // On a pretend clock, a busy computer cannot make a request late. So this also checks the latest time allowed.
  test("T96: with the real limits, no request starts late, and 25 numbers take about 12.5 seconds", async (t) => {
    LIMITS.startGapMs = realGap;
    const startTimes = [];
    fakeRegister(async (identifier) => {
      startTimes.push(Date.now());
      await new Promise((done) => setTimeout(done, 450)); // a usual answer
      return found(identifier);
    });
    const { result, took } = await onPretendClock(t, () => send(cins(25)));
    assert.equal(result.status, 200);
    assert.deepEqual(requested, cins(25));
    startTimes.forEach((time, index) => assert.ok(time >= index * 500 && time <= index * 500 + 50, `request ${index + 1} started after ${time} ms`));
    assert.ok(took >= 12_400 && took <= 12_600, `took ${took} ms`);
  });
});

describe("refused requests never reach the register", () => {
  const cases = [
    ["T42: 26 different identifiers", JSON.stringify({ identifiers: cins(26) })],
    ["an empty list", '{"identifiers":[]}'],
    ["an empty request", ""],
    ["broken JSON", '{"identifiers":['],
    ["null", "null"],
    ["a list on its own", JSON.stringify([CIN])],
    ["text instead of a list", JSON.stringify({ identifiers: CIN })],
    ["26 different identifiers and an invalid one", JSON.stringify({ identifiers: [...cins(26), "hello"] })],
  ];
  for (const [name, body] of cases) {
    test(name, async () => {
      const reply = await sendText(body);
      assert.deepEqual(reply, { status: 400, body: { error: "Send between 1 and 25 valid CINs or LLPINs." } });
      assert.deepEqual(requested, []);
    });
  }

  test("a request that is too large", async () => {
    assert.equal((await sendText(JSON.stringify({ identifiers: [CIN], extra: "x".repeat(2_000) }))).status, 413);
    assert.deepEqual(requested, []);
  });

  test("a form sent by another website", async () => {
    const body = JSON.stringify({ identifiers: [CIN] });
    for (const type of ["text/plain", "application/x-www-form-urlencoded", "application/jsonx"]) {
      assert.equal((await sendText(body, type)).status, 415);
    }
    assert.deepEqual(requested, []);
  });

  test("other methods: Vercel refuses what this file does not export", () => {
    assert.deepEqual(Object.keys(backend), ["POST"]);
  });
});

describe("IN-14: an entry that is not valid gets its own answer, and never stops the others", () => {
  const rejected = {
    "an invalid CIN": ["L17110MH1973PLC01978", "invalid", ["CIN_LENGTH"]],
    "a CIN with several mistakes": ["X1711OMH19A3PLC019786", "invalid", ["CIN_LISTING", "CIN_INDUSTRY", "CIN_YEAR"]],
    "an invalid LLPIN": ["AAA0565", "invalid", ["LLPIN_HYPHEN"]],
    "a foreign company number": ["F06315", "not_supported", ["FOREIGN_NOT_SUPPORTED"]],
    "an attempt to add a parameter": [`${CIN}&limit=100`, "invalid", ["CIN_LENGTH", "CIN_CHARACTERS"]],
    "a web address": ["https://example.com", "invalid", ["NOT_RECOGNISED"]],
    "HTML": ["<img src=x onerror=alert(1)>", "invalid", ["NOT_RECOGNISED"]],
    "an empty entry": ["", "invalid", ["NOT_RECOGNISED"]],
    "IN-17: null": [null, "invalid", ["NOT_TEXT"]],
    "IN-17: a number": [5, "invalid", ["NOT_TEXT"]],
    "IN-17: a list holding a valid CIN": [[CIN], "invalid", ["NOT_TEXT"]],
    "IN-17: an object": [{ identifier: CIN }, "invalid", ["NOT_TEXT"]],
  };
  for (const [name, [entry, outcome, codes]] of Object.entries(rejected)) {
    test(name, async () => {
      const { status, body } = await send([CIN, entry, LLPIN]);
      assert.equal(status, 200);
      assert.deepEqual(requested, [CIN, LLPIN]); // the bad entry is never sent to data.gov.in
      assert.deepEqual(body.results.map((result) => result.outcome), ["found", "found", outcome]);

      const { errors, ...result } = body.results[2];
      assert.deepEqual(result, { identifier: entry, position: 2, outcome, reason: null, record: null });
      assert.deepEqual(errors.map((error) => error.code), codes);
      for (const { message } of errors) assert.ok(message.length > 0);
    });
  }

  test("only bad entries: an answer for each, and no lookup at all", async () => {
    const { status, body } = await send(["hello", "F06315", "hello"]);
    assert.equal(status, 200);
    assert.deepEqual(body.results.map((result) => result.outcome), ["invalid", "not_supported", "invalid"]);
    assert.deepEqual(requested, []);
    assert.deepEqual(logs, []);
  });

  test("IN-11: bad entries do not use a place in the limit of 25", async () => {
    const { status, body } = await send(["hello", ...cins(25), "AAA0565"]);
    assert.equal(status, 200);
    assert.equal(requested.length, 25);
    assert.equal(body.results.filter((result) => result.outcome === "found").length, 25);
  });

  test("the log counts only real lookups, and never shows what was sent", async () => {
    fakeRegister(() => json({}, 403));
    await send([CIN, "SECRET TEXT", "F06315"]);
    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (http_403: 1)"]);
  });
});

describe("IN-18: limits on one request", () => {
  const TOO_LARGE = { status: 413, body: { error: "This request is too large. The limit is 2,000 bytes." } };
  const TOO_MANY = { status: 400, body: { error: "Send at most 50 entries at a time." } };
  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces

  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
    assert.deepEqual(await sendText(ofSize(2_001)), TOO_LARGE);
    assert.deepEqual(requested, []);
    assert.equal((await sendText(ofSize(2_000))).status, 200);
    assert.deepEqual(requested, [CIN]);
  });

  test("an enormous request gets the same short reply", async () => {
    assert.deepEqual(await sendText(ofSize(4_000_000)), TOO_LARGE);
    assert.deepEqual(await send(Array(100_000).fill(CIN)), TOO_LARGE);
    assert.deepEqual(requested, []);
  });

  // The number of bytes each character takes in UTF-8, which is how requests are sent.
  for (const [character, size] of Object.entries({ "é": 2, "₹": 3, "😀": 4 })) {
    test(`the size is counted in bytes, not characters: ${character} takes ${size}`, async () => {
      const entries = JSON.stringify({ identifiers: [CIN, character.repeat(1_900 / size)] });
      const filledTo = (bytes) => entries + " ".repeat(bytes - Buffer.byteLength(entries));
      assert.equal(Buffer.byteLength(filledTo(2_000)), 2_000);
      assert.equal((await sendText(filledTo(2_000))).status, 200);
      assert.deepEqual(requested, [CIN]);

      assert.ok(filledTo(2_001).length < 1_100); // counting characters would accept this one easily
      assert.deepEqual(await sendText(filledTo(2_001)), TOO_LARGE);
      assert.deepEqual(requested, [CIN]);
    });
  }

  test("a request that says it is too large is refused without reading it", async () => {
    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
    assert.equal((await backend.POST(request)).status, 413);
    assert.equal(request.bodyUsed, false);
  });

  test("a request that gives a wrong size, or none that makes sense, is measured anyway", async () => {
    for (const stated of ["10", "0", "-1", "many", ""]) {
      assert.deepEqual(await sendText(ofSize(2_001), "application/json", { "Content-Length": stated }), TOO_LARGE);
    }
    assert.equal((await sendText(ofSize(2_000), "application/json", { "Content-Length": "2000" })).status, 200);
  });

  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
    assert.equal((await send(Array(50).fill(1))).body.results.length, 50);
    assert.deepEqual(await send([CIN, ...Array(50).fill(1)]), TOO_MANY);
    assert.deepEqual(await send(Array(51).fill(CIN)), TOO_MANY); // repeats count as entries too
    assert.deepEqual(requested, []);
  });

  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused", async () => {
    assert.deepEqual(await send(Array(900).fill(1)), TOO_MANY);
  });

  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
    const { status, body } = await send([CIN, "x".repeat(100), "x".repeat(101), "x".repeat(1_500), LLPIN]);
    assert.equal(status, 200);
    assert.deepEqual(requested, [CIN, LLPIN]);
    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "found", "invalid", "invalid", "invalid"]);
    const codes = body.results.slice(2).map(({ errors }) => errors.map((error) => error.code));
    assert.deepEqual(codes, [["NOT_RECOGNISED"], ["TOO_LONG"], ["TOO_LONG"]]);
  });

  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
    const mistakes = Array.from({ length: 25 }, (_, index) => `WRONG ${index}`);
    const { status, body } = await send(cins(25).flatMap((cin, index) => [mistakes[index], cin]));
    const identifiers = (wanted) => body.results.filter(({ outcome }) => outcome === wanted).map(({ identifier }) => identifier);
    assert.equal(status, 200);
    assert.equal(requested.length, 25);
    assert.deepEqual(identifiers("found"), cins(25));
    assert.deepEqual(identifiers("invalid"), mistakes);

    const invalid = body.results.filter(({ outcome }) => outcome === "invalid");
    assert.deepEqual(invalid.map(({ position }) => position), mistakes.map((_, index) => 2 * index + 1));
    for (const { errors } of invalid) assert.match(errors[0].message, /^This does not look like/); // explained in full
  });

  test("a refusal never repeats or logs what was sent", async () => {
    for (const body of [JSON.stringify({ identifiers: ["SECRET TEXT", ...Array(50).fill(CIN)] }), '{"identifiers":["SECRET TEXT"]}'.padEnd(2_001)]) {
      assert.doesNotMatch(JSON.stringify(await sendText(body)), /SECRET|L17110/);
      assert.deepEqual(logs, []);
    }
  });
});

// Explaining a mistake can take 30 times as much text as the mistake. So the limits on a request do
// not make its reply small. The reply has limits of its own.
describe("SEC-9: the size of a reply", () => {
  const sizeOf = (reply) => Buffer.byteLength(JSON.stringify(reply.body));
  const requestSize = (identifiers) => Buffer.byteLength(JSON.stringify({ identifiers }));
  const ALL_CODES = ["CIN_CHARACTERS", "CIN_LISTING", "CIN_INDUSTRY", "CIN_STATE", "CIN_YEAR", "CIN_TYPE", "CIN_NUMBER"];

  // 21 characters with every mistake a CIN can have. € takes 3 bytes, to use as much of the request as possible.
  const worstMistake = (euros) => "€".repeat(euros) + "1OIOI111OIOIOI".slice(euros - 7);

  // The largest record that we accept, which has 600 bytes. Reliance's has 153.
  const withoutName = { name: "", status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null };
  const longestName = "N".repeat(600 - Buffer.byteLength(JSON.stringify(withoutName)));
  const largestRecord = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: longestName }] });

  test("50 entries with every possible mistake: at most 20,000 bytes", async () => {
    const list = Array(50).fill(worstMistake(7));
    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
    const reply = await send(list);
    assert.equal(reply.status, 200);
    assert.ok(sizeOf(reply) > 15_000 && sizeOf(reply) <= 20_000, `${sizeOf(reply)} bytes`);
  });

  test("T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes", async () => {
    fakeRegister(largestRecord);
    const list = [...cins(25), ...Array(25).fill(worstMistake(15))];
    assert.ok(requestSize(list) > 1_900 && requestSize(list) <= 2_000);
    const reply = await send(list);
    assert.deepEqual(reply.body.results.map(({ outcome }) => outcome), [...Array(25).fill("found"), ...Array(25).fill("invalid")]);
    assert.ok(sizeOf(reply) > 25_000 && sizeOf(reply) <= 30_000, `${sizeOf(reply)} bytes`);

    const [valid, notValid] = [reply.body.results.slice(0, 25), reply.body.results.slice(25)];
    assert.deepEqual(valid.map(({ identifier, position }) => [identifier, position]), cins(25).map((cin) => [cin, undefined]));
    assert.deepEqual(notValid.map(({ position }) => position), Array.from({ length: 25 }, (_, index) => 26 + index));
    for (const { errors } of notValid) assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
  });

  test("each entry that is not valid has its own result and position, but repeats of a valid number share one", async () => {
    const { results } = (await send([CIN, "hello", ` ${CIN.toLowerCase()} `, "hello", LLPIN, CIN])).body;
    assert.deepEqual(results.map(({ identifier, position }) => [identifier, position]), [
      [CIN, undefined], [LLPIN, undefined], ["hello", 2], ["hello", 4],
    ]);
  });

  test("when there is no room to explain everything, each entry still has its position and all its codes", async () => {
    const list = Array(50).fill(worstMistake(7));
    const { results } = (await send(list)).body;
    assert.deepEqual(results.map(({ position }) => position), list.map((_, index) => index + 1));
    for (const { identifier, errors } of results) {
      assert.equal(identifier, list[0]);
      assert.deepEqual(errors.map(({ code }) => code), ALL_CODES);
    }
    const explained = results.map(({ errors }) => errors.filter(({ message }) => message).length);
    assert.equal(explained[0], 7); // the first entries are explained in full
    assert.equal(explained[49], 0); // the last ones have only codes
  });

  test("an entry is repeated up to 100 characters, and its position says which one it was", async () => {
    const smiley = "😀"; // one character, but JavaScript counts it as two
    const list = ["x".repeat(100), "x".repeat(101), "x".repeat(200), smiley.repeat(101), Array(150).fill(0), CIN];
    const { results } = (await send(list)).body;
    assert.deepEqual(results.slice(1).map(({ position, identifier }) => [position, identifier]), [
      [1, "x".repeat(100)],
      [2, `${"x".repeat(100)}…`],
      [3, `${"x".repeat(100)}…`],
      [4, `${smiley.repeat(100)}…`],
      [5, `[${"0,".repeat(49)}0…`],
    ]);
  });

  test("a valid number among very many spaces is still accepted, and the spaces are not repeated", async () => {
    const { status, body } = await send([`${" ".repeat(900)}${CIN}${" ".repeat(900)}`]);
    assert.deepEqual([status, body.results.length, body.results[0].identifier], [200, 1, CIN]);
  });

  test("T95: a record that is too large is refused whole after one attempt, and the page is told why", async () => {
    fakeRegister((CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "N".repeat(100_000), CompanyStatus: "Active" }] }));
    const reply = await send(cins(25)); // without a limit, this reply would have 2.5 million bytes
    const refused = (identifier) => ({ identifier, outcome: "unavailable", reason: "record_too_large", record: null });
    assert.deepEqual(reply.body.results, cins(25).map(refused)); // not even the status is passed on
    assert.equal(requested.length, 25);
    assert.ok(sizeOf(reply) < 3_000);
    assert.deepEqual(logs, ["Register lookup: 25 of 25 unavailable (record_too_large: 25)"]);
  });
});

// Uses the real fetch() and two real servers on this computer, because a fake fetch() would show only
// which option we passed. Only the register's address is replaced. Takes 2 seconds, because of the retries.
test("API-9: a redirect is never followed, so the key never reaches another site", async (t) => {
  const start = async (answer) => {
    const server = createServer(answer);
    await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
    t.after(() => { server.close(); server.closeAllConnections(); });
    return `http://127.0.0.1:${server.address().port}`;
  };
  const visits = []; // requests that reached the other site
  const otherSite = await start((request, response) => {
    visits.push(request.url);
    response.end(JSON.stringify({ status: "ok", records: [] }));
  });
  const statusFor = Object.fromEntries([301, 302, 303, 307, 308].map((status, index) => [cins(5)[index], status]));
  const asked = [];
  const register = await start((request, response) => {
    const identifier = new URL(request.url, otherSite).searchParams.get("filters[CIN]");
    asked.push(identifier);
    // The worst case: the new address contains everything that we sent, including the key.
    response.writeHead(statusFor[identifier], { Location: otherSite + request.url }).end("moved, api-key=MADE-UP");
  });

  const toRegister = (address) => `${register}/?${new URL(address).searchParams}`;
  globalThis.fetch = (address, options) => realFetch(toRegister(address), options);
  const { status, body } = await send(Object.keys(statusFor)); // also checks that the reply and the log hold no key
  assert.equal(status, 200);
  assert.deepEqual(body.results.map(({ outcome, reason }) => [outcome, reason]), Array(5).fill(["unavailable", "error"]));
  assert.deepEqual(logs, ["Register lookup: 5 of 5 unavailable (connection_failed: 5)"]);
  assert.deepEqual(visits, []);
  assert.equal(asked.length, 10); // the one retry goes to the register itself

  // To show that this test would notice: a fetch() that follows redirects does take the key to the other site.
  await realFetch(toRegister(`https://example.com/?api-key=${KEY}&filters[CIN]=${asked[0]}`), { redirect: "follow" });
  assert.match(visits.join(), /MADE-UP/);
});

test("extra fields in the request change nothing", async () => {
  await sendText(JSON.stringify({ identifiers: [CIN], url: "https://example.com", "api-key": "other", limit: 100 }));
  assert.deepEqual(requested, [CIN]);
});

describe("failed lookups", () => {
  test("a missing key gives a normal reply, and the log says why", async () => {
    delete process.env.DATA_GOV_IN_API_KEY;
    const { status, body } = await send([CIN]);
    assert.equal(status, 200);
    assert.deepEqual(body.results, [{ identifier: CIN, outcome: "unavailable", reason: "error", record: null }]);
    assert.deepEqual(logs, ["Register lookup: 1 of 1 unavailable (key_missing: 1)"]);
  });

  test("the visitor is told about rate limiting", async () => {
    fakeRegister(() => json({}, 429));
    const { body } = await send([CIN]);
    assert.equal(body.results[0].reason, "rate_limited");
  });

  test("some succeed and some fail", async () => {
    const [first, second, third] = cins(3);
    fakeRegister((identifier) => (identifier === second ? json({}, 403) : found(identifier)));
    const { status, body } = await send([first, second, third]);
    assert.equal(status, 200);
    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "unavailable", "found"]);
    assert.deepEqual(logs, ["Register lookup: 1 of 3 unavailable (http_403: 1)"]);
    assert.doesNotMatch(logs.join(), /U74999/); // SEC-8: no identifiers in the log
  });
});
