import { test } from "node:test";
import assert from "node:assert/strict";
import { generatePassword, CHARACTER_SETS } from "../js/password.js";

const ALL = { lowers: true, uppers: true, numbers: true, symbols: true };

function containsAny(text, set) {
  return [...text].some((ch) => set.includes(ch));
}

test("has the requested length", () => {
  for (const length of [12, 16, 20]) {
    assert.equal(generatePassword({ ...ALL, length }).length, length);
  }
});

test("accepts the length as a string, as the form sends it", () => {
  assert.equal(generatePassword({ ...ALL, length: "14" }).length, 14);
});

test("includes every chosen kind of character", () => {
  for (let i = 0; i < 200; i++) {
    const password = generatePassword({ ...ALL, length: 12 });
    for (const set of Object.values(CHARACTER_SETS)) {
      assert.ok(containsAny(password, set), password);
    }
  }
});

test("uses only the chosen kinds of character", () => {
  const password = generatePassword({ length: 20, numbers: true });
  assert.match(password, /^[0-9]{20}$/);
});

test("refuses when nothing is chosen instead of returning blank", () => {
  assert.throws(() => generatePassword({ length: 12 }), /at least one/);
});

test("rejects lengths outside 12 to 20", () => {
  for (const length of [11, 21, "abc", 12.5]) {
    assert.throws(() => generatePassword({ ...ALL, length }), RangeError);
  }
});
