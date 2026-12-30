// Run with: npm test
// No test here contacts data.gov.in. fetch() is replaced with fake replies, and the key is made up.
// Numbers such as T33 refer to docs/requirements.md, section 14.

import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { LIMITS, lookUpAll, todayInIndia } from "../src/register.js";
import { MAX_LOOKUPS } from "../public/js/list.js";
import { onPretendClock } from "./pretend-clock.js";

const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const KEY = "MADE-UP-KEY-123";
const TODAY = "2026-12-30";
const FAST = { atOnce: 3, startGapMs: 0, attemptMs: 40, retryDelayMs: 5, totalMs: 2_000 }; // so failures take milliseconds

const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);

// What the register sends for one company, including details that must not be passed on.
const companyRecord = (identifier, changes = {}) => ({
  CIN: identifier,
  CompanyName: "RELIANCE INDUSTRIES LIMITED",
  CompanyStatus: "Active",
  Listingstatus: "Listed",
  CompanyStateCode: "maharashtra",
  CompanyRegistrationdate_date: "1973-05-08",
  CompanyClass: "Public",
  Registered_Office_Address: "PRIVATE ADDRESS",
  ...changes,
});

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
const found = (identifier, changes) => json({ status: "ok", total: 1, records: [companyRecord(identifier, changes)] });
const notFound = () => json({ status: "ok", total: 0, records: [] });

const realFetch = globalThis.fetch;
let requested; // the identifier in each request, in order

// answer(identifier, attempt, options) gives the fake reply. attempt counts from 1 for each identifier.
function fakeRegister(answer) {
  requested = [];
  globalThis.fetch = async (address, options) => {
    const identifier = new URL(address).searchParams.get("filters[CIN]");
    requested.push(identifier);
    return answer(identifier, requested.filter((other) => other === identifier).length, options);
  };
}

// A request that never gets a reply, until our own time limit stops it.
function hang({ signal }) {
  return new Promise((_, reject) => {
    const keepAlive = setInterval(() => {}, 1_000); // or Node would exit while nothing is happening
    signal.addEventListener("abort", () => {
      clearInterval(keepAlive);
      reject(signal.reason);
    });
  });
}

const lookUp = (identifiers, limits = FAST) => lookUpAll(identifiers, { apiKey: KEY, today: TODAY, limits });
const lookUpOne = async (identifier, limits) => (await lookUp([identifier], limits))[0];
const failure = (identifier, reason) => ({ identifier, outcome: "unavailable", reason, record: null });

beforeEach(() => fakeRegister(() => assert.fail("this test did not expect a request")));
afterEach(() => { globalThis.fetch = realFetch; });

