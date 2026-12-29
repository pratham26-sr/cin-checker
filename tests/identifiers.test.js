// Run with: npm test
// Numbers such as T10 refer to docs/requirements.md, section 14.

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { checkCin, checkIdentifier, currentYearInIndia, normalize } from "../public/js/identifiers.js";

const YEAR = 2026; // a fixed "current year", so these tests never expire

const errorCodes = (text) => checkCin(text, YEAR).errors.map((error) => error.code);
const warningCodes = (text, year = YEAR) => checkCin(text, year).warnings.map((warning) => warning.code);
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
      warnings: [],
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
      assert.deepEqual(result.warnings, []);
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

  test("a future year is valid and keeps its value", () => {
    for (const year of [2026, 2027, 9999]) {
      const result = checkCin(`U74999DL${year}PTC123456`, 2026);
      assert.equal(result.valid, true);
      assert.deepEqual(result.errors, []);
      assert.deepEqual(result.decoded.year, { code: String(year), value: year });
    }
  });

  test("a very old year is valid and keeps its value", () => {
    const result = checkCin("U74999DL1073PTC123456", YEAR);
    assert.equal(result.valid, true);
    assert.equal(result.decoded.year.value, 1073);
  });

  test("forgetting the current year is a programming mistake, so it throws", () => {
    assert.throws(() => checkCin("L17110MH1973PLC019786"), TypeError);
  });
});

describe("warnings", () => {
  const cases = [
    [
      "T14: unknown state",
      "U74999XX2020PTC123456",
      "UNKNOWN_STATE_CODE",
      'State code "XX" is not in our list. It may be new, so this does not make the CIN invalid.',
    ],
    [
      "T15: unknown type",
      "U74999DL2020XYZ123456",
      "UNKNOWN_TYPE_CODE",
      'We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid.',
    ],
    [
      "T16: future year",
      "U74999DL2099PTC123456",
      "FUTURE_YEAR",
      "The year 2099 is in the future. Check for a typing mistake.",
    ],
    [
      "T62: very old year",
      "U74999DL1073PTC123456",
      "VERY_OLD_YEAR",
      "The year 1073 is unusually early. Check for a typing mistake.",
    ],
  ];
  for (const [name, cin, code, message] of cases) {
    test(`${name} warns, but stays valid with no errors`, () => {
      const result = checkCin(cin, YEAR);
      assert.deepEqual(result.warnings, [{ code, message }]);
      assert.equal(result.valid, true);
      assert.deepEqual(result.errors, []);
      assert.notEqual(result.decoded, null);
    });
  }

  test("codes with an unconfirmed meaning also warn", () => {
    assert.deepEqual(warningCodes("U74999CG2020PTC123456"), ["UNKNOWN_STATE_CODE"]);
    for (const code of ["ULL", "FLC", "PLN"]) {
      assert.deepEqual(warningCodes(`U74999DL2020${code}123456`), ["UNKNOWN_TYPE_CODE"]);
    }
  });

  test("several warnings appear in the order of the CIN, and nothing decoded is lost", () => {
    const result = checkCin("U74999XX9999XYZ123456", YEAR);
    assert.deepEqual(warningCodes("U74999XX9999XYZ123456"), ["UNKNOWN_STATE_CODE", "FUTURE_YEAR", "UNKNOWN_TYPE_CODE"]);
    assert.equal(result.valid, true);
    assert.deepEqual(result.decoded, {
      entity: "Company",
      listing: "Unlisted",
      state: { code: "XX", name: null },
      year: { code: "9999", value: 9999 },
      type: { code: "XYZ", meaning: null, note: null },
    });
  });

  test("ordinary CINs have no warnings, including CT and NPL", () => {
    for (const cin of ["L17110MH1973PLC019786", "L27106CT1999PLC013756", "U74999DL2020NPL123456"]) {
      assert.deepEqual(warningCodes(cin), []);
    }
  });

  test("1850 and the current year are fine, but one year outside either warns", () => {
    assert.deepEqual(warningCodes("U74999DL1849PTC123456"), ["VERY_OLD_YEAR"]);
    assert.deepEqual(warningCodes("U74999DL1850PTC123456"), []);
    assert.deepEqual(warningCodes("U74999DL2026PTC123456"), []);
    assert.deepEqual(warningCodes("U74999DL2027PTC123456"), ["FUTURE_YEAR"]);
  });

  test("year 0000 warns and is shown in full", () => {
    const { warnings } = checkCin("U74999DL0000PTC123456", YEAR);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0].message, /^The year 0000 is unusually early/);
  });

  test("an invalid CIN has errors but no warnings", () => {
    const result = checkCin("X74999XX2099XYZ123456", YEAR);
    assert.equal(result.valid, false);
    assert.deepEqual(result.warnings, []);
  });
});

