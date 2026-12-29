// Run with: npm test
// Numbers such as T10 refer to docs/requirements.md, section 14.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkCin, normalize } from "../public/js/identifiers.js";

const YEAR = 2026; // a fixed "current year", so these tests never expire

const errorCodes = (text) => checkCin(text, YEAR).errors.map((error) => error.code);
const onlyMessage = (text) => {
  const { errors } = checkCin(text, YEAR);
  assert.equal(errors.length, 1);
  return errors[0].message;
};

describe("valid CINs", () => {
  test("decodes every part of a real CIN", () => {
    assert.deepEqual(checkCin("L17110MH1973PLC019786", YEAR), {
      original: "L17110MH1973PLC019786",
      normalized: "L17110MH1973PLC019786",
      valid: true,
      errors: [],
      decoded: {
        entity: "Company",
        listing: "Listed",
        state: { code: "MH", name: "Maharashtra" },
        year: { code: "1973", value: 1973 },
        type: { code: "PLC", meaning: "Public limited company", note: null },
      },
    });
  });

  test("decodes an unlisted private company", () => {
    const { decoded } = checkCin("U99999DL2020PTC999999", YEAR);
    assert.equal(decoded.listing, "Unlisted");
    assert.equal(decoded.state.name, "Delhi");
    assert.equal(decoded.type.meaning, "Private limited company");
  });

  test("old and new codes give the same state", () => {
    for (const code of ["OR", "OD"]) {
      assert.equal(checkCin(`U99999${code}2020PTC123456`, YEAR).decoded.state.name, "Odisha");
    }
  });

  test("T60: CT is Chhattisgarh, using the real CIN that supports it", () => {
    const { decoded } = checkCin("L27106CT1999PLC013756", YEAR);
    assert.deepEqual(decoded.state, { code: "CT", name: "Chhattisgarh" });
  });
});

describe("cleaning up the input", () => {
  test("T3: accepts lowercase and outer spaces, and keeps the original", () => {
    const result = checkCin("  l17110mh1973plc019786\t", YEAR);
    assert.equal(result.valid, true);
    assert.equal(result.normalized, "L17110MH1973PLC019786");
    assert.equal(result.original, "  l17110mh1973plc019786\t");
  });

  test("removes invisible characters from both ends only", () => {
    assert.equal(normalize("\uFEFF\u200B\u00A0ab\u200Bc\u200B\r"), "AB\u200BC");
  });

  test("handles text that is empty or only spaces", () => {
    assert.equal(normalize(""), "");
    assert.equal(normalize(" \t "), "");
  });

  test("does not change letters outside a-z", () => {
    assert.equal(normalize("aßé"), "Aßé");
  });
});

describe("T59: input that is not text", () => {
  const cases = [
    ["null", null],
    ["undefined", undefined],
    ["a number", 17110],
    ["true", true],
    ["an empty array", []],
    ["an array holding a valid CIN", ["L17110MH1973PLC019786"]],
    ["an object", { cin: "L17110MH1973PLC019786" }],
    ["an object that turns into a valid CIN", { toString: () => "L17110MH1973PLC019786" }],
    ["an object with no prototype", Object.create(null)],
  ];
  for (const [name, input] of cases) {
    test(`${name} is invalid and does not crash`, () => {
      assert.equal(normalize(input), "");

      const result = checkCin(input, YEAR);
      assert.equal(result.original, input);
      assert.equal(result.normalized, "");
      assert.equal(result.valid, false);
      assert.equal(result.decoded, null);
      assert.deepEqual(result.errors, [
        { code: "NOT_TEXT", message: "This entry is not text, so it cannot be checked." },
      ]);
    });
  }
});

describe("length and characters", () => {
  test("T10: 20 characters gives only a length error", () => {
    assert.deepEqual(checkCin("L17110MH1973PLC01978", YEAR).errors, [
      { code: "CIN_LENGTH", message: "A CIN has 21 characters. This one has 20." },
    ]);
  });

  test("T11: 22 characters gives only a length error", () => {
    assert.deepEqual(errorCodes("L17110MH1973PLC0197866"), ["CIN_LENGTH"]);
  });

  test("T13: a space inside is an error and is never removed", () => {
    const { errors } = checkCin("L17110 MH1973PLC019786", YEAR);
    assert.deepEqual(errors.map((error) => error.code), ["CIN_LENGTH", "CIN_CHARACTERS"]);
    assert.equal(errors[1].message, "A CIN has only letters and digits. Found a space at position 7.");
  });

  test("names an invisible character in the middle", () => {
    const { errors } = checkCin("L17110\u200BMH1973PLC019786", YEAR);
    assert.match(errors[1].message, /an invisible character at position 7/);
  });

  test("names the first three wrong characters and counts the rest", () => {
    const { errors } = checkCin("L-1-7-1-1", YEAR);
    assert.match(errors[1].message, /Found "-" at position 2, "-" at position 4, "-" at position 6, and 1 more\.$/);
  });

  test("a wrong character is reported along with the section it breaks", () => {
    assert.deepEqual(errorCodes("L17110MH1973PLC0197-6"), ["CIN_CHARACTERS", "CIN_NUMBER"]);
  });

  test("rejects digits from other scripts", () => {
    assert.deepEqual(errorCodes("L17110MH1973PLC01978६"), ["CIN_CHARACTERS", "CIN_NUMBER"]);
  });

  test("counts an emoji as one character", () => {
    assert.deepEqual(errorCodes("L17110MH1973PLC01978😀"), ["CIN_CHARACTERS", "CIN_NUMBER"]);
  });
});

