// Run with: npm test
// Numbers such as T67 refer to docs/requirements.md, section 14.1.
// T58 is a speed benchmark, so it is deliberately not here.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkIdentifier } from "../public/js/identifiers.js";
import { checkList } from "../public/js/list.js";

const YEAR = 2026; // a fixed "current year", so these tests never expire
const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const INVALID = "L17110MH1973PLC01978"; // 20 characters

// Made-up CINs with a valid format. cin(1) ends in 000001.
const cin = (number) => `U74999DL2020PTC${String(number).padStart(6, "0")}`;
// cins(1, 3) gives cin(1), cin(2) and cin(3).
const cins = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => cin(from + index));

const checkLines = (lines) => checkList(lines.join("\n"), YEAR);
const pick = (entries, key) => entries.map((entry) => entry[key]);
const entryAt = (entries, line) => entries.find((entry) => entry.line === line);
const linesWith = (entries, lookup) => entries.filter((entry) => entry.lookup === lookup).map((entry) => entry.line);

// What checkIdentifier() returned, without the three details checkList() adds.
const withoutListDetails = ({ line, sameAsLine, lookup, ...result }) => result;

describe("the result", () => {
  test("has every detail of a valid entry", () => {
    assert.deepEqual(checkList(` ${LLPIN.toLowerCase()} `, YEAR), {
      error: null,
      entries: [
        {
          line: 1,
          sameAsLine: null,
          lookup: "needed",
          kind: "LLPIN",
          original: " aaa-0565 ",
          normalized: "AAA-0565",
          valid: true,
          errors: [],
          warnings: [],
          decoded: { entity: "LLP" },
        },
      ],
      identifiersToLookUp: ["AAA-0565"],
    });
  });

  test("T3: a lowercase CIN with outer spaces is valid, and its original text is kept", () => {
    const { entries, identifiersToLookUp } = checkList("  l17110mh1973plc019786  ", YEAR);
    assert.equal(entries[0].valid, true);
    assert.equal(entries[0].original, "  l17110mh1973plc019786  ");
    assert.equal(entries[0].normalized, CIN);
    assert.deepEqual(identifiersToLookUp, [CIN]);
  });

  test("T9: HTML is kept as plain text", () => {
    assert.equal(checkList("<b>test</b>", YEAR).entries[0].original, "<b>test</b>");
  });

  test("the current year is passed on, so future years warn correctly", () => {
    const text = "U74999DL2027PTC123456";
    assert.deepEqual(pick(checkList(text, 2026).entries[0].warnings, "code"), ["FUTURE_YEAR"]);
    assert.deepEqual(checkList(text, 2027).entries[0].warnings, []);
  });

  test("checking one list does not affect the next", () => {
    const text = cins(1, 26).join("\n");
    assert.deepEqual(checkList(text, YEAR), checkList(text, YEAR));
  });
});

describe("splitting into lines", () => {
  const expected = [
    { line: 1, original: ` ${CIN}` },
    { line: 3, original: `${LLPIN}\t` },
    { line: 4, original: "hello" },
  ];
  const endings = [
    ["Windows (CRLF)", ["\r\n", "\r\n", "\r\n"]],
    ["Linux and Mac (LF)", ["\n", "\n", "\n"]],
    ["old Mac (CR)", ["\r", "\r", "\r"]],
    ["mixed: CRLF, LF, CR", ["\r\n", "\n", "\r"]],
    ["mixed: LF, CRLF, CR", ["\n", "\r\n", "\r"]],
    ["mixed: CR, CRLF, LF", ["\r", "\r\n", "\n"]],
  ];
  for (const [name, [a, b, c]] of endings) {
    test(`T67: ${name}`, () => {
      const { entries } = checkList(` ${CIN}${a}${b}${LLPIN}\t${c}hello`, YEAR);
      assert.deepEqual(entries.map(({ line, original }) => ({ line, original })), expected);
    });
  }

  test("LIST-1: no other character ends a line", () => {
    for (const character of ["\u2028", "\u2029", "\u0085", "\v", "\f"]) {
      const { entries } = checkList(`AAA${character}BBB`, YEAR);
      assert.deepEqual(pick(entries, "original"), [`AAA${character}BBB`]);
    }
  });

  test("T2: a blank line is skipped, but still counted", () => {
    const { entries } = checkLines([CIN, "", LLPIN]);
    assert.deepEqual(pick(entries, "line"), [1, 3]);
    assert.deepEqual(pick(entries, "kind"), ["CIN", "LLPIN"]);
  });

  test("T68: blank lines at the start, in the middle and at the end", () => {
    const { entries } = checkLines(["", "  ", CIN, "", "\t", "", LLPIN, "", ""]);
    assert.deepEqual(pick(entries, "line"), [3, 7]);
  });

  test("a line ending after the last entry adds nothing", () => {
    assert.equal(checkList(`${CIN}\n`, YEAR).entries.length, 1);
    assert.equal(checkList(`${CIN}\r\n`, YEAR).entries.length, 1);
  });
});

