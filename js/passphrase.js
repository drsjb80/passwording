// XKCD-style passphrase generator (https://xkcd.com/936/).
import { randomChoice } from "./random.js";
import { attachCopyButton } from "./copy.js";

export const MIN_WORDS = 3;
export const MAX_WORDS = 6;
export const SEPARATORS = Object.freeze([" ", "-", "_", "&", ""]);

// Tried in order; the first letter found in the word is replaced.
const NUMBER_SWAPS = Object.freeze([["i", "1"], ["e", "3"], ["o", "0"]]);
const SYMBOL_SWAPS = Object.freeze([
  ["i", "!"], ["s", "$"], ["a", "@"], ["l", "|"], ["x", "*"],
]);

// Replaces the first occurrence (either case) of the first letter in
// swaps that the word contains. Returns the word unchanged if none match.
export function swapFirstLetter(word, swaps) {
  for (const [letter, replacement] of swaps) {
    const index = word.toLowerCase().indexOf(letter);
    if (index !== -1) {
      return word.slice(0, index) + replacement + word.slice(index + 1);
    }
  }
  return word;
}

// Upper-cases one randomly chosen lowercase letter, skipping
// digits and symbols put in by the swaps.
export function upperCaseOneLetter(word) {
  const letterPositions = [];
  for (let i = 0; i < word.length; i++) {
    if (word[i] >= "a" && word[i] <= "z") {
      letterPositions.push(i);
    }
  }
  if (letterPositions.length === 0) {
    return word;
  }
  const index = randomChoice(letterPositions);
  return word.slice(0, index) + word[index].toUpperCase() + word.slice(index + 1);
}

// Each option is applied on its own, so choosing one never switches off
// another. Upper case goes last so a swap can't overwrite it.
export function transformWord(word, options) {
  let result = word;
  if (options.numbers) {
    result = swapFirstLetter(result, NUMBER_SWAPS);
  }
  if (options.symbols) {
    result = swapFirstLetter(result, SYMBOL_SWAPS);
  }
  if (options.uppers) {
    result = upperCaseOneLetter(result);
  }
  return result;
}

// options: { count, separator, uppers, numbers, symbols }; words is the list.
export function generatePassphrase(options, words) {
  const count = Number(options.count);
  if (!Number.isInteger(count) || count < MIN_WORDS || count > MAX_WORDS) {
    throw new RangeError(`count must be ${MIN_WORDS} to ${MAX_WORDS}`);
  }
  // Only accept the separators the form offers.
  if (!SEPARATORS.includes(options.separator)) {
    throw new RangeError("unknown separator");
  }

  const chosen = [];
  for (let i = 0; i < count; i++) {
    chosen.push(transformWord(randomChoice(words), options));
  }
  return chosen.join(options.separator);
}

// Wires the generator and Copy button to the form on passphrases.html.
export function attachPassphraseForm(document, words, clipboard) {
  const form = document.getElementById("passphrase-form");
  const output = document.getElementById("passphrase-result");
  const copyButton = document.getElementById("passphrase-copy");
  const copyStatus = document.getElementById("passphrase-copy-status");
  attachCopyButton(copyButton, output, copyStatus, clipboard);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    copyStatus.textContent = "";
    try {
      // textContent, not innerHTML: "&" separators must not become entities.
      output.textContent = generatePassphrase({
        count: document.getElementById("count").value,
        separator: document.getElementById("separator").value,
        uppers: document.getElementById("uppers").checked,
        numbers: document.getElementById("numbers").checked,
        symbols: document.getElementById("symbols").checked,
      }, words);
      copyButton.disabled = false;
    } catch (error) {
      output.textContent = error.message;
      // Don't let an error message be copied as if it were a passphrase.
      copyButton.disabled = true;
    }
  });
}