describe("the current year in India", () => {
  // Midnight in India is 18:30 UTC on the day before. "Z" means UTC.
  const LAST_MOMENT_OF_2026 = new Date("2026-12-31T18:29:59.999Z");
  const FIRST_MOMENT_OF_2027 = new Date("2026-12-31T18:30:00.000Z");

  test("changes exactly at midnight in India", () => {
    assert.equal(currentYearInIndia(LAST_MOMENT_OF_2026), 2026);
    assert.equal(currentYearInIndia(FIRST_MOMENT_OF_2027), 2027);
  });

  test("gives the same answer whatever time zone the computer uses", () => {
    const original = process.env.TZ;
    try {
      for (const [zone, hour] of [["America/Los_Angeles", 10], ["UTC", 18], ["Pacific/Kiritimati", 8]]) {
        process.env.TZ = zone;
        assert.equal(FIRST_MOMENT_OF_2027.getHours(), hour); // proves the zone really changed
        assert.equal(currentYearInIndia(LAST_MOMENT_OF_2026), 2026);
        assert.equal(currentYearInIndia(FIRST_MOMENT_OF_2027), 2027);
      }
    } finally {
      if (original === undefined) delete process.env.TZ;
      else process.env.TZ = original;
    }
  });

  test("T17: a 2027 CIN has no warning at 1:00 AM in India on 1 January 2027", () => {
    const oneAm = new Date("2027-01-01T01:00:00+05:30");
    assert.equal(oneAm.getUTCFullYear(), 2026); // it is still 2026 in UTC
    assert.deepEqual(warningCodes("U74999DL2027PTC123456", currentYearInIndia(oneAm)), []);
  });

  test("the same CIN does warn just before midnight in India", () => {
    const year = currentYearInIndia(LAST_MOMENT_OF_2026);
    assert.deepEqual(warningCodes("U74999DL2027PTC123456", year), ["FUTURE_YEAR"]);
  });

  test("uses the present moment when no date is given", () => {
    const before = currentYearInIndia(new Date());
    const year = currentYearInIndia();
    const after = currentYearInIndia(new Date());
    assert.ok(year >= before && year <= after);
  });
});

// ---------- Phase C: any kind of entry ----------

const CIN = "L17110MH1973PLC019786";
const check = (text) => checkIdentifier(text, YEAR);

// Checks that an entry is rejected with exactly one error, and returns its message.
const rejected = (text, kind, code) => {
  const result = check(text);
  assert.equal(result.kind, kind);
  assert.equal(result.valid, false);
  assert.equal(result.original, text);
  assert.equal(result.decoded, null);
  assert.deepEqual(result.warnings, []);
  assert.deepEqual(result.errors.map((error) => error.code), [code]);
  return result.errors[0].message;
};

describe("checkIdentifier: CINs", () => {
  test("gives exactly what checkCin gives, plus the kind", () => {
    for (const text of [CIN, ` ${CIN.toLowerCase()} `, "U74999XX2099XYZ123456", "X1711OMH19A3PLC019786", "L17110MH1973PLC01978"]) {
      assert.deepEqual(check(text), { kind: "CIN", ...checkCin(text, YEAR) });
    }
  });

  test("checkCin's own result has no kind", () => {
    assert.deepEqual(Object.keys(checkCin(CIN, YEAR)), ["original", "normalized", "valid", "errors", "warnings", "decoded"]);
  });
});

describe("checkIdentifier: valid LLPINs", () => {
  test("decodes only LLP, and nothing about state, year or listing", () => {
    assert.deepEqual(check(" aaa-0565 "), {
      kind: "LLPIN",
      original: " aaa-0565 ",
      normalized: "AAA-0565",
      valid: true,
      errors: [],
      warnings: [],
      decoded: { entity: "LLP" },
    });
  });
});

