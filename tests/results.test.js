// Run with: npm test
// Numbers such as T87 refer to docs/requirements.md, section 14.
// Every entry here comes from the real checkList(), so these tests fail if its result changes.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkList } from "../public/js/list.js";
import {
  filterEntries,
  getDetails,
  getNextEntries,
  getShownText,
  getStatus,
  needsAttention,
  splitInvisible,
  summarize,
} from "../public/js/results.js";

const YEAR = 2026;
const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const INVALID = "L17110MH1973PLC01978"; // 20 characters
const FOREIGN = "F06315";
const WARNED = "U74999XX2099XYZ123456"; // unknown state, future year, unknown type

const check = (...lines) => checkList(lines.join("\n"), YEAR).entries;
const checkOne = (line) => check(line)[0];

const cin = (number) => `U74999DL2020PTC${String(number).padStart(6, "0")}`;
const cins = (count) => Array.from({ length: count }, (_, index) => cin(index + 1));

// Shows details as "label: value", which is easier to read in a test.
const detailsOf = (line) => getDetails(checkOne(line)).map(({ label, value }) => `${label}: ${value}`);
const detailOf = (line, label) => getDetails(checkOne(line)).find((detail) => detail.label === label);

describe("getStatus", () => {
  const cases = [
    ["a valid CIN", CIN, "valid", "Valid format"],
    ["a valid LLPIN", LLPIN, "valid", "Valid format"],
    ["a valid CIN with warnings", WARNED, "valid", "Valid format"],
    ["an invalid CIN", INVALID, "invalid", "Invalid format"],
    ["an invalid LLPIN", "AAA0565", "invalid", "Invalid format"],
    ["unrecognised text", "hello", "invalid", "Invalid format"],
    ["T65: a foreign number", FOREIGN, "unsupported", "Not supported"],
  ];
  for (const [name, line, status, label] of cases) {
    test(name, () => assert.deepEqual(getStatus(checkOne(line)), { name: status, label }));
  }
});

describe("getDetails: valid entries", () => {
  test("a CIN shows every decoded detail, with its source", () => {
    const source = "Decoded from CIN";
    assert.deepEqual(getDetails(checkOne(CIN)), [
      { label: "Company or LLP", value: "Company", source: null, note: null },
      { label: "Listing", value: "Listed", source, note: null },
      { label: "State", value: "Maharashtra", source, note: null },
      { label: "Year of incorporation", value: "1973", source, note: null },
      { label: "Company type", value: "Public limited company", source, note: null },
    ]);
  });

  test("an LLPIN never seems to contain a state, year or listing", () => {
    const note = "An LLPIN does not contain this.";
    assert.deepEqual(getDetails(checkOne(LLPIN)), [
      { label: "Company or LLP", value: "LLP", source: null, note: null },
      { label: "Listing", value: "Not applicable to LLPs", source: null, note: null },
      { label: "State", value: "Not available", source: null, note },
      { label: "Year of incorporation", value: "Not available", source: null, note },
      { label: "Company type", value: "LLP", source: null, note: null },
    ]);
  });

  test("T14 to T16: unknown codes are shown, not guessed, and a future year is kept", () => {
    assert.deepEqual(detailsOf(WARNED), [
      "Company or LLP: Company",
      "Listing: Unlisted",
      "State: Not known (code XX)",
      "Year of incorporation: 2099",
      "Company type: Not known (code XYZ)",
    ]);
  });

  test("T61: the note about NPL is always included", () => {
    const { value, note } = detailOf("U74999DL2020NPL123456", "Company type");
    assert.equal(value, "Not-for-profit (Section 8) company");
    assert.equal(note, "This meaning comes from secondary sources, not from official data.");
  });

  test("year 0000 is shown in full", () => {
    assert.equal(detailOf("U74999DL0000PTC123456", "Year of incorporation").value, "0000");
  });
});