describe("a record is found", () => {
  test("T23: gives only the details we show, never the address", async () => {
    fakeRegister((identifier) => found(identifier));
    assert.deepEqual(await lookUpOne(CIN), {
      identifier: CIN,
      outcome: "found",
      reason: null,
      record: {
        name: "RELIANCE INDUSTRIES LIMITED", status: "Active", listing: "Listed", state: "Maharashtra",
        year: 1973, dateIsWrong: false, companyClass: "Public",
      },
    });
  });

  test("T24: an LLP has no listing status or class", async () => {
    const llp = { CompanyName: "TERRA NOVA SUPPLY SERVICES LLP", Listingstatus: "", CompanyClass: "", CompanyStateCode: "haryana", CompanyRegistrationdate_date: "2010-01-04" };
    fakeRegister((identifier) => found(identifier, llp));
    const { record } = await lookUpOne(LLPIN);
    assert.deepEqual(record, {
      name: "TERRA NOVA SUPPLY SERVICES LLP", status: "Active", listing: null, state: "Haryana",
      year: 2010, dateIsWrong: false, companyClass: null,
    });
  });

  test("sends one exact request to the fixed address, with the key", async () => {
    let address;
    let options;
    globalThis.fetch = async (...request) => {
      [address, options] = request;
      return found(CIN);
    };
    await lookUpOne(CIN);
    assert.equal(address.origin + address.pathname, "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a");
    assert.deepEqual(Object.fromEntries(address.searchParams), { "api-key": KEY, format: "json", "filters[CIN]": CIN, limit: "2" });
    assert.equal(options.redirect, "error");
  });

  test("SEC-9: a record of more than 600 bytes is refused whole", async () => {
    const blank = { CompanyStatus: "", Listingstatus: "", CompanyStateCode: "", CompanyRegistrationdate_date: "", CompanyClass: "" };
    const lookUpName = async (name) => {
      fakeRegister((identifier) => found(identifier, { ...blank, CompanyName: name }));
      return lookUpOne(CIN);
    };
    const sizeWithoutName = Buffer.byteLength(JSON.stringify((await lookUpName("X")).record)) - 1;
    const room = 600 - sizeWithoutName;
    assert.ok(room > 450); // so a very long name still fits

    assert.equal((await lookUpName("X".repeat(room))).outcome, "found");
    assert.deepEqual(await lookUpName("X".repeat(room + 1)), failure(CIN, "record_too_large"));
    assert.deepEqual(await lookUpName("क".repeat(room / 2)), failure(CIN, "record_too_large")); // 3 bytes each
    assert.equal(requested.length, 1); // never retried, because the limit would refuse the same record again
  });

  test("SEC-9: no detail is ever cut: it is given in full, or the whole record is refused", async () => {
    const textOf = (length) => "X".padEnd(length, "x"); // written like a state name, so it needs no tidying
    const fields = { CompanyName: "name", CompanyStatus: "status", CompanyStateCode: "state", CompanyClass: "companyClass" };
    for (const [field, detail] of Object.entries(fields)) {
      const lookUpText = (text) => {
        fakeRegister((identifier) => found(identifier, { [field]: text }));
        return lookUpOne(CIN);
      };
      const { record } = await lookUpText("X");
      const room = 600 - Buffer.byteLength(JSON.stringify(record)) + 1; // the X takes 1 byte
      assert.deepEqual((await lookUpText(textOf(room))).record, { ...record, [detail]: textOf(room) });
      assert.deepEqual(await lookUpText(textOf(room + 1)), failure(CIN, "record_too_large"));
    }
  });

  test("OUT-6: tidies state names", async () => {
    const names = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry", "tamil nadu": "Tamil Nadu", "jammu and kashmir": "Jammu and Kashmir" };
    for (const [stored, shown] of Object.entries(names)) {
      fakeRegister((identifier) => found(identifier, { CompanyStateCode: stored }));
      assert.equal((await lookUpOne(CIN)).record.state, shown);
    }
  });

  describe("OUT-5: registration dates", () => {
    const cases = {
      "not a real date": { dates: ["2020-02-30", "2019-02-29", "2020-13-01", "0000-00-00", "08/05/1973", "unknown", "1973", 1973], year: null, isWrong: true },
      "in the future, even later this year": { dates: ["2026-12-31", "2027-01-01", "9076-01-01", "9999-12-31"], year: null, isWrong: true },
      "before 1850": { dates: ["1849-12-31", "1111-11-11", "0001-01-01"], year: null, isWrong: true },
      "blank, which is not the same as wrong": { dates: ["", " ", null, undefined], year: null, isWrong: false },
      "usable: today": { dates: ["2026-12-30"], year: 2026, isWrong: false },
      "usable: the first day of 1850": { dates: ["1850-01-01"], year: 1850, isWrong: false },
      "usable: 29 February in a leap year": { dates: ["2020-02-29"], year: 2020, isWrong: false },
    };
    for (const [name, { dates, year, isWrong }] of Object.entries(cases)) {
      test(name, async () => {
        for (const date of dates) {
          fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
          const { outcome, record } = await lookUpOne(CIN);
          assert.deepEqual([outcome, record.year, record.dateIsWrong], ["found", year, isWrong], String(date));
        }
      });
    }

    test("CIN-17: \"today\" is the date in India, not the server's", () => {
      assert.equal(todayInIndia(new Date("2026-12-31T18:29:59Z")), "2026-12-31"); // 11:59 PM in India
      assert.equal(todayInIndia(new Date("2026-12-31T18:30:00Z")), "2027-01-01"); // midnight in India
    });
  });

  test("T37: blank or missing details become null", async () => {
    const blank = { CompanyName: " ", CompanyStatus: "", Listingstatus: "NA", CompanyStateCode: null, CompanyRegistrationdate_date: undefined, CompanyClass: "" };
    fakeRegister((identifier) => found(identifier, blank));
    const { outcome, record } = await lookUpOne(CIN);
    assert.equal(outcome, "found");
    assert.deepEqual(record, { name: null, status: null, listing: null, state: null, year: null, dateIsWrong: false, companyClass: null });
  });
});

