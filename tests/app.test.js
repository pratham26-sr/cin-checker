// Run with: npm test
// Runs the real app.js on a pretend page, because Node has no browser. The pretend page has
// only what app.js uses, so the design and real browsers still need checking by hand.
// fetch() is replaced, so no request is sent.

import { afterEach, beforeEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";

class FakeElement {
  constructor(tag = "") {
    Object.assign(this, { tag, className: "", value: "", hidden: false, disabled: false, checked: false, listeners: {}, children: [], ownText: "" });
  }
  get textContent() { return this.ownText + this.children.map((child) => child.textContent ?? child).join(""); }
  set textContent(text) { this.ownText = text; this.children = []; }
  append(...items) { this.children.push(...items.flatMap((item) => (item.tag === "fragment" ? item.children : [item]))); }
  replaceChildren(...items) { this.ownText = ""; this.children = []; this.append(...items); }
  querySelector() { return null; } // app.js uses it only to find invisible characters
  addEventListener(type, listener) { this.listeners[type] = listener; }
  setAttribute() {}
  removeAttribute() {}
  focus() {}
  scrollIntoView() {}
}

const elements = {};
globalThis.document = {
  getElementById: (id) => (elements[id] ??= new FakeElement()),
  createElement: (tag) => new FakeElement(tag),
  createDocumentFragment: () => new FakeElement("fragment"),
};
globalThis.window = { confirm: () => true };
globalThis.requestAnimationFrame = (draw) => setTimeout(draw);

// The page has long time limits. passTime() moves them forward, so that no test waits 35 seconds.
// Short timers are used only for drawing, and stay real.
const realTimeout = globalThis.setTimeout;
mock.timers.enable({ apis: ["setTimeout"] });
const mockTimeout = globalThis.setTimeout;
globalThis.setTimeout = (run, delay = 0) => (delay < 1_000 ? realTimeout(run, delay) : mockTimeout(run, delay));
function passTime(milliseconds) {
  mock.timers.tick(milliseconds);
  return settle();
}

await import("../public/js/app.js");

const textBox = elements.identifiers;
const button = elements["check-button"];
const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const record = { name: "A COMPANY", status: "Active", listing: null, state: "Goa", year: 2010, dateIsWrong: false, companyClass: null };
const found = (identifier) => ({ identifier, outcome: "found", reason: null, record });

let problems = []; // what app.js reports in the console, which should be nothing
console.error = (message) => problems.push(message);

let requests; // the lookups sent to our backend: { identifiers, signal, answer(reply), fail() }
beforeEach(async () => {
  type("");
  await press(); // an empty check clears whatever the last test left behind
  requests = [];
  globalThis.fetch = (address, { body, signal }) => new Promise((resolve, reject) => {
    const { identifiers } = JSON.parse(body);
    signal.addEventListener("abort", () => reject(signal.reason));
    requests.push({
      identifiers,
      signal,
      answer: (reply = Response.json({ results: identifiers.map(found) })) => { resolve(reply); return settle(); },
      fail: () => { reject(new TypeError("Failed to fetch")); return settle(); },
    });
  });
});

// Nothing cancels a lookup, so any that are left would reach their time limits during another test.
afterEach(async () => {
  await Promise.all(requests.map((request) => request.answer()));
  assert.deepEqual(problems.splice(0), []);
});

// Waits until replies have been handled. It counts turns of Node's event loop, not milliseconds,
// so a busy computer cannot make a test fail.
async function settle() {
  for (let turn = 0; turn < 20; turn++) await new Promise((done) => setImmediate(done));
}
function type(text) {
  textBox.value = text;
  textBox.listeners.input();
}
// Like a real browser, a button that is off ignores the click. Ends when the results are drawn.
async function press() {
  if (!button.disabled) await button.listeners.click();
}
const shownResults = () => elements["result-list"].textContent;

// Each test uses its own numbers, because the page remembers the answers it already has.
describe("UX-4: the page never sends the same submission twice while it is running", () => {
  test("repeated clicks during a slow lookup send one request", async () => {
    type("U74999DL2020PTC000001\nU74999DL2020PTC000002");
    for (let click = 0; click < 5; click++) await press();
    assert.equal(requests.length, 1);
    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);

    await requests[0].answer();
    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
    assert.match(shownResults(), /A COMPANY/);
  });

  test("clicks that arrive before the button is turned off are ignored too", async () => {
    type("U74999DL2020PTC000003");
    await Promise.all(Array.from({ length: 5 }, () => button.listeners.click()));
    await button.listeners.click();
    assert.equal(requests.length, 1);
  });

  test("adding a blank line does not send the same numbers again", async () => {
    type("U74999DL2020PTC000004\nU74999DL2020PTC000005");
    await press();
    type("U74999DL2020PTC000004\n\n U74999DL2020PTC000005 ");
    await press();
    assert.equal(requests.length, 1);
    await requests[0].answer();
    assert.equal(shownResults().match(/A COMPANY/g).length, 2);
    assert.equal(button.disabled, false);
  });
});