describe("T69: which lines are blank", () => {
  const blank = [
    ["spaces", "   "],
    ["tabs", "\t\t"],
    ["a non-breaking space", "\u00A0"],
    ["a wide space", "\u3000"],
    ["a line separator", "\u2028"],
    ["a zero-width space", "\u200B"],
    ["a byte order mark", "\uFEFF"],
    ["a control character", "\u0000"],
    ["a mixture", " \t\u00A0\u200B\uFEFF "],
  ];
  for (const [name, text] of blank) {
    test(`(a) ${name}: skipped`, () => {
      const { entries, identifiersToLookUp } = checkLines([CIN, text, LLPIN]);
      assert.deepEqual(pick(entries, "line"), [1, 3]);
      assert.deepEqual(identifiersToLookUp, [CIN, LLPIN]);
    });
  }

  for (const [name, text] of [["Braille blank U+2800", "\u2800"], ["Hangul filler U+3164", "\u3164"]]) {
    test(`(b) ${name}: not blank, so it is checked and not recognised`, () => {
      const { entries } = checkLines([CIN, text, LLPIN]);
      assert.deepEqual(pick(entries, "line"), [1, 2, 3]);
      assert.equal(entries[1].original, text);
      assert.equal(entries[1].valid, false);
      assert.equal(entries[1].lookup, "none");
      assert.deepEqual(pick(entries[1].errors, "code"), ["NOT_RECOGNISED"]);

      const alone = checkList(text, YEAR); // not EMPTY_INPUT
      assert.equal(alone.error, null);
      assert.equal(alone.entries.length, 1);
    });
  }
});

// The lists for T70 to T80. T81 checks all of them again.
const LISTS = {
  T70: [CIN, LLPIN, "F06315", "hello"],
  "T71 (24)": cins(1, 24),
  "T71 (25)": cins(1, 25),
  "T71 (26)": cins(1, 26),
  T72: [...cins(1, 26), cin(26), cin(3)],
  T73: [...cins(1, 25), cin(1), cin(26)],
  T74: [...Array(25).fill(cin(1)), ...cins(2, 26)],
  T75: [...cins(1, 25), INVALID, INVALID, cin(26)],
  T76: [...cins(1, 26), ` ${cin(25).toLowerCase()} `, `\t${cin(26).toLowerCase()} `],
  T77: [...cins(1, 25), LLPIN],
  T78: [...cins(1, 24), "U74999XX2020PTC123456", cin(25)],
  T79: [CIN, ` ${CIN}`, CIN.toLowerCase(), `\u200B${CIN}\t`],
  T80: ["AAA0565", "AAA-0565"],
};

describe("checking entries", () => {
  test("T70: each result is exactly what checkIdentifier() gives, in order", () => {
    const lines = [...LISTS.T70, INVALID, "U74999XX2099XYZ123456", "AAA0565", `${CIN}, ${LLPIN}`];
    const { error, entries } = checkLines(lines);
    assert.equal(error, null);
    assert.deepEqual(entries.map(withoutListDetails), lines.map((line) => checkIdentifier(line, YEAR)));
    assert.deepEqual(pick(entries, "kind").slice(0, 4), ["CIN", "LLPIN", "FOREIGN", "UNKNOWN"]);
    assert.deepEqual(pick(entries, "lookup").slice(0, 4), ["needed", "needed", "none", "none"]);
  });

  test("T8: a very long line is rejected and kept in full, and the next line still works", () => {
    const long = "x".repeat(5000);
    const { error, entries, identifiersToLookUp } = checkLines([long, CIN]);
    assert.equal(error, null);
    assert.deepEqual(pick(entries[0].errors, "code"), ["TOO_LONG"]);
    assert.equal(entries[0].original, long);
    assert.deepEqual(identifiersToLookUp, [CIN]);
  });

  test("the 100-character limit applies to each line", () => {
    const { entries } = checkLines(["x".repeat(100), "x".repeat(101)]);
    assert.deepEqual(entries.map((entry) => entry.errors[0].code), ["NOT_RECOGNISED", "TOO_LONG"]);
  });
});