test("T32: an empty list means not found, after exactly one request", async () => {
  fakeRegister(notFound);
  assert.deepEqual(await lookUpOne(CIN), { identifier: CIN, outcome: "not_found", reason: null, record: null });
  assert.equal(requested.length, 1);
});

describe("temporary failures get one retry", () => {
  const failures = {
    timeout: (options) => hang(options),
    connection_failed: () => { throw new TypeError("fetch failed"); },
    http_500: () => json({}, 500),
    http_502: () => json({}, 502),
    http_503: () => json({}, 503),
    http_504: () => json({}, 504),
  };
  for (const [reason, fail] of Object.entries(failures)) {
    test(`T31: ${reason}, then success`, async () => {
      fakeRegister((identifier, attempt, options) => (attempt === 1 ? fail(options) : found(identifier)));
      assert.equal((await lookUpOne(CIN)).outcome, "found");
      assert.equal(requested.length, 2);
    });

    test(`T30: ${reason} twice is unavailable, with no third request`, async () => {
      fakeRegister((identifier, attempt, options) => fail(options));
      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
      assert.equal(requested.length, 2);
    });
  }

  test("API-4: the time limit also covers a reply that stops half way", async () => {
    fakeRegister((identifier, attempt, options) => ({ ok: true, status: 200, json: () => hang(options) }));
    assert.deepEqual(await lookUpOne(CIN), failure(CIN, "timeout"));
  });

  test("API-5: waits before the retry", async () => {
    const times = [];
    fakeRegister(() => { times.push(performance.now()); return json({}, 503); });
    await lookUpOne(CIN, { ...FAST, retryDelayMs: 100 });
    assert.ok(times[1] - times[0] >= 95, `waited ${times[1] - times[0]} ms`);
  });
});

describe("other failures are not retried", () => {
  const cases = [
    ["T34: a refused key", () => json({ error: "Key not authorised" }, 403), "http_403"],
    ["a bad request", () => json({}, 400), "http_400"],
    ["a web page instead of data", () => new Response("<html>blocked</html>"), "unreadable_reply"],
    ["an empty reply", () => new Response(""), "unreadable_reply"],
    ["null", () => json(null), "unexpected_reply"],
    ["an error inside a normal reply", () => json({ status: "error", records: [] }), "unexpected_reply"],
    ["no list of records", () => json({ status: "ok" }), "unexpected_reply"],
    ["an empty record", () => json({ status: "ok", records: [null] }), "unexpected_reply"],
    ["T35: a different company's record", () => found("U74999DL2020PTC999999"), "unexpected_reply"],
    ["two records", () => json({ status: "ok", records: [companyRecord(CIN), companyRecord(CIN)] }), "unexpected_reply"],
  ];
  for (const [name, answer, reason] of cases) {
    test(name, async () => {
      fakeRegister(answer);
      assert.deepEqual(await lookUpOne(CIN), failure(CIN, reason));
      assert.equal(requested.length, 1);
    });
  }

  test("T34: with no key, no request is sent", async () => {
    for (const apiKey of [undefined, ""]) {
      const results = await lookUpAll([CIN, LLPIN], { apiKey, today: TODAY, limits: FAST });
      assert.deepEqual(results, [failure(CIN, "key_missing"), failure(LLPIN, "key_missing")]);
    }
  });
});