// A, B and so on are numbers. Each test uses new ones, because the page remembers its answers.
describe("UX-4: the page never asks again about a number that is being looked up", () => {
  let next = 1;
  const newNumbers = (count) => Array.from({ length: count }, () => `U74999MH2021PTC${String(next++).padStart(6, "0")}`);
  const ownerOf = (number) => `OWNER OF ${number}`; // a different name for each number, so a mix-up would show
  const answer = (request) => request.answer(Response.json({
    results: request.identifiers.map((number) => ({ ...found(number), record: { ...record, name: ownerOf(number) } })),
  }));
  const check = (...lines) => { type(lines.join("\n")); return press(); };

  const sent = () => requests.map((request) => request.identifiers);
  const summary = () => elements["register-summary"].textContent;
  // The drawn parts themselves, to show that nothing was drawn again.
  const drawn = () => [elements["register-summary"], ...elements["result-list"].children].map(({ children }) => children);
  // What the user sees: the owner or state of each entry, and the button.
  function page() {
    assert.equal(button.disabled, button.textContent === "Checking…");
    const states = { waiting: /Checking the register…/, failed: /could not be retrieved/, "not checked": /lookup limit reached/ };
    const entries = elements["result-list"].children.map(({ textContent }) => textContent.match(/OWNER OF \w{21}/)?.[0]
      ?? Object.keys(states).find((state) => states[state].test(textContent)));
    return [entries, button.textContent];
  }

  test("1. A, then B, then A again while A is running", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await check(a);
    assert.deepEqual(sent(), [[a], [b]]);
    assert.deepEqual(page(), [["waiting"], "Checking…"]);

    await answer(requests[1]); // B is no longer on the page
    assert.deepEqual(page(), [["waiting"], "Checking…"]);
    await answer(requests[0]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
  });

  test("2. A, then an empty box, then A again", async () => {
    const [a] = newNumbers(1);
    await check(a);
    await check("");
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
    await check(a);
    assert.deepEqual(sent(), [[a]]);
    assert.deepEqual(page(), [["waiting"], "Checking…"]);
    await answer(requests[0]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
  });

  test("2. the same, when the answer arrives while the box is empty", async () => {
    const [a] = newNumbers(1);
    await check(a);
    await check("");
    await answer(requests[0]);
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]); // old results do not come back
    await check(a);
    assert.deepEqual(sent(), [[a]]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]); // remembered, so shown at once
  });

  test("3. A, then A and B: only B is asked about, and each answer reaches its own entry", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(a, b);
    assert.deepEqual(sent(), [[a], [b]]);
    assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);

    await answer(requests[0]);
    assert.deepEqual(page(), [[ownerOf(a), "waiting"], "Checking…"]);
    assert.equal(summary(), "Checking the register for 1 entry…");
    await answer(requests[1]);
    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
    assert.equal(summary(), "Register: 2 found.");
  });

  test("4. A, then B, and B finishes first", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await answer(requests[1]);
    assert.deepEqual(page(), [[ownerOf(b)], "Check"]);

    // A late answer for something else. Nothing is even drawn again, so a screen reader stays quiet.
    const before = drawn();
    await answer(requests[0]);
    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
    drawn().forEach((children, position) => assert.equal(children, before[position]));

    await check(a);
    assert.deepEqual(sent(), [[a], [b]]);
    assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
  });

  test("5. A, then B, and A fails: B is not affected, and A can be tried again", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await requests[0].fail();
    assert.deepEqual(page(), [["waiting"], "Checking…"]);
    await answer(requests[1]);
    assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);

    await check(a, b);
    assert.deepEqual(sent(), [[a], [b], [a]]);
    await answer(requests[2]);
    assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
  });

  test("5. A fails after the user has come back to it", async () => {
    const [a, b] = newNumbers(2);
    await check(a);
    await check(b);
    await check(a);
    await requests[0].fail();
    assert.deepEqual(page(), [["failed"], "Check"]);
    await press();
    assert.deepEqual(sent(), [[a], [b], [a]]);
  });

  test("6. the same numbers after the lookup has finished: nothing is asked again", async () => {
    const [a, b, c] = newNumbers(3);
    await check(a, b);
    await answer(requests[0]);
    await press();
    await check(b, a);
    assert.deepEqual(sent(), [[a, b]]);
    assert.deepEqual(page(), [[ownerOf(b), ownerOf(a)], "Check"]);
    await check(a, b, c);
    assert.deepEqual(sent(), [[a, b], [c]]); // a new number is still looked up
  });

  test("IN-11: each check still covers at most 25 numbers, including those that are running", async () => {
    const numbers = newNumbers(60);
    await check(...numbers.slice(0, 25));
    await check(...numbers.slice(20)); // 40 numbers. The first 5 are running, so 20 are new
    assert.deepEqual(sent(), [numbers.slice(0, 25), numbers.slice(25, 45)]);
    for (const request of requests) await answer(request);
    assert.deepEqual(page(), [[...numbers.slice(20, 45).map(ownerOf), ...Array(15).fill("not checked")], "Check"]);
  });

  test("a number past the limit of 25 shows the lookup that an earlier check started", async () => {
    const [early, ...others] = newNumbers(26);
    await check(early);
    await check(...others, early);
    assert.deepEqual(sent(), [[early], others]);
    assert.equal(page()[0][25], "waiting"); // not "not checked", because we are asking
    await answer(requests[0]);
    assert.equal(page()[0][25], ownerOf(early));
  });

  test("T87: answers also reach entries that are not on the page yet", async () => {
    const [a, b] = newNumbers(2);
    await check(a, ...Array(99).fill("WRONG"), b, a);
    await answer(requests[0]);
    assert.equal(page()[0].length, 100);
    await elements["more-button"].listeners.click();
    assert.deepEqual(page()[0].filter(Boolean), [ownerOf(a), ownerOf(b), ownerOf(a)]);
  });

  test("the example replaces the text during a lookup: the button comes back, and old results do not", async () => {
    const [a] = newNumbers(1);
    await check(a);
    await elements["example-button"].listeners.click();
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
    await answer(requests[0]);
    assert.deepEqual([elements.results.hidden, ...page()], [true, [], "Check"]);
  });

  // The backend does not stop when the page stops waiting. So the request stays open, and trying
  // again must not make the backend do the same work twice.
  describe("UX-10: no reply within 35 seconds", () => {
    test("the page stops waiting, says so, and can be used again", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(34_999);
      assert.deepEqual(page(), [["waiting"], "Checking…"]);
      await passTime(1);
      assert.deepEqual(page(), [["failed"], "Check"]);
      assert.equal(summary(), "Register: 1 unavailable. The format results above are not affected.");
      assert.match(shownResults(), /Valid format.*could not be retrieved right now\. Try again in a few minutes\./);
      assert.equal(requests[0].signal.aborted, false); // we do not assume that the backend has stopped
    });

    test("trying again does not repeat the lookup, and the late answer is used", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await press();
      assert.deepEqual(page(), [["waiting"], "Checking…"]);
      await answer(requests[0]);
      assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
      assert.deepEqual(sent(), [[a]]);
    });

    test("a late answer is shown even if the user does nothing, and is remembered", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await answer(requests[0]);
      assert.deepEqual([...page(), summary()], [[ownerOf(a)], "Check", "Register: 1 found."]);
      await press();
      assert.deepEqual(sent(), [[a]]);
    });

    test("a late answer does not touch newer results", async () => {
      const [a, b] = newNumbers(2);
      await check(a);
      await passTime(35_000);
      await check(b);
      await answer(requests[1]);
      const before = drawn();
      await answer(requests[0]);
      assert.deepEqual([...page(), summary()], [[ownerOf(b)], "Check", "Register: 1 found."]);
      drawn().forEach((children, position) => assert.equal(children, before[position]));

      await check(a, b);
      assert.deepEqual(sent(), [[a], [b]]);
      assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
    });

    test("trying again with another number asks only about that one", async () => {
      const [a, b] = newNumbers(2);
      await check(a);
      await passTime(35_000);
      await check(a, b);
      assert.deepEqual(sent(), [[a], [b]]);
      assert.deepEqual(page(), [["waiting", "waiting"], "Checking…"]);
      await answer(requests[1]);
      assert.deepEqual(page(), [["waiting", ownerOf(b)], "Checking…"]);
      await answer(requests[0]);
      assert.deepEqual(page(), [[ownerOf(a), ownerOf(b)], "Check"]);
    });

    test("nothing waits for ever: after 60 seconds the request is closed, and the next try asks again", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await press();
      await passTime(24_999);
      assert.deepEqual([...page(), requests[0].signal.aborted], [["waiting"], "Checking…", false]);
      await passTime(1);
      assert.deepEqual([...page(), requests[0].signal.aborted], [["failed"], "Check", true]);
      await answer(requests[0]); // too late, so it changes nothing
      assert.deepEqual(page(), [["failed"], "Check"]);

      await press();
      assert.deepEqual(sent(), [[a], [a]]);
      await answer(requests[1]);
      assert.deepEqual(page(), [[ownerOf(a)], "Check"]);
    });

    test("if the connection then fails, the next try asks again", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await passTime(35_000);
      await requests[0].fail();
      assert.deepEqual(page(), [["failed"], "Check"]);
      await press();
      assert.deepEqual(sent(), [[a], [a]]);
    });

    test("an answer in time ends both limits", async () => {
      const [a] = newNumbers(1);
      await check(a);
      await answer(requests[0]);
      const before = drawn();
      await passTime(60_000);
      assert.deepEqual([...page(), requests[0].signal.aborted], [[ownerOf(a)], "Check", false]);
      drawn().forEach((children, position) => assert.equal(children, before[position]));
    });
  });
});