describe("duplicates", () => {
  test("T4: the same CIN three times gives three results and one lookup", () => {
    const { entries, identifiersToLookUp } = checkLines([CIN, CIN.toLowerCase(), CIN]);
    assert.deepEqual(pick(entries, "original"), [CIN, CIN.toLowerCase(), CIN]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, 1, 1]);
    assert.deepEqual(pick(entries, "lookup"), ["needed", "needed", "needed"]);
    assert.deepEqual(identifiersToLookUp, [CIN]);
  });

  test("T79: every duplicate points to the first occurrence, not the previous one", () => {
    const { entries } = checkLines(LISTS.T79);
    assert.deepEqual(pick(entries, "line"), [1, 2, 3, 4]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, 1, 1, 1]);
    assert.deepEqual(pick(entries, "original"), LISTS.T79);
  });

  test("points to the line number in the text box, counting blank lines", () => {
    const { entries } = checkLines(["", CIN, "", LLPIN, "", CIN, LLPIN]);
    assert.deepEqual(pick(entries, "line"), [2, 4, 6, 7]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, null, 2, 4]);
  });

  test("invalid duplicates are marked too, and never looked up", () => {
    const { entries, identifiersToLookUp } = checkLines(["hello", INVALID, " HELLO ", INVALID]);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, null, 1, 2]);
    assert.deepEqual(pick(entries, "lookup"), ["none", "none", "none", "none"]);
    assert.deepEqual(identifiersToLookUp, []);
  });

  test("T80: a mistyped LLPIN is not a duplicate of the correct one", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T80);
    assert.deepEqual(pick(entries, "sameAsLine"), [null, null]);
    assert.deepEqual(pick(entries, "lookup"), ["none", "needed"]);
    assert.deepEqual(identifiersToLookUp, ["AAA-0565"]);
  });
});

describe("the limit of 25 lookups", () => {
  for (const [count, toLookUp, pastLimit] of [[24, 24, []], [25, 25, []], [26, 25, [26]]]) {
    test(`T71: ${count} different valid identifiers`, () => {
      const { entries, identifiersToLookUp } = checkLines(cins(1, count));
      assert.equal(entries.length, count);
      assert.deepEqual(identifiersToLookUp, cins(1, toLookUp));
      assert.deepEqual(linesWith(entries, "limit_reached"), pastLimit);
    });
  }

  test("T71: an entry past the limit is still valid and decoded", () => {
    const last = checkLines(cins(1, 26)).entries[25];
    assert.equal(last.lookup, "limit_reached");
    assert.deepEqual(withoutListDetails(last), checkIdentifier(cin(26), YEAR));
    assert.equal(last.valid, true);
    assert.equal(last.decoded.state.name, "Delhi");
  });

  test("T5, T6: with 30 different identifiers, the first 25 are looked up", () => {
    const { entries, identifiersToLookUp } = checkLines(cins(1, 30));
    assert.equal(entries.length, 30);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
    assert.deepEqual(linesWith(entries, "limit_reached"), [26, 27, 28, 29, 30]);
  });

  test("T7: 30 lines with only 20 different identifiers need 20 lookups", () => {
    const { entries, identifiersToLookUp } = checkLines([...cins(1, 20), ...cins(1, 10)]);
    assert.equal(entries.length, 30);
    assert.deepEqual(identifiersToLookUp, cins(1, 20));
    assert.deepEqual(linesWith(entries, "limit_reached"), []);
  });

  test("T56: invalid entries use no places", () => {
    const invalid = Array.from({ length: 10 }, (_, index) => `wrong ${index}`);
    const { entries, identifiersToLookUp } = checkLines([...invalid, ...cins(1, 25)]);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
    assert.deepEqual(linesWith(entries, "none"), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test("T72: duplicates after the limit copy their first occurrence", () => {
    const { entries } = checkLines(LISTS.T72);
    assert.equal(entryAt(entries, 27).lookup, "limit_reached");
    assert.equal(entryAt(entries, 27).sameAsLine, 26);
    assert.equal(entryAt(entries, 28).lookup, "needed");
    assert.equal(entryAt(entries, 28).sameAsLine, 3);
  });

  test("T73: a duplicate uses no place", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T73);
    assert.equal(entryAt(entries, 26).lookup, "needed");
    assert.deepEqual(linesWith(entries, "limit_reached"), [27]);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
  });

  test("T74: the same CIN 25 times uses one place", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T74);
    assert.deepEqual(identifiersToLookUp, cins(1, 25));
    assert.deepEqual(linesWith(entries, "limit_reached"), [50]);
  });

  test("T75: invalid duplicates at the limit", () => {
    const { entries } = checkLines(LISTS.T75);
    assert.deepEqual(linesWith(entries, "none"), [26, 27]);
    assert.equal(entryAt(entries, 26).sameAsLine, null);
    assert.equal(entryAt(entries, 27).sameAsLine, 26);
    assert.deepEqual(linesWith(entries, "limit_reached"), [28]);
  });

  test("T76: differently written duplicates on both sides of the limit", () => {
    const { entries } = checkLines(LISTS.T76);
    assert.equal(entryAt(entries, 27).lookup, "needed");
    assert.equal(entryAt(entries, 27).sameAsLine, 25);
    assert.equal(entryAt(entries, 28).lookup, "limit_reached");
    assert.equal(entryAt(entries, 28).sameAsLine, 26);
  });

  test("T77: CINs and LLPINs share the limit", () => {
    const { entries } = checkLines(LISTS.T77);
    assert.equal(entryAt(entries, 26).kind, "LLPIN");
    assert.equal(entryAt(entries, 26).valid, true);
    assert.deepEqual(linesWith(entries, "limit_reached"), [26]);
  });

  test("T78: a valid CIN with a warning uses a place", () => {
    const { entries, identifiersToLookUp } = checkLines(LISTS.T78);
    assert.equal(entryAt(entries, 25).warnings.length, 1);
    assert.equal(entryAt(entries, 25).lookup, "needed");
    assert.equal(identifiersToLookUp[24], "U74999XX2020PTC123456");
    assert.deepEqual(linesWith(entries, "limit_reached"), [26]);
  });
});