describe("errors in each section", () => {
  const cases = [
    ["X17110MH1973PLC019786", "CIN_LISTING", 'Position 1 must be L (listed) or U (unlisted). Found "X".'],
    ["L1711AMH1973PLC019786", "CIN_INDUSTRY", 'Positions 2–6 (industry code) must be 5 digits. Found "1711A".'],
    ["L17110M11973PLC019786", "CIN_STATE", 'Positions 7–8 (state code) must be 2 letters. Found "M1".'],
    ["L17110MH19A3PLC019786", "CIN_YEAR", 'Positions 9–12 (year) must be 4 digits. Found "19A3".'],
    ["L17110MH1973P1C019786", "CIN_TYPE", 'Positions 13–15 (company type) must be 3 letters. Found "P1C".'],
    ["L17110MH1973PLC01978A", "CIN_NUMBER", 'Positions 16–21 (registration number) must be 6 digits. Found "01978A".'],
  ];
  for (const [cin, code, message] of cases) {
    test(code, () => {
      assert.deepEqual(checkCin(cin, YEAR).errors, [{ code, message }]);
    });
  }

  test("T12: reports every error, in order, and decodes nothing", () => {
    const result = checkCin("X1711OMH19A3PLC019786", YEAR);
    assert.deepEqual(result.errors.map((error) => error.code), ["CIN_LISTING", "CIN_INDUSTRY", "CIN_YEAR"]);
    assert.equal(result.valid, false);
    assert.equal(result.decoded, null);
  });

  test("suggests 0 for the letter O, and 1 for the letter I", () => {
    assert.match(onlyMessage("U74999DL2020PTC12345O"), /Did you mean the number 0 instead of the letter O\?$/);
    assert.match(onlyMessage("U74999DL2020PTCI23456"), /Did you mean the number 1 instead of the letter I\?$/);
  });

  test("does not suggest a digit where letters belong", () => {
    assert.doesNotMatch(onlyMessage("U74999O12020PTC123456"), /Did you mean/);
  });
});

describe("details we cannot confirm", () => {
  test("T60: an unknown or unconfirmed state is valid, but has no name", () => {
    for (const code of ["XX", "CG"]) {
      const result = checkCin(`U74999${code}2020PTC123456`, YEAR);
      assert.equal(result.valid, true);
      assert.deepEqual(result.decoded.state, { code, name: null });
    }
  });

  test("an unknown or unconfirmed type is valid, but has no meaning", () => {
    for (const code of ["XYZ", "ULL", "FLC", "PLN"]) {
      const result = checkCin(`U74999DL2020${code}123456`, YEAR);
      assert.equal(result.valid, true);
      assert.deepEqual(result.decoded.type, { code, meaning: null, note: null });
    }
  });

  test("T61: NPL's meaning always carries a note about its source", () => {
    assert.deepEqual(checkCin("U74999DL2020NPL123456", YEAR).decoded.type, {
      code: "NPL",
      meaning: "Not-for-profit (Section 8) company",
      note: "This meaning comes from secondary sources, not from official data.",
    });
  });

  test("a future year is valid and keeps its value (the warning comes in phase B)", () => {
    for (const year of [2026, 2027, 9999]) {
      const result = checkCin(`U74999DL${year}PTC123456`, 2026);
      assert.equal(result.valid, true);
      assert.deepEqual(result.errors, []);
      assert.deepEqual(result.decoded.year, { code: String(year), value: year });
    }
  });

  test("a very old year is still valid (the 1850 warning comes in phase B)", () => {
    const result = checkCin("U74999DL1073PTC123456", YEAR);
    assert.equal(result.valid, true);
    assert.equal(result.decoded.year.value, 1073);
  });

  test("forgetting the current year is a programming mistake, so it throws", () => {
    assert.throws(() => checkCin("L17110MH1973PLC019786"), TypeError);
  });
});