describe("the button always comes back", () => {
  const endings = {
    "no connection": (request) => request.fail(),
    "the backend crashes": (request) => request.answer(new Response("", { status: 500 })),
    "a reply that makes no sense": (request) => request.answer(new Response("<html>")),
    "a reply that cannot be drawn": (request) => request.answer(Response.json({ results: request.identifiers.map((identifier) => ({ identifier, outcome: "found", record: 5 })) })),
  };
  let number = 100;
  for (const [name, end] of Object.entries(endings)) {
    test(name, async () => {
      type(`U74999DL2020PTC000${number++}`);
      await press();
      assert.equal(button.disabled, true);
      await end(requests[0]);
      assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
      assert.match(shownResults(), /Valid format/);
    });
  }

  test("after a failed lookup, pressing Check tries again", async () => {
    type("U74999DL2020PTC000200");
    await press();
    await requests[0].fail();
    assert.match(shownResults(), /could not be retrieved/);
    await press();
    assert.equal(requests.length, 2);
    await requests[1].answer();
    assert.match(shownResults(), /A COMPANY/);
  });

  test("a reply that breaks the drawing", async () => {
    type("U74999DL2020PTC000201");
    await press();
    const name = { toString: 1, valueOf: 1 }; // cannot become text, so drawing it throws an error
    await requests[0].answer(Response.json({ results: [{ identifier: requests[0].identifiers[0], outcome: "found", record: { name } }] }));
    assert.deepEqual([button.disabled, button.textContent], [false, "Check"]);
    assert.equal(problems.splice(0).length, 1);
  });

  test("entries with nothing to look up turn it off only while they are drawn", async () => {
    type("hello");
    const drawing = button.listeners.click();
    assert.deepEqual([button.disabled, button.textContent], [true, "Checking…"]);
    await drawing;
    assert.deepEqual([requests.length, button.disabled], [0, false]);
  });
});