describe("LLPIN hyphen errors", () => {
  const cases = [
    ["T18: missing", "AAA0565", "The hyphen is missing. Did you mean AAA-0565?"],
    ["T19: long dash", "AAA–0565", 'An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565?'],
    ["minus sign", "XYZ−1234", 'An LLPIN needs a plain hyphen (-). Found "−". Did you mean XYZ-1234?'],
    ["T63: space", "AAA 0565", 'An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565?'],
    ["T63: spaces around it", "BCD - 9876", 'An LLPIN has a plain hyphen (-) and no spaces. Found "BCD - 9876". Did you mean BCD-9876?'],
  ];
  for (const [name, text, message] of cases) {
    test(name, () => assert.equal(rejected(text, "LLPIN", "LLPIN_HYPHEN"), message));
  }

  test("T63: suggesting a correction changes neither the original nor the spaces inside", () => {
    const result = check("  aaa 0565 ");
    assert.equal(result.original, "  aaa 0565 ");
    assert.equal(result.normalized, "AAA 0565");
    assert.equal(result.valid, false);
  });

  test("a tab, a non-breaking space or many spaces are treated like a space", () => {
    for (const text of ["AAA\t0565", "AAA\u00A00565", `AAA${" ".repeat(20)}0565`]) {
      assert.match(rejected(text, "LLPIN", "LLPIN_HYPHEN"), /no spaces.*Did you mean AAA-0565\?$/s);
    }
  });
});

describe("LLPIN format errors name every wrong part", () => {
  const FORMAT = "An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. ";
  const cases = [
    ["T20: first part", "AA-0565", 'The first part must be 3 letters. Found "AA".'],
    ["T20: last part", "AAA-056", 'The last part must be 4 digits. Found "056".'],
    ["T20: letter O", "AAA-O565", 'The last part must be 4 digits. Found "O565". Did you mean the number 0 instead of the letter O?'],
    ["letter I", "QRS-I234", 'The last part must be 4 digits. Found "I234". Did you mean the number 1 instead of the letter I?'],
    ["first and last", "A1-23", 'The first part must be 3 letters. Found "A1". The last part must be 4 digits. Found "23".'],
    ["all three", "AB–12X", 'The first part must be 3 letters. Found "AB". The middle must be one plain hyphen (-). Found "–". The last part must be 4 digits. Found "12X".'],
    ["two hyphens", "AAA--0565", 'The middle must be one plain hyphen (-). Found "--".'],
    ["a second hyphen later", "AAA-05-65", 'The last part must be 4 digits. Found "05-65".'],
    ["a missing part", "AAA-", "The last part must be 4 digits. Found nothing."],
    ["only a hyphen", "-", "The first part must be 3 letters. Found nothing. The last part must be 4 digits. Found nothing."],
    ["digits from another script", "AAA-०५६५", 'The last part must be 4 digits. Found "०५६५".'],
    ["an invisible character", "AAA\u200B-0565", 'The first part must be 3 letters. Found "AAA" with an invisible character.'],
  ];
  for (const [name, text, problems] of cases) {
    test(name, () => assert.equal(rejected(text, "LLPIN", "LLPIN_FORMAT"), FORMAT + problems));
  }
});