describe("rate limiting", () => {
  test("T33: a 429 is never retried, stops the rest, and keeps earlier results", async () => {
    const list = cins(10);
    fakeRegister((identifier) => (identifier === list[2] ? json({}, 429) : found(identifier)));
    const results = await lookUp(list, { ...FAST, atOnce: 1 });
    assert.deepEqual(requested, list.slice(0, 3));
    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "found", ...Array(8).fill("unavailable")]);
    assert.ok(results.slice(2).every(({ reason }) => reason === "rate_limited"));
  });

  test("API-6: a lookup waiting to retry does not send its retry", async () => {
    const [slow, refused] = cins(2);
    fakeRegister((identifier) => json({}, identifier === refused ? 429 : 503));
    const results = await lookUp([slow, refused], { ...FAST, retryDelayMs: 50 });
    assert.deepEqual(requested, [slow, refused]);
    assert.deepEqual(results.map(({ reason }) => reason), ["rate_limited", "rate_limited"]);
  });
});

describe("several lookups", () => {
  test("T38: never more than 3 at once, and results keep their order", async () => {
    let running = 0;
    let most = 0;
    fakeRegister(async (identifier) => {
      most = Math.max(most, ++running);
      await new Promise((done) => setTimeout(done, Math.random() * 10));
      running--;
      return found(identifier);
    });
    const list = cins(25);
    const results = await lookUp(list, { ...FAST, attemptMs: 1_000 });
    assert.equal(most, 3);
    assert.equal(requested.length, 25);
    assert.deepEqual(results.map(({ identifier }) => identifier), list);
  });

  test("REL-4: one failure does not affect the others", async () => {
    const [first, second, third] = cins(3);
    fakeRegister((identifier) => ({ [first]: () => found(identifier), [second]: () => json({}, 500), [third]: notFound })[identifier]());
    const results = await lookUp([first, second, third]);
    assert.deepEqual(results.map(({ outcome }) => outcome), ["found", "unavailable", "not_found"]);
  });

  test("T36: when every request hangs, everything still stops at the total limit", async () => {
    fakeRegister((identifier, attempt, options) => hang(options));
    const startedAt = performance.now();
    const results = await lookUp(cins(25), { atOnce: 3, startGapMs: 0, attemptMs: 80, retryDelayMs: 10, totalMs: 300 });
    const took = performance.now() - startedAt;
    assert.ok(took < 600, `took ${took} ms`);
    assert.equal(results.length, 25);
    assert.ok(results.every(({ outcome }) => outcome === "unavailable"));
    assert.ok(requested.length < 25); // the last ones were never started
  });

  test("API-7: the total limit also shortens a request that has just started", async () => {
    fakeRegister((identifier, attempt, options) => hang(options));
    const startedAt = performance.now();
    assert.deepEqual(await lookUpOne(CIN, { ...FAST, attemptMs: 5_000, totalMs: 100 }), failure(CIN, "timeout"));
    assert.ok(performance.now() - startedAt < 1_000);
  });
});

