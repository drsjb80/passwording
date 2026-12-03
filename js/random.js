// Cryptographically secure random helpers shared by both generators.
// Math.random() is predictable, so everything here uses crypto.getRandomValues(),
// which browsers and Node 19+ both provide as globalThis.crypto.

const UINT32_RANGE = 2 ** 32;

// Returns a uniformly random integer in [0, max).
// Uses rejection sampling: taking value % max directly would make small
// results slightly more likely whenever 2^32 isn't a multiple of max.
export function randomInt(max) {
  if (!Number.isInteger(max) || max <= 0 || max > UINT32_RANGE) {
    throw new RangeError("max must be an integer from 1 to 2^32");
  }
  const limit = UINT32_RANGE - (UINT32_RANGE % max);
  const buffer = new Uint32Array(1);
  let value;
  do {
    globalThis.crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % max;
}

// Returns one random element of a non-empty string or array.
export function randomChoice(items) {
  if (items.length === 0) {
    throw new RangeError("cannot choose from an empty list");
  }
  return items[randomInt(items.length)];
}

// Returns a shuffled copy (Fisher-Yates), leaving the input unchanged.
export function shuffled(items) {
  const result = Array.from(items);
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}