describe("entries that are neither a CIN nor an LLPIN", () => {
  const ONE_PER_LINE = "Enter one identifier per line, without commas or semicolons.";

  test("T22: a comma or semicolon means several identifiers", () => {
    for (const text of [`${CIN}, AAA-0565`, `${CIN};AAA-0565`, `${CIN},`]) {
      assert.equal(rejected(text, "UNKNOWN", "MULTIPLE_ON_LINE"), ONE_PER_LINE);
    }
  });

  test("T64: complete identifiers separated by spaces mean several identifiers", () => {
    for (const text of [`${CIN} AAA-0565`, `${CIN}\t${CIN}`, "AAA-0565   AAA-0566"]) {
      assert.equal(rejected(text, "UNKNOWN", "MULTIPLE_ON_LINE"), ONE_PER_LINE);
    }
  });

  test("one complete identifier beside other text is not several", () => {
    assert.equal(check(`${CIN} RELIANCE`).kind, "CIN");
    rejected("AAA-0565 Terra", "UNKNOWN", "NOT_RECOGNISED");
  });

  test("T21, T65: a foreign company number is not supported, and has no CIN errors", () => {
    for (const text of ["F06315", " f06315 "]) {
      assert.match(rejected(text, "FOREIGN", "FOREIGN_NOT_SUPPORTED"), /does not support/);
    }
  });

  test("T21: other text is not recognised", () => {
    for (const text of ["hello", "F063155", "F0631", "AAA_0565", "12345", "<b>test</b>", ""]) {
      rejected(text, "UNKNOWN", "NOT_RECOGNISED");
    }
  });

  test("T59: input that is not text gives NOT_TEXT", () => {
    for (const input of [null, undefined, 565, ["AAA-0565"], { id: "AAA-0565" }]) {
      rejected(input, "UNKNOWN", "NOT_TEXT");
    }
  });

  test("forgetting the current year always throws, even for an LLPIN", () => {
    assert.throws(() => checkIdentifier("AAA-0565"), TypeError);
  });
});

describe("the 100-character limit", () => {
  test("allows exactly 100 characters, and rejects 101", () => {
    rejected("x".repeat(100), "UNKNOWN", "NOT_RECOGNISED");
    assert.equal(
      rejected("x".repeat(101), "UNKNOWN", "TOO_LONG"),
      "This line has 101 characters, which is too long for a CIN or LLPIN.",
    );
  });

  test("T8: shows the real length, and keeps the full original", () => {
    assert.match(rejected("L1".repeat(2500), "UNKNOWN", "TOO_LONG"), /has 5,000 characters/);
  });

  test("does not count spaces at the ends", () => {
    assert.equal(check(" ".repeat(200) + "AAA-0565").valid, true);
  });

  test("counts an emoji as one character", () => {
    rejected("😀".repeat(100), "UNKNOWN", "NOT_RECOGNISED");
  });
});

describe("T66: when several recognition rules match, the first one wins", () => {
  const cases = [
    ["too long, before several identifiers", `${CIN},`.repeat(5), "UNKNOWN", "TOO_LONG"],
    ["several identifiers, before a 21-character CIN (comma)", "AAA-0565,AAA-0566,AAA", "UNKNOWN", "MULTIPLE_ON_LINE"],
    ["several identifiers, before a 21-character CIN (spaces)", "AAA-0565     AAA-0566", "UNKNOWN", "MULTIPLE_ON_LINE"],
    ["several identifiers, before a short LLPIN", "AAA-0565,", "UNKNOWN", "MULTIPLE_ON_LINE"],
    ["an LLPIN with errors, before a CIN starting with L", "L12-0565", "LLPIN", "LLPIN_FORMAT"],
    ["an LLPIN with errors, before a foreign number", "F-06315", "LLPIN", "LLPIN_FORMAT"],
  ];
  for (const [name, text, kind, code] of cases) {
    test(name, () => rejected(text, kind, code));
  }

  test("21 characters is a CIN, even with a dash or spaces inside", () => {
    assert.equal([..."L17110MH1973PLC0197-6"].length, 21);
    assert.equal(check("L17110MH1973PLC0197-6").kind, "CIN");
    assert.equal(check("L17110 H1973PLC019786").kind, "CIN");
  });

  test("a CIN with the wrong length is still a CIN from 18 to 24 characters", () => {
    const text = "17110MH1973PLC019786999999";
    const kindAt = (length) => check(text.slice(0, length)).kind;
    assert.deepEqual([17, 18, 24, 25].map(kindAt), ["UNKNOWN", "CIN", "CIN", "UNKNOWN"]);
    assert.equal(check("L1").kind, "CIN"); // starts like a CIN, so any length counts
    assert.equal(check("ABCDEFGHIJKLMNOPQRST").kind, "UNKNOWN"); // 20 letters, but no digits
    assert.equal(check("AAA-0565 Terra Nova").kind, "CIN"); // 19 characters: a known limit of this rule
  });

  test("a dash means an LLPIN up to 10 characters only", () => {
    assert.equal(check("ABCDE-1234").kind, "LLPIN");
    assert.equal(check("ABCDEF-1234").kind, "UNKNOWN");
  });
});
