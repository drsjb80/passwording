import { test } from "node:test";
import assert from "node:assert/strict";
import {
  generatePassphrase, swapFirstLetter, transformWord,
} from "../js/passphrase.js";
import { WORDS } from "../js/words.js";

const BASE = { count: 4, separator: " " };

test("word list is unique lowercase 5-8 letter words", () => {
  assert.equal(new Set(WORDS).size, WORDS.length);
  for (const word of WORDS) {
    assert.match(word, /^[a-z]{5,8}$/);
  }
});

test("uses the requested number of words and separator", () => {
  const phrase = generatePassphrase({ ...BASE, count: 5, separator: "-" }, WORDS);
  assert.equal(phrase.split("-").length, 5);
});

test("ampersand separator stays a literal ampersand", () => {
  const phrase = generatePassphrase({ ...BASE, separator: "&" }, ["copyright"]);
  assert.equal(phrase, "copyright&copyright&copyright&copyright");
});

test("rejects separators the form doesn't offer", () => {
  assert.throws(
    () => generatePassphrase({ ...BASE, separator: "<b>" }, WORDS), RangeError);
});

test("rejects word counts outside 3 to 6", () => {
  for (const count of [2, 7, "x"]) {
    assert.throws(() => generatePassphrase({ ...BASE, count }, WORDS), RangeError);
  }
});

test("swapFirstLetter follows the order of the swaps", () => {
  const swaps = [["i", "1"], ["e", "3"]];
  assert.equal(swapFirstLetter("needle", swaps), "n3edle");
  assert.equal(swapFirstLetter("tiger", swaps), "t1ger");
  assert.equal(swapFirstLetter("TIGER", swaps), "T1GER");
  assert.equal(swapFirstLetter("crypt", swaps), "crypt");
});

test("symbols replace i with ! (was silently skipped before)", () => {
  assert.equal(transformWord("violin", { symbols: true }), "v!olin");
});

test("upper case no longer switches off numbers and symbols", () => {
  for (let i = 0; i < 100; i++) {
    const word = transformWord("island", { uppers: true, numbers: true, symbols: true });
    assert.match(word, /1/, word);
    assert.match(word, /\$/, word);
    assert.match(word, /[A-Z]/, word);
  }
});