describe("T81: rules that hold for every list", () => {
  for (const [name, lines] of Object.entries(LISTS)) {
    test(name, () => {
      const { entries, identifiersToLookUp } = checkLines(lines);
      const firsts = entries.filter((entry) => entry.sameAsLine === null);

      assert.equal(entries.length, lines.length); // nothing is discarded
      assert.equal(new Set(identifiersToLookUp).size, identifiersToLookUp.length);
      assert.deepEqual(identifiersToLookUp, pick(firsts.filter((entry) => entry.valid), "normalized").slice(0, 25));
      assert.deepEqual(identifiersToLookUp, pick(firsts.filter((entry) => entry.lookup === "needed"), "normalized"));

      for (const entry of entries) {
        assert.equal(entry.lookup === "none", !entry.valid);
        if (entry.sameAsLine === null) continue;
        const first = entryAt(entries, entry.sameAsLine);
        assert.equal(first.sameAsLine, null);
        assert.equal(entry.normalized, first.normalized);
        assert.equal(entry.lookup, first.lookup);
      }
    });
  }
});

describe("problems with the whole input", () => {
  // T86: every whole-list error has exactly this shape, with both lists empty.
  const rejected = (text, code, message) => {
    assert.deepEqual(checkList(text, YEAR), { error: { code, message }, entries: [], identifiersToLookUp: [] });
  };
  const assertEmpty = (text) => rejected(text, "EMPTY_INPUT", "Enter at least one CIN or LLPIN, one per line.");
  const assertTooLong = (text) =>
    rejected(text, "INPUT_TOO_LONG", "This text is too long to check. The limit is 50,000 characters.");
  const assertNotText = (input) => rejected(input, "NOT_TEXT", "This input is not text, so it cannot be checked.");

  test("T1: empty input, or only blank lines", () => {
    for (const text of ["", "   ", "\n", "\r\n\r\n", " \n\t\r\n\u200B\r"]) assertEmpty(text);
  });

  test("T57, T82: accepts exactly 50,000 characters, and rejects 50,001", () => {
    const text = CIN + " ".repeat(50_000 - CIN.length);
    assert.equal(text.length, 50_000);
    assert.equal(checkList(text, YEAR).entries[0].valid, true);
    assertTooLong(`${text} `);
  });

  test("T82: line endings count, and CRLF counts as 2", () => {
    const text = `${CIN} ${"\r\n".repeat(24_989)}`; // 21 + 1 + 49,978
    assert.equal(text.length, 50_000);
    assert.equal(checkList(text, YEAR).entries.length, 1);
    assertTooLong(`${text} `);
  });

  test("LIST-10: an emoji counts as 2", () => {
    const text = "😀".repeat(25_000);
    assert.equal(checkList(text, YEAR).error, null);
    assertTooLong(`${text}x`);
  });

  test("T83: 50,001 spaces are too long, not empty", () => {
    assertTooLong(" ".repeat(50_001));
    assertEmpty(" ".repeat(50_000));
  });

  test("T84: input that is not text", () => {
    const neverConvert = { toString: () => assert.fail("the input was converted to text") };
    for (const input of [null, undefined, 17110, true, [], [CIN], { text: CIN }, neverConvert, new String(CIN)]) {
      assertNotText(input);
    }
  });

  test("T85: a missing or wrong current year always throws, whatever the input is", () => {
    for (const text of [CIN, "", " \n ", " ".repeat(50_001), null]) {
      assert.throws(() => checkList(text), TypeError);
      for (const year of [null, "2026", 2026.5, NaN, Infinity]) {
        assert.throws(() => checkList(text, year), { name: "TypeError", message: /^checkList needs the current year/ });
      }
    }
  });
});
