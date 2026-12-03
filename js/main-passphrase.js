// Entry point for passphrases.html.
import { attachPassphraseForm } from "./passphrase.js";
import { WORDS } from "./words.js";

attachPassphraseForm(document, WORDS, navigator.clipboard);