describe("requests are spread out, because data.gov.in refuses a burst", () => {
  let startTimes; // for each request, in milliseconds since just before the lookups began

  function timedRegister(answer) {
    const began = Date.now();
    startTimes = [];
    fakeRegister((...request) => {
      startTimes.push(Date.now() - began);
      return answer(...request);
    });
  }

  // No request may start before its turn. The 5 milliseconds are for the rounding of the clocks.
  // A busy computer can start one late, so on the real clock this does not check for that. Nothing can be
  // late on the pretend clock, so the tests that use it also say how late a request may be.
  function assertSpreadOut(gap, maxLate = Infinity) {
    startTimes.forEach((time, index) => {
      const late = time - index * gap;
      assert.ok(late >= -5 && late <= maxLate, `request ${index + 1} started after ${time} ms`);
    });
  }

  // These use the real limits. Answers of 1,400 milliseconds are the harder case: a new request can still
  // start every 500, but only while 3 run at once and the gap is counted from start to start.
  const answerTimes = { "quick answers do not make requests start sooner": 0, "slower answers do not make them start later": 1_400 };
  for (const [name, answerMs] of Object.entries(answerTimes)) {
    test(`T96: ${name}`, async (t) => {
      const list = cins(25);
      const { result: results } = await onPretendClock(t, () => {
        timedRegister(async (identifier) => {
          await new Promise((done) => setTimeout(done, answerMs));
          return found(identifier);
        });
        return lookUp(list, LIMITS);
      });
      assertSpreadOut(500, 50);
      assert.deepEqual(requested, list); // in the order of the list
      assert.deepEqual(results.map(({ identifier, outcome }) => [identifier, outcome]), list.map((cin) => [cin, "found"]));
    });
  }

  test("T96: retries keep the same pace, and 25 numbers with one retry each fit in the total limit", async (t) => {
    const { result: results, took } = await onPretendClock(t, () => {
      timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
      return lookUp(cins(25), LIMITS);
    });
    assert.equal(requested.length, 50); // two for each number
    assertSpreadOut(500, 50);
    assert.ok(took < LIMITS.totalMs, `took ${took} ms`);
    assert.ok(results.every(({ outcome }) => outcome === "found"));
  });

  test("a retry waits for its turn too", async () => {
    timedRegister((identifier, attempt) => (attempt === 1 ? json({}, 503) : found(identifier)));
    const results = await lookUp(cins(4), { ...FAST, startGapMs: 50 });
    assert.equal(requested.length, 8); // two for each number
    assertSpreadOut(50);
    assert.ok(results.every(({ outcome }) => outcome === "found"));
  });

  test("T38: slow answers still never overlap more than 3 at a time", async () => {
    let running = 0;
    let most = 0;
    timedRegister(async (identifier) => {
      most = Math.max(most, ++running);
      await new Promise((done) => setTimeout(done, 150));
      running--;
      return found(identifier);
    });
    await lookUp(cins(9), { ...FAST, startGapMs: 10, attemptMs: 1_000 });
    assert.equal(most, 3);
    assertSpreadOut(10);
  });

  test("T33: after a refusal nothing more is sent, earlier results stay, and the rest do not wait", async () => {
    timedRegister((identifier) => (requested.length === 3 ? json({}, 429) : found(identifier)));
    const startedAt = performance.now();
    const results = await lookUp(cins(25), { ...FAST, startGapMs: 100 });
    assert.equal(requested.length, 3);
    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", "found", ...Array(23).fill("rate_limited")]);
    assert.ok(performance.now() - startedAt < 1_500); // 22 more turns would take another 2.2 seconds
  });

  test("API-7: waiting for a turn never lasts longer than the total limit", async () => {
    timedRegister((identifier) => found(identifier));
    const startedAt = performance.now();
    const results = await lookUp(cins(5), { ...FAST, startGapMs: 2_000, totalMs: 100 });
    assert.ok(performance.now() - startedAt < 1_000);
    assert.equal(requested.length, 1);
    assert.deepEqual(results.map(({ outcome, reason }) => reason ?? outcome), ["found", ...Array(4).fill("out_of_time")]);
  });

  test("the real limits leave time for 25 numbers, even if every one needs its retry", () => {
    assert.ok(2 * MAX_LOOKUPS * LIMITS.startGapMs < LIMITS.totalMs);
  });
});

test("T40: the key and the address never appear in results, even when an error contains them", async () => {
  globalThis.fetch = async (address) => { throw new TypeError(`fetch failed: ${address}`); };
  assert.doesNotMatch(JSON.stringify(await lookUp([CIN, LLPIN])), /MADE-UP|api\.data\.gov\.in/);
});
