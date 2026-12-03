// Random-character password generator.
import { randomChoice, shuffled } from "./random.js";
import { copyText } from "./copy.js";

export const CHARACTER_SETS = Object.freeze({
  lowers: "abcdefghijklmnopqrstuvwxyz",
  uppers: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "`~!@#$%^&*()-_=+{}[]/?.,",
});

export const MIN_LENGTH = 12;
export const MAX_LENGTH = 20;

// options: { length, lowers, uppers, numbers, symbols } (booleans for the sets).
// Every selected set appears at least once, so sites that require
// "a digit" or "a symbol" accept the result.
export function generatePassword(options) {
  const length = Number(options.length);
  if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new RangeError(`length must be ${MIN_LENGTH} to ${MAX_LENGTH}`);
  }

  const chosenSets = Object.keys(CHARACTER_SETS)
    .filter((name) => options[name])
    .map((name) => CHARACTER_SETS[name]);
  if (chosenSets.length === 0) {
    throw new Error("Choose at least one kind of character.");
  }

  // One character from each chosen set, then fill from all of them.
  const allChars = chosenSets.join("");
  const characters = chosenSets.map((set) => randomChoice(set));
  while (characters.length < length) {
    characters.push(randomChoice(allChars));
  }

  // Shuffle so the guaranteed characters aren't always at the front.
  return shuffled(characters).join("");
}

// How long the "Copied!" message stays up.
const STATUS_MILLISECONDS = 3000;

// Wires the generator and Copy button to the form on passwords.html.
export function attachPasswordForm(document, clipboard) {
  const form = document.getElementById("password-form");
  const output = document.getElementById("password-result");
  const copyButton = document.getElementById("password-copy");
  const copyStatus = document.getElementById("password-copy-status");
  let statusTimer = null;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    copyStatus.textContent = "";
    try {
      // textContent, not innerHTML: the result is data, never markup.
      output.textContent = generatePassword({
        length: document.getElementById("count").value,
        lowers: document.getElementById("lowers").checked,
        uppers: document.getElementById("uppers").checked,
        numbers: document.getElementById("numbers").checked,
        symbols: document.getElementById("symbols").checked,
      });
      copyButton.disabled = false;
    } catch (error) {
      output.textContent = error.message;
      // Don't let an error message be copied as if it were a password.
      copyButton.disabled = true;
    }
  });

  copyButton.addEventListener("click", async () => {
    copyStatus.textContent = await copyText(output.textContent, clipboard);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      copyStatus.textContent = "";
    }, STATUS_MILLISECONDS);
  });
}
