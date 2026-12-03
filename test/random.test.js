import { test } from "node:test";
import assert from "node:assert/strict";
import { randomInt, randomChoice, shuffled } from "../js/random.js";

test("randomInt stays in range", () => {
  for (let i = 0; i < 1000; i++) {
    const value = randomInt(7);
    assert.ok(Number.isInteger(value) && value >= 0 && value < 7);
  }
});

test("randomInt reaches every value", () => {
  const seen = new Set();
  for (let i = 0; i < 1000; i++) {
    seen.add(randomInt(5));
  }
  assert.equal(seen.size, 5);
});

test("randomInt(1) is always 0", () => {
  assert.equal(randomInt(1), 0);
});

test("randomInt rejects bad bounds", () => {
  for (const bad of [0, -1, 1.5, NaN, 2 ** 32 + 1]) {
    assert.throws(() => randomInt(bad), RangeError);
  }
});

test("randomChoice rejects an empty list", () => {
  assert.throws(() => randomChoice(""), RangeError);
  assert.throws(() => randomChoice([]), RangeError);
});

test("shuffled keeps the same items and leaves the input alone", () => {
  const input = [1, 2, 3, 4, 5, 6];
  const output = shuffled(input);
  assert.deepEqual(input, [1, 2, 3, 4, 5, 6]);
  assert.deepEqual([...output].sort(), input);
});
