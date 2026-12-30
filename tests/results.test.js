// Run with: npm test
// Numbers such as T87 refer to docs/requirements.md, section 14.
// Every entry here comes from the real checkList(), so these tests fail if its result changes.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checkList } from "../public/js/list.js";
import {
  filterEntries,
  getDetails,
  getNextEntries,
  getRegister,
  getShownText,
  getStatus,
  needsAttention,
  splitInvisible,
  summarize,
  summarizeRegister,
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

describe("the register", () => {
  const REGISTER = "From register";
  const DECODED = "Decoded from CIN";
  const found = (changes = {}) => ({
    outcome: "found",
    reason: null,
    record: { name: "A COMPANY", status: "Active", listing: "Listed", state: "Maharashtra", year: 1973, dateIsWrong: false, companyClass: "Public", ...changes },
  });
  const foundLlp = (changes = {}) => found({ listing: null, companyClass: null, state: "Haryana", year: 2010, ...changes });
  const notFound = { outcome: "not_found", reason: null, record: null };
  const failed = { outcome: "unavailable", reason: "error", record: null };
  const rateLimited = { outcome: "unavailable", reason: "rate_limited", record: null };
  const tooLarge = { outcome: "unavailable", reason: "record_too_large", record: null };
  const MISSING_DETAILS = "We found this record, but some details are missing from the register.";

  const registerOf = (line, result) => getRegister(checkOne(line), result);
  const detailWith = (line, result, label) => getDetails(checkOne(line), result).find((detail) => detail.label === label);
  const pastLimit = (line) => check(...cins(25), line).at(-1); // the 26th different identifier
  const bothAre = (value) => [
    { label: "Name", value, source: null, note: null },
    { label: "Status", value, source: null, note: null },
  ];

  describe("name and status", () => {
    test("DATA-1: both are labelled \"From register\"", () => {
      for (const [line, result] of [[CIN, found()], [LLPIN, foundLlp()]]) {
        assert.deepEqual(registerOf(line, result), {
          state: "found",
          details: [
            { label: "Name", value: "A COMPANY", source: REGISTER, note: null },
            { label: "Status", value: "Active", source: REGISTER, note: null },
          ],
          messages: [],
        });
      }
    });

    test("T26, T47 and T54: both say \"Not available\" when there is no record", () => {
      for (const line of [CIN, LLPIN]) {
        for (const result of [notFound, failed, rateLimited, tooLarge]) {
          assert.deepEqual(registerOf(line, result).details, bothAre("Not available"));
        }
      }
    });

    test("T6: both say \"Not checked\" past the limit, never \"Not available\"", () => {
      for (const line of [CIN, LLPIN]) {
        const { state, details, messages } = getRegister(pastLimit(line));
        assert.equal(state, "not_checked");
        assert.deepEqual(details, bothAre("Not checked"));
        assert.deepEqual(messages, ["Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it."]);
      }
    });

    test("ST-1: while waiting, nothing is said to be missing", () => {
      assert.deepEqual(registerOf(CIN), { state: "waiting", details: [], messages: ["Checking the register…"] });
    });

    test("a name or status that the record does not have is \"Not available\", without a source", () => {
      const { details, messages } = registerOf(CIN, found({ name: null, status: null }));
      assert.deepEqual(details, bothAre("Not available"));
      assert.deepEqual(messages, [MISSING_DETAILS]);
    });
  });

  describe("OUT-3: where the register and the CIN differ, the register's value comes first", () => {
    const cases = [
      ["T28: year", "U14107ML2006PTC008239", { year: 2008 }, "Year of incorporation", "2008", "The CIN indicates the year as 2006."],
      ["state", CIN, { state: "Goa" }, "State", "Goa", "The CIN indicates the state as Maharashtra."],
      ["listing", CIN, { listing: "Unlisted" }, "Listing", "Unlisted", "The CIN indicates the listing as Listed."],
      ["listing, the other way round", "U14107ML2006PTC008239", { listing: "Listed" }, "Listing", "Listed", "The CIN indicates the listing as Unlisted."],
      ["a state code we do not know", WARNED, { state: "Goa" }, "State", "Goa", "The CIN indicates the state as code XX."],
    ];
    for (const [name, line, changes, label, value, note] of cases) {
      test(name, () => assert.deepEqual(detailWith(line, found(changes), label), { label, value, source: REGISTER, note }));
    }

    test("a future year in the CIN keeps its warning (CIN-18)", () => {
      const line = "U74999DL2099PTC123456";
      assert.equal(detailWith(line, found({ year: 2009 }), "Year of incorporation").note, "The CIN indicates the year as 2099.");
      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
    });

    test("the same value needs no note, however \"and\" is written", () => {
      for (const { source, note } of getDetails(checkOne(CIN), found()).slice(1, 4)) assert.deepEqual([source, note], [REGISTER, null]);
      const state = detailWith("U74999JK2020PTC123456", found({ state: "Jammu and Kashmir" }), "State");
      assert.deepEqual([state.value, state.note], ["Jammu and Kashmir", null]);
    });
  });

  test("OUT-2 and T37: a value the register does not have comes from the CIN, and is labelled so", () => {
    const blank = found({ listing: null, state: null, year: null });
    const values = getDetails(checkOne(CIN), blank).slice(1, 4);
    assert.deepEqual(values.map(({ value }) => value), ["Listed", "Maharashtra", "1973"]);
    for (const { source, note } of values) assert.deepEqual([source, note], [DECODED, null]);
    assert.deepEqual(registerOf(CIN, blank).messages, [MISSING_DETAILS]);
  });

  describe("OUT-4: the register's class and the decoded type", () => {
    test("both are shown, each with its own source", () => {
      const line = "U74999DL2020NPL123456";
      const result = found({ companyClass: "Private" });
      const type = detailWith(line, result, "Company type");
      assert.deepEqual([type.value, type.source], ["Not-for-profit (Section 8) company", DECODED]);
      assert.deepEqual(detailWith(line, result, "Class in the register"), { label: "Class in the register", value: "Private", source: REGISTER, note: null });
    });

    test("both are shown when they disagree, or when the type code is not known", () => {
      const values = (line) => [detailWith(line, found(), "Company type").value, detailWith(line, found(), "Class in the register").value];
      assert.deepEqual(values("U74999DL2020PTC123456"), ["Private limited company", "Public"]);
      assert.deepEqual(values("U74999DL2020PLN123456"), ["Not known (code PLN)", "Public"]);
    });

    test("a blank class is \"Not available\"", () => {
      const { value, source, note } = detailWith(CIN, found({ companyClass: null }), "Class in the register");
      assert.deepEqual([value, source, note], ["Not available", null, "The register does not give this."]);
    });

    test("there is no class for an LLP, or without a record", () => {
      assert.equal(detailWith(LLPIN, foundLlp(), "Class in the register"), undefined);
      for (const result of [undefined, notFound, failed]) assert.equal(detailWith(CIN, result, "Class in the register"), undefined);
    });
  });

  describe("OUT-5: a register date that is not usable", () => {
    const wrongDate = { year: null, dateIsWrong: true };

    test("T29: shows the CIN's year with its warning, and explains why", () => {
      const line = "U99999DL9999PLC905030";
      assert.deepEqual(detailWith(line, found(wrongDate), "Year of incorporation"), {
        label: "Year of incorporation",
        value: "9999",
        source: DECODED,
        note: "The register's date is not usable, so this year comes from the CIN.",
      });
      assert.deepEqual(checkOne(line).warnings.map((warning) => warning.code), ["FUTURE_YEAR"]);
      assert.deepEqual(registerOf(line, found(wrongDate)).messages, [MISSING_DETAILS]);
    });

    test("an LLP has no year to use instead", () => {
      const { value, source, note } = detailWith(LLPIN, foundLlp(wrongDate), "Year of incorporation");
      assert.deepEqual([value, source, note], ["Not available", null, "The register's date is not usable."]);
    });

    test("nothing about an LLP says that a detail comes from a CIN", () => {
      for (const result of [undefined, foundLlp(), foundLlp(wrongDate), foundLlp({ year: null }), notFound, failed, tooLarge]) {
        assert.doesNotMatch(JSON.stringify([getDetails(checkOne(LLPIN), result), registerOf(LLPIN, result)]), /\bCIN\b/);
      }
    });
  });

  describe("LLPs", () => {
    test("T24: state and year come from the register, and nothing counts as missing (ST-3)", () => {
      const [, listing, state, year] = getDetails(checkOne(LLPIN), foundLlp());
      assert.equal(listing.value, "Not applicable to LLPs");
      assert.deepEqual(state, { label: "State", value: "Haryana", source: REGISTER, note: null });
      assert.deepEqual(year, { label: "Year of incorporation", value: "2010", source: REGISTER, note: null });
      assert.deepEqual(registerOf(LLPIN, foundLlp()).messages, []);
      assert.equal(detailWith(LLPIN, foundLlp({ state: null }), "State").note, "The register does not give this.");
    });

    test("T26 and T47: without a record, state and year stay \"Not available\"", () => {
      for (const result of [undefined, notFound, failed, tooLarge]) {
        assert.deepEqual(getDetails(checkOne(LLPIN), result), getDetails(checkOne(LLPIN)));
      }
    });

    test("ST-2: past the limit, state and year are \"Not checked\"", () => {
      const [, listing, state, year, type] = getDetails(pastLimit(LLPIN)).map(({ value }) => value);
      assert.deepEqual([listing, state, year, type], ["Not applicable to LLPs", "Not checked", "Not checked", "LLP"]);
    });

    test("an answer from an earlier check is used, even past the limit", () => {
      assert.equal(getRegister(pastLimit(LLPIN), foundLlp()).state, "found");
      assert.equal(getDetails(pastLimit(LLPIN), notFound)[2].value, "Not available");
    });
  });

  test("T25: \"not found\" never says that the company does not exist", () => {
    const { state, messages } = registerOf(CIN, notFound);
    assert.equal(state, "not_found");
    assert.deepEqual(messages, ["The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing."]);
    assert.deepEqual(getDetails(checkOne(CIN), notFound), getDetails(checkOne(CIN))); // everything the CIN says stays
  });

  test("T27: explains the missing Chhattisgarh companies", () => {
    assert.match(registerOf("L27106CT1999PLC013756", notFound).messages[1], /no Chhattisgarh companies/);
  });

  test("a failed lookup is \"unavailable\", never \"not found\", and says if there were too many requests", () => {
    assert.equal(registerOf(CIN, failed).state, "unavailable");
    assert.deepEqual(registerOf(CIN, failed).messages, ["The format is valid, but registration information could not be retrieved right now. Try again in a few minutes."]);
    assert.deepEqual(registerOf(CIN, rateLimited).messages, ["The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes."]);
    for (const result of [failed, rateLimited]) assert.doesNotMatch(registerOf(CIN, result).messages.join(), /not found|exist|invalid/i);
  });

  test("T95: a record that is too large keeps everything from the CIN, and nothing suggests waiting", () => {
    const { state, messages } = registerOf(CIN, tooLarge);
    assert.equal(state, "unavailable");
    assert.deepEqual(messages, ["The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue."]);
    assert.doesNotMatch(messages.join(), /minute|later|right now|not found|exist|invalid/i);
    assert.deepEqual(getDetails(checkOne(CIN), tooLarge), getDetails(checkOne(CIN)));
    assert.equal(summarizeRegister(check(CIN), new Map([[CIN, tooLarge]])), "Register: 1 unavailable. The format results above are not affected.");
  });

  test("T44 and DATA-3: nothing calls the data live, or says that a company or LLP does not exist", async () => {
    const page = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
    const results = [undefined, { outcome: "waiting" }, found(), found({ name: null, year: null, dateIsWrong: true }), foundLlp(), notFound, failed, rateLimited, tooLarge];
    const words = [CIN, LLPIN, "L27106CT1999PLC013756"].flatMap((line) => (
      results.map((result) => JSON.stringify([registerOf(line, result), getDetails(checkOne(line), result)]))));

    for (const text of [page, ...words]) {
      assert.doesNotMatch(text, /\blive\b|real-time|\bcurrent\b|up to date/i);
      const rest = text.replace(/does not mean (that )?(a|the) company or LLP does not exist/g, "");
      assert.doesNotMatch(rest, /exist/i);
    }
  });

  test("ST-1: an entry past the limit is waiting too, if an earlier check has asked about it", () => {
    for (const line of [CIN, LLPIN]) assert.equal(getRegister(pastLimit(line), { outcome: "waiting" }).state, "waiting");
    assert.equal(summarizeRegister(check(CIN), new Map([[CIN, { outcome: "waiting" }]])), "Checking the register for 1 entry…");
  });

  test("shows which entries are waiting, and which are past the limit", () => {
    const entries = check(...cins(26), cin(1), cin(26));
    const states = entries.map((entry) => getRegister(entry).state);
    assert.deepEqual(states, [...Array(25).fill("waiting"), "not_checked", "waiting", "not_checked"]);
  });

  test("entries that are not valid have nothing from the register", () => {
    for (const line of [INVALID, FOREIGN, "hello"]) assert.equal(registerOf(line, failed), null);
  });

  test("VAL-2: no lookup result changes the format result", () => {
    const entry = checkOne(CIN);
    const before = structuredClone(entry);
    for (const result of [found(), notFound, failed, rateLimited, tooLarge]) {
      getRegister(entry, result);
      getDetails(entry, result);
      assert.deepEqual(getStatus(entry), { name: "valid", label: "Valid format" });
      assert.equal(needsAttention(entry), false);
    }
    assert.deepEqual(entry, before);
  });

  test("the summary counts every outcome separately, including repeats", () => {
    const entries = check(...cins(26), cin(1), INVALID);
    assert.equal(summarizeRegister(entries, new Map()), "Checking the register for 26 entries…");
    assert.equal(summarizeRegister(check(CIN), new Map()), "Checking the register for 1 entry…");

    const results = new Map(cins(25).map((identifier) => [identifier, found()]));
    assert.equal(summarizeRegister(entries, results), "Register: 26 found, 1 not checked.");
    results.set(cin(2), notFound).set(cin(3), failed);
    assert.equal(
      summarizeRegister(entries, results),
      "Register: 24 found, 1 not found, 1 unavailable, 1 not checked. The format results above are not affected.",
    );
    assert.equal(summarizeRegister(check(INVALID, "hello"), new Map()), "");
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