test("T89: different text can be checked straight away, and only its answers are shown", async () => {
  type(CIN);
  await press();
  assert.equal(button.disabled, true);
  type(LLPIN);
  assert.equal(button.disabled, false); // changed text does not have to wait
  await press();
  assert.deepEqual(requests.map((request) => request.identifiers), [[CIN], [LLPIN]]);

  await requests[0].answer(); // for the older check: remembered, but not shown
  assert.doesNotMatch(shownResults(), /A COMPANY/);
  assert.equal(button.disabled, true); // the newer one is still running
  await requests[1].answer();
  assert.match(shownResults(), /AAA-0565.*A COMPANY/);
  assert.equal(button.disabled, false);
});

test("a new number added during a lookup is looked up too", async () => {
  const [first, second] = ["U74999DL2020PTC000401", "U74999DL2020PTC000402"];
  type(first);
  await press();
  type(`${first}\n${second}`);
  await press();
  assert.deepEqual(requests.map((request) => request.identifiers), [[first], [second]]);
  for (const request of requests) await request.answer();
  assert.equal(shownResults().match(/A COMPANY/g).length, 2);
  assert.doesNotMatch(shownResults(), /Checking the register/);
});

test("T90: checking again asks only for what failed", async () => {
  const [first, second] = ["U74999DL2020PTC000301", "U74999DL2020PTC000302"];
  type(`${first}\n${second}`);
  await press();
  await requests[0].answer(Response.json({ results: [found(first)] }));
  await press();
  assert.deepEqual(requests[1].identifiers, [second]);
  await requests[1].answer();
});

test("the format results are on the page before the register replies", async () => {
  type("L17110MH1973PLC019787");
  await press();
  assert.match(shownResults(), /Valid format.*Checking the register….*Maharashtra/);
  await requests[0].answer();
  assert.match(shownResults(), /Goa.*The CIN indicates the state as Maharashtra\./);
});