describe("getDetails: entries that are not valid show only what they appear to be", () => {
  const cases = [
    ["a CIN", INVALID, "Entered as a CIN (company)"],
    ["an LLPIN", "AAA0565", "Entered as an LLPIN (LLP)"],
    ["a foreign number", FOREIGN, "Foreign company number"],
    ["unrecognised text", "hello", "Not recognised"],
    ["several identifiers", `${CIN}, ${LLPIN}`, "Not recognised"],
    ["a very long line", "x".repeat(5000), "Not recognised"],
  ];
  for (const [name, line, value] of cases) {
    test(name, () => assert.deepEqual(detailsOf(line), [`Company or LLP: ${value}`]));
  }
});

describe("getShownText", () => {
  const shown = (line) => getShownText(checkOne(line));

  test("T3: keeps the user's own lowercase letters, without the outer spaces", () => {
    assert.equal(shown(`  ${CIN.toLowerCase()}\t`), CIN.toLowerCase());
  });

  test("keeps spaces inside the entry", () => {
    assert.equal(shown(" AAA  0565 "), "AAA  0565");
  });

  test("T9: HTML stays exactly as typed", () => {
    assert.equal(shown("<b>test</b>"), "<b>test</b>");
  });

  test("T8: shows 100 characters in full, and shortens 101", () => {
    assert.equal(shown("x".repeat(100)), "x".repeat(100));
    assert.equal(shown("x".repeat(101)), `${"x".repeat(100)}…`);
  });

  test("T8: shortening does not change the entry", () => {
    const entry = checkOne("x".repeat(5000));
    getShownText(entry);
    assert.equal(entry.original, "x".repeat(5000));
  });

  test("never cuts an emoji in half", () => {
    assert.equal(shown("😀".repeat(101)), `${"😀".repeat(100)}…`);
  });

  test("an identifier after many blank characters is still visible", () => {
    for (const blank of [" ", "\t", "\u00A0", "\u200B", "\uFEFF"]) {
      assert.equal(shown(blank.repeat(500) + LLPIN), LLPIN);
    }
  });
});

describe("splitInvisible", () => {
  const visible = (text) => ({ text, invisible: false });
  const code = (text) => ({ text, invisible: true });

  test("an entry that is only U+2800 is shown as its code", () => {
    const entry = checkOne("\u2800");
    assert.deepEqual(splitInvisible(getShownText(entry)), [code("U+2800")]);
    assert.equal(entry.original, "\u2800"); // the entry itself still has the real character
    assert.equal(entry.errors[0].code, "NOT_RECOGNISED");
  });

  test("shows where the character is, and every one of them", () => {
    assert.deepEqual(splitInvisible("L17\u2800\u2800MH"), [visible("L17"), code("U+2800"), code("U+2800"), visible("MH")]);
  });

  test("covers other characters that cannot be seen", () => {
    const cases = {
      "\u3164": "U+3164", // Hangul filler
      "\u200B": "U+200B", // zero-width space
      "\u00A0": "U+00A0", // non-breaking space
      "\u202E": "U+202E", // reverses the direction of text
      "\t": "U+0009",
      "\u034F": "U+034F",
      "\u{E0041}": "U+E0041", // a code with 5 digits
    };
    for (const [character, name] of Object.entries(cases)) {
      assert.deepEqual(splitInvisible(`A${character}B`), [visible("A"), code(name), visible("B")]);
    }
  });

  test("leaves everything that can be seen, and ordinary spaces, as they are", () => {
    for (const text of [CIN, "AAA  0565", "AAA–0565", "<b>test</b>", "₹ क 😀", "U+2800"]) {
      assert.deepEqual(splitInvisible(text), [visible(text)]);
    }
    assert.deepEqual(splitInvisible(""), []);
  });

  test("a message that quotes an invisible character shows it too", () => {
    const { message } = checkOne("L17110\u2800MH1973PLC019786").errors[1];
    assert.deepEqual(splitInvisible(message), [
      visible('A CIN has only letters and digits. Found "'), code("U+2800"), visible('" at position 7.'),
    ]);
  });
});

describe("the \"Needs attention\" filter", () => {
  test("includes entries that are not valid or have a warning, but not ordinary repeats", () => {
    const entries = check(CIN, CIN, LLPIN, INVALID, FOREIGN, "hello", WARNED);
    assert.deepEqual(entries.map(needsAttention), [false, false, false, true, true, true, true]);
    assert.deepEqual(filterEntries(entries, true).map((entry) => entry.line), [4, 5, 6, 7]);
  });

  test("turned off, it gives every entry", () => {
    const entries = check(CIN, INVALID);
    assert.deepEqual(filterEntries(entries, false), entries);
  });

  test("gives an empty list when nothing needs attention", () => {
    assert.deepEqual(filterEntries(check(CIN, LLPIN), true), []);
  });

  test("T88: finds a problem on the last of 2,000 lines", () => {
    const entries = check(...cins(1999), INVALID);
    const firstShown = getNextEntries(filterEntries(entries, true), 0);
    assert.deepEqual(firstShown.map((entry) => entry.line), [2000]);
  });
});

describe("T87: showing 100 results at a time", () => {
  test("250 entries come as 100, 100 and 50, with none missing or repeated", () => {
    const entries = check(...cins(250));
    const steps = [0, 100, 200].map((alreadyShown) => getNextEntries(entries, alreadyShown));
    assert.deepEqual(steps.map((step) => step.length), [100, 100, 50]);
    assert.deepEqual(steps.flat(), entries);
  });

  test("gives nothing more after the last entry", () => {
    assert.equal(getNextEntries(check(...cins(100)), 0).length, 100);
    assert.deepEqual(getNextEntries(check(...cins(100)), 100), []);
  });
});

describe("summarize", () => {
  const cases = [
    ["one entry", [CIN], "1 entry: 1 with a valid format."],
    ["only invalid entries", ["hello", INVALID], "2 entries: 2 with an invalid format."],
    ["one repeat", [CIN, INVALID, CIN], "3 entries: 2 with a valid format, 1 with an invalid format. 1 repeat."],
    ["several repeats", [CIN, CIN, CIN], "3 entries: 3 with a valid format. 2 repeats."],
    [
      "everything at once",
      [CIN, LLPIN, INVALID, FOREIGN, WARNED, INVALID],
      "6 entries: 3 with a valid format, 2 with an invalid format, 1 not supported. 1 repeat. 1 with a warning.",
    ],
  ];
  for (const [name, lines, summary] of cases) {
    test(name, () => assert.equal(summarize(check(...lines)), summary));
  }

  test("T87: counts every entry, not only the first 100", () => {
    assert.equal(summarize(check(...cins(250))), "250 entries: 250 with a valid format.");
    assert.match(summarize(check(...cins(2000))), /^2,000 entries: 2,000 with a valid format\.$/);
  });
});

describe("rules for every kind of entry", () => {
  const lines = [CIN, ` ${LLPIN.toLowerCase()}`, INVALID, "AAA0565", FOREIGN, "hello", WARNED, CIN, "x".repeat(5000)];

  test("nothing claims that a company or LLP is registered or exists", () => {
    const entries = check(...lines);
    const words = JSON.stringify([entries.map(getStatus), entries.map(getDetails), summarize(entries)]);
    assert.doesNotMatch(words, /regist|exist|verif|active|genuine|\blive\b/i);
  });

  test("every detail is ready to show as text", () => {
    for (const detail of check(...lines).flatMap(getDetails)) {
      assert.deepEqual(Object.keys(detail), ["label", "value", "source", "note"]);
      assert.equal(typeof detail.value, "string");
      assert.notEqual(detail.value, "");
    }
  });

  test("the entries from checkList() are never changed", () => {
    const entries = check(...lines);
    const before = structuredClone(entries);
    entries.forEach((entry) => [getStatus(entry), getDetails(entry), getShownText(entry), needsAttention(entry)]);
    filterEntries(entries, true);
    getNextEntries(entries, 0);
    summarize(entries);
    assert.deepEqual(entries, before);
  });
});
